<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index()
    {
        $events = Cache::remember('events.all.v2', 600, function () {
            return Event::select('id', 'title', 'description', 'date', 'time', 'location', 'banner', 'reg_link', 'is_completed')
                ->orderBy('date', 'asc')
                ->get()
                ->map(function ($event) {
                    return [
                        'id' => $event->id,
                        'title' => $event->title,
                        'description' => $event->description,
                        'date' => $event->date,
                        'time' => $event->time,
                        'location' => $event->location,
                        'banner' => $event->banner,
                        'regLink' => $event->reg_link,
                        'isCompleted' => (bool)$event->is_completed,
                    ];
                })->values()->toArray();
        });

        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('Events', [
            'events' => $events,
            'siteContents' => $siteContents,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|string',
            'time' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'banner' => 'nullable|string|max:2048',
            'banner_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'reg_link' => 'nullable|url|max:255',
            'is_completed' => 'required|boolean',
        ]);

        $bannerPath = $request->input('banner');

        if ($request->hasFile('banner_file')) {
            $file = $request->file('banner_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/events'), $filename);
            $bannerPath = '/uploads/events/' . $filename;
        }

        Event::create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'date' => $validated['date'],
            'time' => $request->input('time'),
            'location' => $request->input('location'),
            'banner' => $bannerPath ?: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop',
            'reg_link' => $request->input('reg_link'),
            'is_completed' => $validated['is_completed'],
        ]);

        Cache::forget('events.all.v2');

        return redirect()->back()->with('success', 'Event created successfully.');
    }

    public function update(Request $request, Event $event)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date' => 'required|string',
            'time' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'banner' => 'nullable|string|max:2048',
            'banner_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'reg_link' => 'nullable|url|max:255',
            'is_completed' => 'required|boolean',
        ]);

        $bannerPath = $request->input('banner', $event->banner);

        if ($request->hasFile('banner_file')) {
            $file = $request->file('banner_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/events'), $filename);
            $bannerPath = '/uploads/events/' . $filename;
        }

        $event->update([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'date' => $validated['date'],
            'time' => $request->input('time'),
            'location' => $request->input('location'),
            'banner' => $bannerPath,
            'reg_link' => $request->input('reg_link'),
            'is_completed' => $validated['is_completed'],
        ]);

        Cache::forget('events.all.v2');

        return redirect()->back()->with('success', 'Event updated successfully.');
    }

    public function destroy(Event $event)
    {
        $event->delete();
        Cache::forget('events.all.v2');

        return redirect()->back()->with('success', 'Event deleted successfully.');
    }
}
