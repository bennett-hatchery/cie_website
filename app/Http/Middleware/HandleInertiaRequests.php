<?php

namespace App\Http\Middleware;

use App\Models\ExternalOpportunity;
use App\Services\BhimsInternshipsService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'extOpps' => function () {
                try {
                    return Cache::remember('opportunities.external.v2', 600, function () {
                        return ExternalOpportunity::all()->values()->toArray();
                    });
                } catch (\Throwable $e) {
                    return [];
                }
            },
            'jobOpenings' => function () {
                try {
                    return app(BhimsInternshipsService::class)->getMergedJobOpenings();
                } catch (\Throwable $e) {
                    return [];
                }
            },
        ];
    }
}
