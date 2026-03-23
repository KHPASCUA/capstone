<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pets', function (Blueprint $table) {
            $table->string('sex')->nullable()->after('age_unit');
            $table->string('color')->nullable()->after('sex');
            $table->date('birthdate')->nullable()->after('color');
            $table->text('notes')->nullable()->after('birthdate');
        });
    }

    public function down(): void
    {
        Schema::table('pets', function (Blueprint $table) {
            $table->dropColumn(['sex', 'color', 'birthdate', 'notes']);
        });
    }
};
