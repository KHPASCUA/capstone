<?php

namespace App\Http\Controllers;

use App\Models\Billing;
use App\Models\Product;
use App\Services\InventoryFifoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class BillingController extends Controller
{
    public function __construct(private readonly InventoryFifoService $inventoryFifoService)
    {
    }

    public function index(Request $request)
    {
        $query = Billing::with('user')->latest('billing_date')->latest('created_at');

        if ($this->isCustomer($request)) {
            $query->where('user_id', $this->currentUser($request)->id);
        } elseif (!$this->hasRole($request, 'administrator', 'cashier')) {
            $query->where('user_id', $this->currentUser($request)->id);
        }

        return $query->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'billing_type' => ['nullable', Rule::in(['product_sale'])],
            'amount' => 'required|numeric|min:0',
            'items' => 'nullable|array',
            'items.*.product_id' => 'required_with:items|exists:products,id',
            'items.*.name' => 'required_with:items|string',
            'items.*.price' => 'required_with:items|numeric|min:0',
            'items.*.quantity' => 'required_with:items|integer|min:1',
            'description' => 'nullable|string',
            'status' => ['nullable', Rule::in(['paid', 'unpaid'])],
            'billing_date' => 'nullable|date',
        ]);

        if ($this->isCustomer($request)) {
            $validated['user_id'] = $this->currentUser($request)->id;
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'cashier', 'receptionist', 'owner_manager'), 403, 'Forbidden.');
        }

        $billing = DB::transaction(function () use ($validated) {
            $preparedItems = [];

            foreach ($validated['items'] ?? [] as $item) {
                $product = Product::findOrFail($item['product_id']);

                if ($product->stock < $item['quantity']) {
                    abort(422, "{$product->name} does not have enough stock.");
                }

                $allocations = $this->inventoryFifoService->consume($product, (int) $item['quantity']);

                $preparedItems[] = [
                    ...$item,
                    'fifo_batches' => $allocations,
                ];
            }

            return Billing::create([
                'user_id' => $validated['user_id'],
                'billing_type' => $validated['billing_type'] ?? 'product_sale',
                'amount' => $validated['amount'],
                'items' => $preparedItems,
                'description' => $validated['description'] ?? null,
                'status' => $validated['status'] ?? 'paid',
                'billing_date' => $validated['billing_date'] ?? now()->toDateString(),
            ]);
        });

        return response()->json($billing->load('user'), 201);
    }

    public function show(Request $request, $id)
    {
        $billing = Billing::with('user')->findOrFail($id);

        if ($this->isCustomer($request) || !$this->hasRole($request, 'administrator', 'cashier')) {
            abort_unless($billing->user_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        return $billing;
    }

    public function update(Request $request, $id)
    {
        abort_unless($this->hasRole($request, 'administrator', 'cashier', 'owner_manager'), 403, 'Forbidden.');

        $billing = Billing::findOrFail($id);
        $validated = $request->validate([
            'billing_type' => ['sometimes', Rule::in(['product_sale'])],
            'amount' => 'sometimes|numeric|min:0',
            'items' => 'nullable|array',
            'description' => 'nullable|string',
            'status' => ['nullable', Rule::in(['paid', 'unpaid'])],
            'billing_date' => 'nullable|date',
        ]);

        $billing->update($validated);
        return response()->json($billing, 200);
    }

    public function destroy(Request $request, $id)
    {
        abort_unless($this->hasRole($request, 'administrator', 'cashier'), 403, 'Forbidden.');

        Billing::destroy($id);
        return response()->json(null, 204);
    }
}
