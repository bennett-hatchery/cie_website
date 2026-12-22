<?php

namespace App\Http\Controllers;

use App\Models\Startup;
use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Inertia\Inertia;

use App\Traits\SanitizesSvg;

class StartupController extends Controller
{
    use SanitizesSvg;
    public function index()
    {
        $startups = Cache::remember('startups.all.v4', 600, function () {
            $dbStartups = Startup::select('id', 'name', 'logo', 'description', 'founders', 'sector', 'stage', 'funding_stage', 'website', 'linkedin', 'twitter', 'email')
                ->orderByRaw('CASE WHEN logo IS NOT NULL AND logo != \'\' THEN 0 ELSE 1 END')
                ->orderBy('id', 'desc')
                ->get()
                ->map(function ($startup) {
                    return [
                        'id' => $startup->id,
                        'name' => $startup->name,
                        'logo' => $startup->logo,
                        'description' => $startup->description,
                        'founders' => $startup->founders,
                        'sector' => $startup->sector,
                        'stage' => $startup->stage,
                        'fundingStage' => $startup->funding_stage,
                        'website' => $startup->website,
                        'linkedin' => $startup->linkedin,
                        'twitter' => $startup->twitter,
                        'email' => $startup->email,
                    ];
                })->values()->toArray();

            return $dbStartups;
        });

        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('Portfolio', [
            'startups' => $startups,
            'siteContents' => $siteContents,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'logo' => 'nullable|string|max:2048',
            'logo_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'founders' => 'required|string|max:255',
            'description' => 'required|string',
            'sector' => 'required|string|max:255',
            'stage' => 'required|string|max:255',
            'funding_stage' => 'required|string|max:255',
            'website' => 'nullable|url|max:255',
            'linkedin' => 'nullable|url|max:255',
            'twitter' => 'nullable|url|max:255',
            'email' => 'required|email|max:255',
        ]);

        $logoPath = $request->input('logo');

        if ($request->hasFile('logo_file')) {
            $file = $request->file('logo_file');
            $this->sanitizeSvg($file);
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/startups'), $filename);
            $logoPath = '/uploads/startups/' . $filename;
        }

        Startup::create([
            'name' => $validated['name'],
            'logo' => $logoPath ?: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=250&auto=format&fit=crop',
            'founders' => $validated['founders'],
            'description' => $validated['description'],
            'sector' => $validated['sector'],
            'stage' => $validated['stage'],
            'funding_stage' => $validated['funding_stage'],
            'website' => $request->input('website'),
            'linkedin' => $request->input('linkedin'),
            'twitter' => $request->input('twitter'),
            'email' => $validated['email'],
        ]);

        Cache::forget('startups.all.v3');

        return redirect()->back()->with('success', 'Startup created successfully.');
    }

    public function update(Request $request, Startup $startup)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'logo' => 'nullable|string|max:2048',
            'logo_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'founders' => 'required|string|max:255',
            'description' => 'required|string',
            'sector' => 'required|string|max:255',
            'stage' => 'required|string|max:255',
            'funding_stage' => 'required|string|max:255',
            'website' => 'nullable|url|max:255',
            'linkedin' => 'nullable|url|max:255',
            'twitter' => 'nullable|url|max:255',
            'email' => 'required|email|max:255',
        ]);

        $logoPath = $request->input('logo', $startup->logo);

        if ($request->hasFile('logo_file')) {
            $file = $request->file('logo_file');
            $this->sanitizeSvg($file);
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/startups'), $filename);
            $logoPath = '/uploads/startups/' . $filename;
        }

        $startup->update([
            'name' => $validated['name'],
            'logo' => $logoPath,
            'founders' => $validated['founders'],
            'description' => $validated['description'],
            'sector' => $validated['sector'],
            'stage' => $validated['stage'],
            'funding_stage' => $validated['funding_stage'],
            'website' => $request->input('website'),
            'linkedin' => $request->input('linkedin'),
            'twitter' => $request->input('twitter'),
            'email' => $validated['email'],
        ]);

        Cache::forget('startups.all.v3');

        return redirect()->back()->with('success', 'Startup updated successfully.');
    }

    public function destroy(Startup $startup)
    {
        $startup->delete();
        Cache::forget('startups.all.v3');

        return redirect()->back()->with('success', 'Startup deleted successfully.');
    }
}
