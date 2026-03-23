<?php

namespace App\Services;

use App\Models\InventoryBatch;
use App\Models\Product;
use Illuminate\Validation\ValidationException;

class InventoryFifoService
{
    public function addBatch(Product $product, int $quantity, ?string $receivedDate = null, ?string $reference = null): InventoryBatch
    {
        $batch = InventoryBatch::create([
            'product_id' => $product->id,
            'quantity_received' => $quantity,
            'quantity_remaining' => $quantity,
            'received_date' => $receivedDate ?: now()->toDateString(),
            'reference' => $reference,
        ]);

        $this->syncProductStock($product);

        return $batch;
    }

    public function consume(Product $product, int $quantity): array
    {
        $remainingToConsume = $quantity;
        $allocations = [];

        $batches = $product->inventoryBatches()
            ->where('quantity_remaining', '>', 0)
            ->orderBy('received_date')
            ->orderBy('id')
            ->lockForUpdate()
            ->get();

        foreach ($batches as $batch) {
            if ($remainingToConsume <= 0) {
                break;
            }

            $taken = min($batch->quantity_remaining, $remainingToConsume);
            $batch->decrement('quantity_remaining', $taken);
            $remainingToConsume -= $taken;

            $allocations[] = [
                'batch_id' => $batch->id,
                'received_date' => $batch->received_date?->toDateString(),
                'quantity' => $taken,
            ];
        }

        if ($remainingToConsume > 0) {
            throw ValidationException::withMessages([
                'items' => ["{$product->name} does not have enough stock for FIFO deduction."],
            ]);
        }

        $this->syncProductStock($product);

        return $allocations;
    }

    public function adjustStock(Product $product, int $targetStock, ?string $receivedDate = null): void
    {
        $currentStock = (int) $product->stock;
        $delta = $targetStock - $currentStock;

        if ($delta > 0) {
            $this->addBatch($product, $delta, $receivedDate, 'Manual restock');
            return;
        }

        if ($delta < 0) {
            $this->consume($product, abs($delta));
        }
    }

    public function updateBatch(InventoryBatch $batch, int $quantityReceived, ?string $receivedDate = null, ?string $reference = null): InventoryBatch
    {
        $consumedQuantity = $batch->quantity_received - $batch->quantity_remaining;

        if ($quantityReceived < $consumedQuantity) {
            throw ValidationException::withMessages([
                'quantity_received' => ['Quantity received cannot be lower than the quantity already consumed.'],
            ]);
        }

        $batch->update([
            'quantity_received' => $quantityReceived,
            'quantity_remaining' => $quantityReceived - $consumedQuantity,
            'received_date' => $receivedDate ?: $batch->received_date?->toDateString() ?: now()->toDateString(),
            'reference' => $reference,
        ]);

        $this->syncProductStock($batch->product);

        return $batch->fresh();
    }

    public function deleteBatch(InventoryBatch $batch): void
    {
        if ($batch->quantity_remaining !== $batch->quantity_received) {
            throw ValidationException::withMessages([
                'batch' => ['You can only delete a batch that has not been partially consumed.'],
            ]);
        }

        $product = $batch->product;
        $batch->delete();
        $this->syncProductStock($product);
    }

    public function syncProductStock(Product $product): void
    {
        $product->update([
            'stock' => (int) $product->inventoryBatches()->sum('quantity_remaining'),
        ]);
    }
}
