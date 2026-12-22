<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Startup;
use Illuminate\Support\Facades\Cache;

$json = file_get_contents(__DIR__ . '/startups_extracted.json');
$startups = json_decode($json, true);

echo "Loading " . count($startups) . " startups into database...\n";

Startup::truncate();

foreach ($startups as $s) {
    Startup::create([
        'name' => $s['name'],
        'sector' => $s['sector'],
        'founders' => $s['founders'],
        'description' => $s['description'],
        'stage' => $s['stage'],
        'funding_stage' => $s['funding_stage'],
        'logo' => $s['logo'],
        'email' => $s['email'] ?? null,
        'website' => $s['website'] ?? null,
        'linkedin' => $s['linkedin'] ?? null,
        'twitter' => $s['twitter'] ?? null,
    ]);
}

Cache::flush();
echo "Success! Database populated with " . Startup::count() . " startups from 'public/startup portfolio'.\n";
