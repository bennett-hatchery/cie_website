<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('external_opportunities', function (Blueprint $table) {
            $table->text('eligibility')->change();
            $table->text('link')->change();
        });
    }

    public function down(): void
    {
        Schema::table('external_opportunities', function (Blueprint $table) {
            $table->string('eligibility')->change();
            $table->string('link')->change();
        });
    }
};
