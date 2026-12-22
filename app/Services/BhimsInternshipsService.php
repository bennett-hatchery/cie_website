<?php

namespace App\Services;

use App\Models\JobOpening;
use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class BhimsInternshipsService
{
    private const CACHE_KEY = 'bhims.internships.v2';
    private const SUCCESS_TTL_SECONDS = 60;
    private const FAILURE_TTL_SECONDS = 15;

    /**
     * Fetch live approved internships from configured BHIMS base URLs (cached for 60s).
     *
     * @return array<int, array<string, mixed>>
     */
    public function fetchOpportunities(): array
    {
        return $this->fetchCachedPayload()['opportunities'];
    }

    /**
     * Return the first configured BHIMS base URL that responded successfully.
     */
    public function getResolvedBaseUrl(): ?string
    {
        return $this->fetchCachedPayload()['base_url'];
    }

    /**
     * @return array{base_url: ?string, opportunities: array<int, array<string, mixed>>}
     */
    private function fetchCachedPayload(): array
    {
        $cached = Cache::get(self::CACHE_KEY);
        if (is_array($cached) && array_key_exists('opportunities', $cached)) {
            return $cached;
        }

        $baseUrls = config('services.bhims.base_urls', []);
        if (!is_array($baseUrls) || count($baseUrls) === 0) {
            return ['base_url' => null, 'opportunities' => []];
        }

        foreach ($baseUrls as $baseUrl) {
            if (!is_string($baseUrl) || $baseUrl === '') {
                continue;
            }

            $endpoint = rtrim($baseUrl, '/') . '/api/public/internships';

            try {
                $response = Http::timeout(4)
                    ->acceptJson()
                    ->get($endpoint);

                if (!$response->successful()) {
                    continue;
                }

                $payload = $response->json();
                if (!is_array($payload) || !isset($payload['opportunities']) || !is_array($payload['opportunities'])) {
                    continue;
                }

                $mapped = array_values(array_filter(array_map(
                    fn ($item) => is_array($item) ? $this->mapOpportunity($item) : null,
                    $payload['opportunities']
                )));

                $result = [
                    'base_url' => rtrim($baseUrl, '/'),
                    'opportunities' => $mapped,
                ];
                Cache::put(self::CACHE_KEY, $result, self::SUCCESS_TTL_SECONDS);
                return $result;
            } catch (\Throwable $e) {
                Log::warning('BHIMS internships fetch failed', [
                    'endpoint' => $endpoint,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        $empty = ['base_url' => null, 'opportunities' => []];
        Cache::put(self::CACHE_KEY, $empty, self::FAILURE_TTL_SECONDS);
        return $empty;
    }

    /**
     * Merge BHIMS live internships with local CMS JobOpening records, deduplicating by startup + title.
     *
     * @return array<int, array<string, mixed>>
     */
    public function getMergedJobOpenings(): array
    {
        $bhimsItems = $this->fetchOpportunities();

        $localItems = [];
        try {
            $localItems = Cache::remember('opportunities.jobs.v1', 600, function () {
                return JobOpening::all()->values()->toArray();
            });
        } catch (\Throwable $e) {
            $localItems = [];
        }

        if (count($bhimsItems) === 0) {
            return $localItems;
        }

        $seen = [];
        $merged = [];

        foreach ($bhimsItems as $item) {
            $key = $this->dedupeKey($item['company'] ?? '', $item['title'] ?? '');
            if ($key !== '') {
                $seen[$key] = true;
            }
            $merged[] = $item;
        }

        foreach ($localItems as $item) {
            $key = $this->dedupeKey($item['company'] ?? '', $item['title'] ?? '');
            if ($key !== '' && isset($seen[$key])) {
                continue;
            }
            $merged[] = $item;
        }

        return $merged;
    }

    /**
     * Map a BHIMS public internship payload item into the CIE JobOpening shape.
     *
     * @param array<string, mixed> $opp
     * @return array<string, mixed>
     */
    private function mapOpportunity(array $opp): array
    {
        $startup = is_array($opp['startup'] ?? null) ? $opp['startup'] : [];
        $badge = (string) ($opp['badge'] ?? 'PARTNER INTERNSHIP');
        $positions = is_array($opp['positions'] ?? null)
            ? array_values(array_filter(array_map('strval', $opp['positions'])))
            : [];

        $deadlineAt = isset($opp['deadline_at']) && is_string($opp['deadline_at'])
            ? $opp['deadline_at']
            : null;
        $deadlineFormatted = $this->formatDeadline($deadlineAt);

        $compensationType = isset($opp['compensation_type']) ? (string) $opp['compensation_type'] : null;
        $stipendLabel = isset($opp['stipend_label']) && $opp['stipend_label'] !== ''
            ? (string) $opp['stipend_label']
            : match ($compensationType) {
                'paid' => 'Paid Internship',
                'unpaid' => 'Unpaid Internship',
                'performance_based' => 'Performance-Based Stipend',
                default => 'Internship',
            };

        return [
            'id' => 'bhims-' . ($opp['id'] ?? Str::uuid()->toString()),
            'source' => 'bhims',
            'badge' => $badge,
            'title' => (string) ($opp['title'] ?? 'Internship Opportunity'),
            'type' => str_contains(strtolower($badge), 'partner') ? 'external' : 'internal',
            'company' => (string) ($startup['name'] ?? 'Partner Startup'),
            'logo' => $this->sanitizeUrl($startup['logo_url'] ?? null, ['https', 'http']),
            'location' => isset($opp['location']) ? (string) $opp['location'] : null,
            'duration' => null,
            'stipend' => $stipendLabel,
            'compensation_type' => $compensationType,
            'deadline' => $deadlineFormatted,
            'deadline_at' => $deadlineAt,
            'apply_link' => $this->sanitizeUrl($opp['apply_url'] ?? null, ['https', 'http', 'mailto']),
            'description' => isset($opp['overview']) ? (string) $opp['overview'] : null,
            'positions' => $positions,
            'openings_count' => isset($opp['openings_count']) ? (int) $opp['openings_count'] : null,
            'website_url' => $this->sanitizeUrl($startup['website_url'] ?? null, ['https', 'http']),
            'sector' => isset($startup['sector']) ? (string) $startup['sector'] : null,
            'created_at' => isset($opp['approved_at']) ? (string) $opp['approved_at'] : null,
        ];
    }

    private function formatDeadline(?string $deadlineAt): ?string
    {
        if (!$deadlineAt) {
            return null;
        }

        try {
            return 'Closes ' . Carbon::parse($deadlineAt)->format('M j, Y');
        } catch (\Throwable) {
            return $deadlineAt;
        }
    }

    private function sanitizeUrl(mixed $url, array $allowedSchemes): ?string
    {
        if (!is_string($url)) {
            return null;
        }

        $trimmed = trim($url);
        if ($trimmed === '') {
            return null;
        }

        $scheme = strtolower((string) parse_url($trimmed, PHP_URL_SCHEME));
        if (!in_array($scheme, $allowedSchemes, true)) {
            return null;
        }

        return $trimmed;
    }

    private function dedupeKey(string $company, string $title): string
    {
        $cleanTitle = trim(explode('—', $title)[0]);
        $normCompany = strtolower(preg_replace('/\s+/', ' ', trim($company)) ?? '');
        $normTitle = strtolower(preg_replace('/\s+/', ' ', $cleanTitle) ?? '');

        if ($normCompany === '' && $normTitle === '') {
            return '';
        }

        return $normCompany . '::' . $normTitle;
    }
}
