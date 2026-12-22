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
        Schema::create('funding_opportunities', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('eligibility');
            $table->string('deadline');
            $table->string('amount');
            $table->string('link');
            $table->string('category'); // Government Grant, VC, Angel, University, Accelerator
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('funding_opportunities');
    }
};
