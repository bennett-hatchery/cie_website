<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Widens URL columns from varchar(255) to text so long URLs don't truncate.
     */
    public function up(): void
    {
        Schema::table('startups', function (Blueprint $table) {
            $table->text('logo')->nullable()->change();
            $table->text('website')->nullable()->change();
            $table->text('linkedin')->nullable()->change();
            $table->text('twitter')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('startups', function (Blueprint $table) {
            $table->string('logo')->nullable()->change();
            $table->string('website')->nullable()->change();
            $table->string('linkedin')->nullable()->change();
            $table->string('twitter')->nullable()->change();
        });
    }
};
