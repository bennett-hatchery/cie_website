<?php

namespace App\Http\Controllers;

use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class SiteContentController extends Controller
{
    public const ALLOWED_KEYS = [
        'welcome.hero.badge',
        'welcome.hero.title',
        'welcome.hero.subtitle',
        'welcome.hero.banner',
        'about.banner.badge',
        'about.banner.title',
        'about.banner.subtitle',
        'about.banner.image',
        'mentors.banner.badge',
        'mentors.banner.title',
        'mentors.banner.subtitle',
        'mentors.banner.image',
        'partners.banner.badge',
        'partners.banner.title',
        'partners.banner.subtitle',
        'partners.banner.image',
        'portfolio.banner.badge',
        'portfolio.banner.title',
        'portfolio.banner.subtitle',
        'portfolio.banner.image',
        'events.banner.badge',
        'events.banner.title',
        'events.banner.subtitle',
        'events.banner.image',
        'news.banner.badge',
        'news.banner.title',
        'news.banner.subtitle',
        'news.banner.image',
        'sie.banner.title',
        'sie.banner.image',
        'cci.banner.title',
        'cci.banner.image',
        'cse.banner.title',
        'cse.banner.image',
        'aettl.banner.title',
        'aettl.banner.image',
        'hum_club.banner.badge',
        'hum_club.banner.title',
        'hum_club.banner.subtitle',
        'hum_club.banner.image',
    ];
    /**
     * Display all site content items for admin editor.
     */
    public function index()
    {
        $contents = SiteContent::orderBy('page')->orderBy('group')->get();
        return response()->json($contents);
    }

    /**
     * Update single or multiple site content items.
     */
    public function update(Request $request)
    {
        // Check if updating multiple items or single item
        $items = $request->input('contents', []);

        if (empty($items) && $request->has('key')) {
            $items = [$request->all()];
        }

        // Validate all incoming keys and values against the whitelist before processing
        foreach ($items as $item) {
            if (!isset($item['key'])) continue;

            if (!in_array($item['key'], self::ALLOWED_KEYS, true)) {
                return response()->json([
                    'message' => 'Invalid content key provided.',
                    'errors' => ['key' => ["The key '{$item['key']}' is not in the allowed whitelist."]]
                ], 422);
            }

            if (isset($item['value']) && (!is_string($item['value']) || strlen($item['value']) > 10000)) {
                return response()->json([
                    'message' => 'Invalid content value provided.',
                    'errors' => ['value' => ["The value for '{$item['key']}' must be a string and not exceed 10000 characters."]]
                ], 422);
            }
        }

        foreach ($items as $item) {
            if (!isset($item['key'])) {
                continue;
            }

            $key = $item['key'];
            $value = $item['value'] ?? null;
            $label = $item['label'] ?? $key;
            $page = $item['page'] ?? 'global';
            $section = $item['section'] ?? 'general';
            $type = $item['type'] ?? 'text';
            $group = $item['group'] ?? 'General';

            SiteContent::updateOrCreate(
                ['key' => $key],
                [
                    'value' => $value,
                    'label' => $label,
                    'page' => $page,
                    'section' => $section,
                    'type' => $type,
                    'group' => $group,
                ]
            );
        }

        Cache::forget('site.contents.all');

        return redirect()->back()->with('success', 'Site content updated successfully.');
    }

    /**
     * Helper function to get all site contents as key-value array for Inertia views.
     */
    public static function getAllAsMap(): array
    {
        try {
            return Cache::remember('site.contents.all', 600, function () {
                return SiteContent::all()->pluck('value', 'key')->toArray();
            });
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('Database connection failed in SiteContentController: ' . $e->getMessage());
            return [];
        }
    }
}
