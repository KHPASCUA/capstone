<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('inventory_batches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->integer('quantity_received');
            $table->integer('quantity_remaining');
            $table->date('received_date');
            $table->string('reference')->nullable();
            $table->timestamps();
        });

        $products = DB::table('products')
            ->select('id', 'stock', 'date_added', 'created_at')
            ->where('stock', '>', 0)
            ->get();

        foreach ($products as $product) {
            DB::table('inventory_batches')->insert([
                'product_id' => $product->id,
                'quantity_received' => (int) $product->stock,
                'quantity_remaining' => (int) $product->stock,
                'received_date' => $product->date_added ?: substr((string) $product->created_at, 0, 10) ?: now()->toDateString(),
                'reference' => 'Opening stock',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_batches');
    }
};
