<?php

namespace Tests\Unit;

use App\Services\BhimsInternshipsService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class BhimsInternshipsServiceTest extends TestCase
{
    public function test_fetches_from_first_healthy_bhims_base_url_and_maps_fields(): void
    {
        Cache::forget('bhims.internships.v1');
        Config::set('services.bhims.base_urls', [
            'https://bhims.bennett.edu.in',
            'https://bennett-hatchery-crm.vercel.app',
        ]);

        Http::fake([
            'https://bhims.bennett.edu.in/api/public/internships' => Http::response([], 404),
            'https://bennett-hatchery-crm.vercel.app/api/public/internships' => Http::response([
                'opportunities' => [
                    [
                        'id' => 'uuid-1',
                        'badge' => 'PARTNER INTERNSHIP',
                        'title' => 'Paid Internship Opportunity',
                        'overview' => 'Work directly with the founding team.',
                        'positions' => ['Marketing', 'Software Development'],
                        'compensation_type' => 'paid',
                        'stipend_label' => 'Paid Internship',
                        'location' => 'Greater Noida, Uttar Pradesh',
                        'apply_url' => 'https://forms.gle/test123',
                        'openings_count' => 3,
                        'deadline_at' => '2026-12-31T00:00:00.000Z',
                        'approved_at' => '2026-12-14T09:15:00.000Z',
                        'startup' => [
                            'id' => 'startup-1',
                            'name' => 'Tripzy',
                            'sector' => 'TravelTech',
                            'website_url' => 'https://tripzy.tech',
                            'logo_url' => 'https://bennett-hatchery-crm.vercel.app/api/storage/image?path=logos%2Ftripzy.png',
                        ],
                    ],
                ],
                'count' => 1,
            ], 200),
        ]);

        $service = new BhimsInternshipsService();
        $results = $service->fetchOpportunities();

        $this->assertCount(1, $results);
        $this->assertSame('bhims-uuid-1', $results[0]['id']);
        $this->assertSame('PARTNER INTERNSHIP', $results[0]['badge']);
        $this->assertSame('Tripzy', $results[0]['company']);
        $this->assertSame(['Marketing', 'Software Development'], $results[0]['positions']);
        $this->assertSame(3, $results[0]['openings_count']);
        $this->assertSame('Closes Dec 31, 2026', $results[0]['deadline']);
        $this->assertSame('https://forms.gle/test123', $results[0]['apply_link']);
        $this->assertSame('TravelTech', $results[0]['sector']);
    }

    public function test_sanitizes_unsafe_urls(): void
    {
        Cache::forget('bhims.internships.v1');
        Config::set('services.bhims.base_urls', ['https://bhims.bennett.edu.in']);

        Http::fake([
            'https://bhims.bennett.edu.in/api/public/internships' => Http::response([
                'opportunities' => [
                    [
                        'id' => 'uuid-2',
                        'title' => 'Unsafe Link Test',
                        'apply_url' => 'javascript:alert(1)',
                        'startup' => [
                            'name' => 'TestCo',
                            'website_url' => 'data:text/html,<script>',
                            'logo_url' => 'ftp://example.com/logo.png',
                        ],
                    ],
                ],
            ], 200),
        ]);

        $service = new BhimsInternshipsService();
        $results = $service->fetchOpportunities();

        $this->assertCount(1, $results);
        $this->assertNull($results[0]['apply_link']);
        $this->assertNull($results[0]['website_url']);
        $this->assertNull($results[0]['logo']);
    }
}
