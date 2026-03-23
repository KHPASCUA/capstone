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
        Schema::table('products', function (Blueprint $table) {
            $table->string('sku')->nullable()->after('name');
            $table->string('category')->nullable()->after('sku');
            $table->string('supplier')->nullable()->after('category');
            $table->integer('min_stock')->default(0)->after('stock');
            $table->date('expiration')->nullable()->after('min_stock');
            $table->date('date_added')->nullable()->after('expiration');
        });

        Schema::table('billings', function (Blueprint $table) {
            $table->string('billing_type')->default('product_sale')->after('user_id');
            $table->json('items')->nullable()->after('amount');
            $table->text('description')->nullable()->after('items');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('billings', function (Blueprint $table) {
            $table->dropColumn(['billing_type', 'items', 'description']);
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['sku', 'category', 'supplier', 'min_stock', 'expiration', 'date_added']);
        });
    }
};
