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
        Schema::table('reservations', function (Blueprint $table) {
            $table->date('check_in_date')->nullable()->after('reservation_date');
            $table->date('check_out_date')->nullable()->after('check_in_date');
            $table->string('room_type')->nullable()->after('check_out_date');
            $table->text('special_requests')->nullable()->after('room_type');
            $table->decimal('price', 10, 2)->default(0)->after('special_requests');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('reservations', function (Blueprint $table) {
            $table->dropColumn([
                'check_in_date',
                'check_out_date',
                'room_type',
                'special_requests',
                'price',
            ]);
        });
    }
};
