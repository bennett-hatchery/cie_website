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
        Schema::create('external_opportunities', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('eligibility');
            $table->string('deadline');
            $table->text('description')->nullable();
            $table->string('amount')->nullable();
            $table->string('link');
            $table->string('category'); // Hackathon, Pitch Competition, Fellowship, Challenge
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('external_opportunities');
    }
};
