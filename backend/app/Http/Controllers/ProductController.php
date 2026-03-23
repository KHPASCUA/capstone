<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Services\InventoryFifoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function __construct(private readonly InventoryFifoService $inventoryFifoService)
    {
    }

    public function index(Request $request)
    {
        $query = Product::query()->orderBy('name');

        if ($this->hasRole($request, 'administrator')) {
            $query->with('inventoryBatches');
        }

        return $query->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'sku' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:255',
            'supplier' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'min_stock' => 'nullable|integer|min:0',
            'expiration' => 'nullable|date',
            'date_added' => 'nullable|date',
        ]);

        $product = DB::transaction(function () use ($validated) {
            $product = Product::create([
                ...$validated,
                'stock' => 0,
                'min_stock' => $validated['min_stock'] ?? 0,
                'date_added' => $validated['date_added'] ?? now()->toDateString(),
            ]);

            if (($validated['stock'] ?? 0) > 0) {
                $this->inventoryFifoService->addBatch(
                    $product,
                    (int) $validated['stock'],
                    $validated['date_added'] ?? now()->toDateString(),
                    'Initial stock'
                );
            }

            return $product->fresh('inventoryBatches');
        });

        return response()->json($product, 201);
    }

    public function show(Request $request, $id)
    {
        $query = Product::query();

        if ($this->hasRole($request, 'administrator')) {
            $query->with('inventoryBatches');
        }

        return $query->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'sku' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:255',
            'supplier' => 'nullable|string|max:255',
            'price' => 'sometimes|required|numeric|min:0',
            'stock' => 'sometimes|required|integer|min:0',
            'min_stock' => 'nullable|integer|min:0',
            'expiration' => 'nullable|date',
            'date_added' => 'nullable|date',
        ]);

        $updatedProduct = DB::transaction(function () use ($product, $validated) {
            $targetStock = array_key_exists('stock', $validated) ? (int) $validated['stock'] : (int) $product->stock;

            $product->update(collect($validated)
                ->except('stock')
                ->toArray());

            if (array_key_exists('stock', $validated)) {
                $this->inventoryFifoService->adjustStock(
                    $product->fresh(),
                    $targetStock,
                    $validated['date_added'] ?? $product->date_added?->toDateString()
                );
            }

            return $product->fresh('inventoryBatches');
        });

        return response()->json($updatedProduct, 200);
    }

    public function destroy($id)
    {
        Product::destroy($id);
        return response()->json(null, 204);
    }
}
