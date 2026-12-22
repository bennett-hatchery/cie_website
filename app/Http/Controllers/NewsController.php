<?php

namespace App\Http\Controllers;

use App\Models\News;
use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Inertia\Inertia;

class NewsController extends Controller
{
    public function index()
    {
        $news = Cache::remember('news.all.v2', 600, fn() => News::orderBy('date', 'desc')->get()->values()->toArray());
        $siteContents = SiteContentController::getAllAsMap();

        return Inertia::render('News', [
            'news' => $news,
            'siteContents' => $siteContents,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'image' => 'nullable|string|max:2048',
            'image_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'category' => 'required|string|max:255',
            'date' => 'required|string',
            'author' => 'nullable|string|max:255',
        ]);

        $imagePath = $request->input('image');

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/news'), $filename);
            $imagePath = '/uploads/news/' . $filename;
        }

        News::create([
            'title' => $validated['title'],
            'content' => $validated['content'],
            'image' => $imagePath ?: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
            'category' => $validated['category'],
            'date' => $validated['date'],
            'author' => $request->input('author', 'CIE Editorial'),
        ]);

        Cache::forget('news.all.v2');

        return redirect()->back()->with('success', 'News article created successfully.');
    }

    public function update(Request $request, News $news)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'image' => 'nullable|string|max:2048',
            'image_file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'category' => 'required|string|max:255',
            'date' => 'required|string',
            'author' => 'nullable|string|max:255',
        ]);

        $imagePath = $request->input('image', $news->image);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = time() . '_' . Str::random(8) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/news'), $filename);
            $imagePath = '/uploads/news/' . $filename;
        }

        $news->update([
            'title' => $validated['title'],
            'content' => $validated['content'],
            'image' => $imagePath,
            'category' => $validated['category'],
            'date' => $validated['date'],
            'author' => $request->input('author', $news->author),
        ]);

        Cache::forget('news.all.v2');

        return redirect()->back()->with('success', 'News article updated successfully.');
    }

    public function destroy(News $news)
    {
        $news->delete();
        Cache::forget('news.all.v2');

        return redirect()->back()->with('success', 'News article deleted successfully.');
    }
}
