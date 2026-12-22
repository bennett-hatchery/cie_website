<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('site_contents', function (Blueprint $table) {
            $table->id();
            $table->string('page')->index(); // welcome, about, mentors, partners, portfolio, events, news, opportunities, sie, aettl, cci, cse, bse, ecell, global
            $table->string('section')->nullable()->index(); // hero, banner, stats, mission, vision, etc.
            $table->string('key')->unique(); // e.g. welcome.hero.title
            $table->string('label'); // e.g. Hero Main Title
            $table->string('type')->default('text'); // text, textarea, image, url, number, json
            $table->text('value')->nullable();
            $table->string('group')->nullable()->default('General');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('site_contents');
    }
};
