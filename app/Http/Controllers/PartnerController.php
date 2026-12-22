<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PartnerController extends Controller
{
    public function index()
    {
        $partners = Cache::remember('partners.all.v1', 600, function () {
            return Partner::orderBy('order', 'asc')->orderBy('id', 'asc')->get();
        });

        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('Partners', [
            'partners' => $partners,
            'siteContents' => $siteContents,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'description' => 'required|string',
            'logo' => 'nullable|string',
            'logo_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'badge' => 'nullable|string|max:255',
            'website' => 'nullable|url|max:255',
            'order' => 'nullable|integer',
        ]);

        $logoPath = $request->input('logo');

        if ($request->hasFile('logo_file')) {
            $file = $request->file('logo_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/partners'), $filename);
            $logoPath = '/uploads/partners/' . $filename;
        }

        Partner::create([
            'name' => $validated['name'],
            'category' => $validated['category'],
            'description' => $validated['description'],
            'logo' => $logoPath ?: '/assets/Sponsors/Amazon AWS.png',
            'badge' => $request->input('badge', 'Partner'),
            'website' => $request->input('website'),
            'order' => $request->input('order', 0),
        ]);

        Cache::forget('partners.all.v1');

        return redirect()->back()->with('success', 'Partner added successfully.');
    }

    public function update(Request $request, Partner $partner)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'description' => 'required|string',
            'logo' => 'nullable|string',
            'logo_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'badge' => 'nullable|string|max:255',
            'website' => 'nullable|url|max:255',
            'order' => 'nullable|integer',
        ]);

        $logoPath = $request->input('logo', $partner->logo);

        if ($request->hasFile('logo_file')) {
            $file = $request->file('logo_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/partners'), $filename);
            $logoPath = '/uploads/partners/' . $filename;
        }

        $partner->update([
            'name' => $validated['name'],
            'category' => $validated['category'],
            'description' => $validated['description'],
            'logo' => $logoPath,
            'badge' => $request->input('badge', $partner->badge),
            'website' => $request->input('website'),
            'order' => $request->input('order', $partner->order),
        ]);

        Cache::forget('partners.all.v1');

        return redirect()->back()->with('success', 'Partner updated successfully.');
    }

    public function destroy(Partner $partner)
    {
        $partner->delete();
        Cache::forget('partners.all.v1');

        return redirect()->back()->with('success', 'Partner removed successfully.');
    }
}
