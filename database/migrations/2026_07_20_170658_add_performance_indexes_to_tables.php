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
        Schema::table('startups', function (Blueprint $table) {
            $table->index('sector');
            $table->index('stage');
            $table->index('funding_stage');
        });

        Schema::table('events', function (Blueprint $table) {
            $table->index('date');
        });

        Schema::table('news', function (Blueprint $table) {
            $table->index('date');
            $table->index('category');
        });

        Schema::table('funding_opportunities', function (Blueprint $table) {
            $table->index('deadline');
        });

        Schema::table('external_opportunities', function (Blueprint $table) {
            $table->index('deadline');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('startups', function (Blueprint $table) {
            $table->dropIndex(['sector']);
            $table->dropIndex(['stage']);
            $table->dropIndex(['funding_stage']);
        });

        Schema::table('events', function (Blueprint $table) {
            $table->dropIndex(['date']);
        });

        Schema::table('news', function (Blueprint $table) {
            $table->dropIndex(['date']);
            $table->dropIndex(['category']);
        });

        Schema::table('funding_opportunities', function (Blueprint $table) {
            $table->dropIndex(['deadline']);
        });

        Schema::table('external_opportunities', function (Blueprint $table) {
            $table->dropIndex(['deadline']);
        });
    }
};
