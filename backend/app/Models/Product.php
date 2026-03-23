<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'name',
        'sku',
        'category',
        'supplier',
        'price',
        'stock',
        'min_stock',
        'expiration',
        'date_added',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'expiration' => 'date',
        'date_added' => 'date',
    ];

    public function inventoryBatches(): HasMany
    {
        return $this->hasMany(InventoryBatch::class)->orderBy('received_date')->orderBy('id');
    }
}
