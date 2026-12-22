<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('job_openings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('type')->default('internal'); // internal or external
            $table->string('company')->nullable();
            $table->string('location')->nullable();
            $table->string('duration')->nullable();
            $table->string('stipend')->nullable();
            $table->string('deadline')->nullable();
            $table->text('apply_link')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_openings');
    }
};
