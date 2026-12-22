<?php

namespace App\Http\Controllers;

use App\Models\Mentor;
use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;

class MentorController extends Controller
{
    public function index()
    {
        $mentors = Cache::remember('mentors.all.v1', 600, function () {
            return Mentor::orderBy('order', 'asc')->orderBy('id', 'asc')->get();
        });

        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('Mentors', [
            'mentors' => $mentors,
            'siteContents' => $siteContents,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'role' => 'required|string|max:255',
            'organization' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'bio' => 'required|string',
            'expertise' => 'nullable', // string or array
            'image' => 'nullable|string',
            'image_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'email' => 'nullable|email|max:255',
            'linkedin' => 'nullable|url|max:255',
            'order' => 'nullable|integer',
        ]);

        $imagePath = $request->input('image');

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/mentors'), $filename);
            $imagePath = '/uploads/mentors/' . $filename;
        }

        $expertise = $request->input('expertise');
        if (is_string($expertise)) {
            $expertise = array_filter(array_map('trim', explode(',', $expertise)));
        }

        Mentor::create([
            'name' => $validated['name'],
            'role' => $validated['role'],
            'organization' => $validated['organization'],
            'category' => $validated['category'],
            'bio' => $validated['bio'],
            'expertise' => $expertise ?? [],
            'image' => $imagePath ?: '/assets/Team/sidharth shankar.png',
            'email' => $request->input('email'),
            'linkedin' => $request->input('linkedin'),
            'order' => $request->input('order', 0),
        ]);

        Cache::forget('mentors.all.v1');

        return redirect()->back()->with('success', 'Mentor added successfully.');
    }

    public function update(Request $request, Mentor $mentor)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'role' => 'required|string|max:255',
            'organization' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'bio' => 'required|string',
            'expertise' => 'nullable',
            'image' => 'nullable|string',
            'image_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'email' => 'nullable|email|max:255',
            'linkedin' => 'nullable|url|max:255',
            'order' => 'nullable|integer',
        ]);

        $imagePath = $request->input('image', $mentor->image);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/mentors'), $filename);
            $imagePath = '/uploads/mentors/' . $filename;
        }

        $expertise = $request->input('expertise');
        if (is_string($expertise)) {
            $expertise = array_filter(array_map('trim', explode(',', $expertise)));
        }

        $mentor->update([
            'name' => $validated['name'],
            'role' => $validated['role'],
            'organization' => $validated['organization'],
            'category' => $validated['category'],
            'bio' => $validated['bio'],
            'expertise' => $expertise ?? $mentor->expertise,
            'image' => $imagePath,
            'email' => $request->input('email'),
            'linkedin' => $request->input('linkedin'),
            'order' => $request->input('order', $mentor->order),
        ]);

        Cache::forget('mentors.all.v1');

        return redirect()->back()->with('success', 'Mentor updated successfully.');
    }

    public function destroy(Mentor $mentor)
    {
        $mentor->delete();
        Cache::forget('mentors.all.v1');

        return redirect()->back()->with('success', 'Mentor removed successfully.');
    }
}
