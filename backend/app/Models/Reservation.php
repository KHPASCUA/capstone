<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'pet_id',
        'reservation_date',
        'check_in_date',
        'check_out_date',
        'room_type',
        'special_requests',
        'price',
        'status',
    ];

    protected $casts = [
        'reservation_date' => 'datetime',
        'check_in_date' => 'date',
        'check_out_date' => 'date',
        'price' => 'decimal:2',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }
}
