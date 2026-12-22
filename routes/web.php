<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StartupController;
use App\Http\Controllers\OpportunityController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\MentorController;
use App\Http\Controllers\PartnerController;
use App\Http\Controllers\SiteContentController;
use App\Http\Controllers\MediaController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/site.webmanifest', function () {
    $manifestPath = public_path('site.webmanifest');
    if (!file_exists($manifestPath)) {
        return response()->json([
            'name' => 'Bennett University CIE - Centre for Innovation & Entrepreneurship',
            'short_name' => 'BU CIE',
            'icons' => [
                [
                    'src' => '/web-app-manifest-192x192.png',
                    'sizes' => '192x192',
                    'type' => 'image/png',
                    'purpose' => 'maskable'
                ],
                [
                    'src' => '/web-app-manifest-512x512.png',
                    'sizes' => '512x512',
                    'type' => 'image/png',
                    'purpose' => 'maskable'
                ]
            ],
            'theme_color' => '#0d3b66',
            'background_color' => '#ffffff',
            'display' => 'standalone'
        ], 200, [
            'Content-Type' => 'application/manifest+json; charset=utf-8',
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }
    return response()->file($manifestPath, [
        'Content-Type' => 'application/manifest+json; charset=utf-8',
        'Cache-Control' => 'public, max-age=86400',
    ]);
});

Route::get('/llms.txt', function () {
    $filePath = public_path('llms.txt');
    if (!file_exists($filePath)) {
        abort(404);
    }
    return response()->file($filePath, [
        'Content-Type' => 'text/plain; charset=utf-8',
        'Cache-Control' => 'public, max-age=86400',
    ]);
});

Route::get('/llms-full.txt', function () {
    $filePath = public_path('llms-full.txt');
    if (!file_exists($filePath)) {
        abort(404);
    }
    return response()->file($filePath, [
        'Content-Type' => 'text/plain; charset=utf-8',
        'Cache-Control' => 'public, max-age=86400',
    ]);
});

Route::get('/ai-catalog.json', function () {
    $filePath = public_path('ai-catalog.json');
    if (!file_exists($filePath)) {
        abort(404);
    }
    return response()->file($filePath, [
        'Content-Type' => 'application/json; charset=utf-8',
        'Cache-Control' => 'public, max-age=86400',
    ]);
});

Route::get('/.well-known/ai-catalog.json', function () {
    $filePath = public_path('.well-known/ai-catalog.json');
    if (!file_exists($filePath)) {
        $filePath = public_path('ai-catalog.json');
    }
    if (!file_exists($filePath)) {
        abort(404);
    }
    return response()->file($filePath, [
        'Content-Type' => 'application/json; charset=utf-8',
        'Cache-Control' => 'public, max-age=86400',
    ]);
});

Route::get('/.well-known/ard.json', function () {
    $filePath = public_path('.well-known/ard.json');
    if (!file_exists($filePath)) {
        $filePath = public_path('ai-catalog.json');
    }
    if (!file_exists($filePath)) {
        abort(404);
    }
    return response()->file($filePath, [
        'Content-Type' => 'application/json; charset=utf-8',
        'Cache-Control' => 'public, max-age=86400',
    ]);
});

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'siteContents' => SiteContentController::getAllAsMap(),
    ]);
});

Route::get('/portfolio', [StartupController::class, 'index'])->name('portfolio');
Route::get('/opportunities', [OpportunityController::class, 'index'])->name('opportunities');
Route::get('/events', [EventController::class, 'index'])->name('events');
Route::get('/events/Bennovate', function () {
    return Inertia::render('Bennovate', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate');
Route::get('/events/Bennovate/about', function () {
    return Inertia::render('Bennovate/About', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.about');
Route::get('/events/Bennovate/domains', function () {
    return redirect('/events/Bennovate#tracks');
})->name('events.bennovate.domains');
Route::get('/events/Bennovate/programme', function () {
    return Inertia::render('Bennovate/Programme', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.programme');
Route::get('/events/Bennovate/agenda', function () {
    return Inertia::render('Bennovate/Programme', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.agenda');
Route::get('/events/Bennovate/programme/session/{slug}', function (string $slug) {
    return Inertia::render('Bennovate/SessionDetail', [
        'slug' => $slug,
        'siteContents' => SiteContentController::getAllAsMap(),
    ]);
})->name('events.bennovate.session');
Route::get('/events/Bennovate/leadership', function () {
    return Inertia::render('Bennovate/Leadership', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.leadership');
Route::get('/events/Bennovate/partners', function () {
    return Inertia::render('Bennovate/Partners', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.partners');
Route::get('/events/Bennovate/participate', function () {
    return redirect('/events/Bennovate/attend');
})->name('events.bennovate.participate');
Route::get('/events/Bennovate/attend', function () {
    return Inertia::render('Bennovate/Attend', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.attend');
Route::get('/events/Bennovate/legacy', function () {
    return Inertia::render('Bennovate/Legacy', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('events.bennovate.legacy');
Route::get('/events/bennovate', function () {
    return redirect('/events/Bennovate');
});
Route::get('/events/Benovate', function () {
    return redirect('/events/Bennovate');
});
Route::get('/events/benovate', function () {
    return redirect('/events/Bennovate');
});
Route::get('/news', [NewsController::class, 'index'])->name('news');

Route::get('/sie', function () {
    return Inertia::render('Sie', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('sie');

Route::get('/aettl', function () {
    return Inertia::render('Aettl', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('aettl');

Route::get('/cci', function () {
    return Inertia::render('Cci', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('cci');

Route::get('/cse', function () {
    return Inertia::render('Cse', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('cse');

Route::get('/bse', function () {
    return Inertia::render('Bse', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bse');

Route::get('/bhf/about', function () {
    return Inertia::render('About', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.about');

Route::get('/bhf/governance', function () {
    return Inertia::render('Governance', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.governance');

Route::get('/bhf/directors-message', function () {
    return Inertia::render('ChancellorMessage', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.directors-message');

Route::get('/bhf/director-message', function () {
    return Inertia::render('ChancellorMessage', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.director-message');

Route::get('/bhf/chancellor-message', function () {
    return Inertia::render('ChancellorMessage', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.chancellor-message');

Route::get('/bhf/director-inspiration', function () {
    return Inertia::render('ChancellorMessage', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.director-inspiration');

Route::get('/bhf/hum-club', function () {
    return Inertia::render('HumClub', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.hum-club');

// Backward compatibility alias
Route::get('/bhf/ecell', function () {
    return redirect()->route('bhf.hum-club');
})->name('bhf.ecell');

Route::get('/bhf/service-providers', function () {
    return Inertia::render('ServiceProviders', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.service-providers');

Route::get('/bhf/mentors', [MentorController::class, 'index'])->name('bhf.mentors');
Route::get('/bhf/external-mentors', function () {
    return Inertia::render('ExternalMentors', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.external-mentors');
Route::get('/external-mentors', function () {
    return redirect()->route('bhf.external-mentors');
});
Route::get('/bhf/partners', [PartnerController::class, 'index'])->name('bhf.partners');

Route::get('/bhf/resource-centre', function () {
    return Inertia::render('ResourceCentre', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('bhf.resource-centre');

// Programs Dedicated Routes
Route::get('/programs/pre-incubation', function () {
    return Inertia::render('PreIncubation', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('programs.pre-incubation');

Route::get('/programs/incubation', function () {
    return Inertia::render('Incubation', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('programs.incubation');

Route::get('/programs/accelerator', function () {
    return Inertia::render('Accelerator', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('programs.accelerator');

Route::get('/programs/spacetech', function () {
    return Inertia::render('SpaceTech', ['siteContents' => SiteContentController::getAllAsMap()]);
})->name('programs.spacetech');

// Opportunities Dedicated Routes
Route::get('/opportunities/internal', [OpportunityController::class, 'internal'])->name('opportunities.internal');
Route::get('/opportunities/external', [OpportunityController::class, 'external'])->name('opportunities.external');
Route::get('/opportunities/internships', [OpportunityController::class, 'internships'])->name('opportunities.internships');

// Admin Dashboard Route with full dynamic state for CMS editing
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', [
        'startups' => \App\Models\Startup::paginate(25),
        'events' => \App\Models\Event::orderBy('date', 'asc')->paginate(25),
        'news' => \App\Models\News::orderBy('date', 'desc')->paginate(25),
        'fundingOpps' => \App\Models\FundingOpportunity::paginate(25),
        'extOpps' => \App\Models\ExternalOpportunity::paginate(25),
        'jobOpenings' => \App\Models\JobOpening::paginate(25),
        'mentors' => \App\Models\Mentor::orderBy('order', 'asc')->paginate(25),
        'partners' => \App\Models\Partner::orderBy('order', 'asc')->paginate(25),
        'siteContents' => \App\Models\SiteContent::orderBy('page')->orderBy('group')->paginate(50),
    ]);
})->middleware(['auth', 'admin'])->name('dashboard');

// Protected Admin Routes
Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Startup Admin CRUD
    Route::post('/startups', [StartupController::class, 'store'])->name('startups.store');
    Route::put('/startups/{startup}', [StartupController::class, 'update'])->name('startups.update');
    Route::delete('/startups/{startup}', [StartupController::class, 'destroy'])->name('startups.destroy');

    // Event Admin CRUD
    Route::post('/events', [EventController::class, 'store'])->name('events.store');
    Route::put('/events/{event}', [EventController::class, 'update'])->name('events.update');
    Route::delete('/events/{event}', [EventController::class, 'destroy'])->name('events.destroy');

    // News Admin CRUD
    Route::post('/news', [NewsController::class, 'store'])->name('news.store');
    Route::put('/news/{news}', [NewsController::class, 'update'])->name('news.update');
    Route::delete('/news/{news}', [NewsController::class, 'destroy'])->name('news.destroy');

    // Mentor Admin CRUD
    Route::post('/mentors', [MentorController::class, 'store'])->name('mentors.store');
    Route::put('/mentors/{mentor}', [MentorController::class, 'update'])->name('mentors.update');
    Route::delete('/mentors/{mentor}', [MentorController::class, 'destroy'])->name('mentors.destroy');

    // Partner Admin CRUD
    Route::post('/partners', [PartnerController::class, 'store'])->name('partners.store');
    Route::put('/partners/{partner}', [PartnerController::class, 'update'])->name('partners.update');
    Route::delete('/partners/{partner}', [PartnerController::class, 'destroy'])->name('partners.destroy');

    // Funding Opportunity Admin CRUD
    Route::post('/funding-opportunities', [OpportunityController::class, 'storeFunding'])->name('funding-opportunities.store');
    Route::put('/funding-opportunities/{fundingOpportunity}', [OpportunityController::class, 'updateFunding'])->name('funding-opportunities.update');
    Route::delete('/funding-opportunities/{fundingOpportunity}', [OpportunityController::class, 'destroyFunding'])->name('funding-opportunities.destroy');

    // External Opportunity Admin CRUD
    Route::post('/external-opportunities', [OpportunityController::class, 'storeExternal'])->name('external-opportunities.store');
    Route::put('/external-opportunities/{externalOpportunity}', [OpportunityController::class, 'updateExternal'])->name('external-opportunities.update');
    Route::delete('/external-opportunities/{externalOpportunity}', [OpportunityController::class, 'destroyExternal'])->name('external-opportunities.destroy');

    // Job Openings Admin CRUD
    Route::post('/job-openings', [OpportunityController::class, 'storeJobOpening'])->name('job-openings.store');
    Route::put('/job-openings/{jobOpening}', [OpportunityController::class, 'updateJobOpening'])->name('job-openings.update');
    Route::delete('/job-openings/{jobOpening}', [OpportunityController::class, 'destroyJobOpening'])->name('job-openings.destroy');

    // Site Content CMS Updates
    Route::post('/site-contents', [SiteContentController::class, 'update'])->name('site-contents.update');

    // Media & Image Upload / Removal
    Route::post('/media/upload', [MediaController::class, 'upload'])->name('media.upload');
    Route::post('/media/delete', [MediaController::class, 'destroy'])->name('media.delete');
});

Route::get('/video-stream/{filename}', function (string $filename, \Illuminate\Http\Request $request) {
    $cleanFilename = basename($filename);
    $path = public_path($cleanFilename);

    if (!file_exists($path)) {
        abort(404);
    }

    $size = filesize($path);
    $length = $size;
    $start = 0;
    $end = $size - 1;

    $headers = [
        'Content-Type' => 'video/mp4',
        'Accept-Ranges' => 'bytes',
    ];

    $range = $request->header('Range');
    if ($range && preg_match('/bytes=\h*(\d+)-(\d*)[\D.*]?/i', $range, $matches)) {
        $start = intval($matches[1]);
        if (!empty($matches[2])) {
            $end = min(intval($matches[2]), $size - 1);
        }

        if ($start >= $size || $start > $end) {
            return response('', 416, [
                'Content-Range' => sprintf('bytes */%d', $size),
            ]);
        }

        $length = ($end - $start) + 1;
        $headers['Content-Range'] = sprintf('bytes %d-%d/%d', $start, $end, $size);
        $headers['Content-Length'] = $length;

        return response()->stream(function () use ($path, $start, $length) {
            if (ob_get_level()) {
                ob_end_clean();
            }
            $fp = fopen($path, 'rb');
            fseek($fp, $start);
            $bytesLeft = $length;
            $buffer = 1024 * 64;
            while ($bytesLeft > 0 && !feof($fp) && !connection_aborted()) {
                $read = min($buffer, $bytesLeft);
                echo fread($fp, $read);
                flush();
                $bytesLeft -= $read;
            }
            fclose($fp);
        }, 206, $headers);
    }

    $headers['Content-Length'] = $size;
    return response()->stream(function () use ($path) {
        if (ob_get_level()) {
            ob_end_clean();
        }
        $fp = fopen($path, 'rb');
        while (!feof($fp) && !connection_aborted()) {
            echo fread($fp, 1024 * 64);
            flush();
        }
        fclose($fp);
    }, 200, $headers);
});

require __DIR__.'/auth.php';
