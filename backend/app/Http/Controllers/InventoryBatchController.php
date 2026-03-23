<?php

namespace App\Http\Controllers;

use App\Models\InventoryBatch;
use App\Models\Product;
use App\Services\InventoryFifoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InventoryBatchController extends Controller
{
    public function __construct(private readonly InventoryFifoService $inventoryFifoService)
    {
    }

    public function index(Product $product)
    {
        abort_unless(request()->user()?->role === 'administrator', 403, 'Forbidden.');

        return $product->inventoryBatches()
            ->orderBy('received_date')
            ->orderBy('id')
            ->get();
    }

    public function store(Request $request, Product $product)
    {
        $validated = $request->validate([
            'quantity_received' => 'required|integer|min:1',
            'received_date' => 'required|date',
            'reference' => 'nullable|string|max:255',
        ]);

        $batch = DB::transaction(fn () => $this->inventoryFifoService->addBatch(
            $product,
            (int) $validated['quantity_received'],
            $validated['received_date'],
            $validated['reference'] ?? null
        ));

        return response()->json($batch, 201);
    }

    public function update(Request $request, Product $product, InventoryBatch $inventoryBatch)
    {
        abort_unless($inventoryBatch->product_id === $product->id, 404);

        $validated = $request->validate([
            'quantity_received' => 'required|integer|min:1',
            'received_date' => 'required|date',
            'reference' => 'nullable|string|max:255',
        ]);

        $batch = DB::transaction(fn () => $this->inventoryFifoService->updateBatch(
            $inventoryBatch,
            (int) $validated['quantity_received'],
            $validated['received_date'],
            $validated['reference'] ?? null
        ));

        return response()->json($batch);
    }

    public function destroy(Product $product, InventoryBatch $inventoryBatch)
    {
        abort_unless($inventoryBatch->product_id === $product->id, 404);

        DB::transaction(fn () => $this->inventoryFifoService->deleteBatch($inventoryBatch));

        return response()->json(['message' => 'Batch deleted successfully.']);
    }
}
