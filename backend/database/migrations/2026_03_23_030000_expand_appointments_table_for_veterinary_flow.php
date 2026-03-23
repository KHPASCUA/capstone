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
        Schema::table('appointments', function (Blueprint $table) {
            $table->string('status')->default('Pending')->after('notes');
            $table->time('time_in')->nullable()->after('status');
            $table->time('time_out')->nullable()->after('time_in');
            $table->text('diagnosis')->nullable()->after('time_out');
            $table->text('treatment')->nullable()->after('diagnosis');
            $table->decimal('fee', 10, 2)->default(500)->after('treatment');
            $table->json('records')->nullable()->after('fee');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('appointments', function (Blueprint $table) {
            $table->dropColumn([
                'status',
                'time_in',
                'time_out',
                'diagnosis',
                'treatment',
                'fee',
                'records',
            ]);
        });
    }
};
