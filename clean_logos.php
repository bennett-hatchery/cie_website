<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Startup;
use Illuminate\Support\Facades\Cache;

$count = Startup::where('logo', 'like', '%avatar.vercel.sh%')->count();
echo "Found {$count} startups with avatar.vercel.sh placeholder.\n";

Startup::where('logo', 'like', '%avatar.vercel.sh%')->update(['logo' => null]);

Cache::flush();
echo "Updated! Total null logos: " . Startup::whereNull('logo')->count() . " out of " . Startup::count() . "\n";
