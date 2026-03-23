<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'pet_id',
        'appointment_date',
        'service_type',
        'notes',
        'status',
        'time_in',
        'time_out',
        'diagnosis',
        'treatment',
        'fee',
        'records',
    ];

    protected $casts = [
        'appointment_date' => 'datetime',
        'records' => 'array',
        'fee' => 'decimal:2',
    ];

    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }
}
