<?php
// app/Models/StepItem.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StepItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'step_id',
        'text',
        'type',
        'interest',
        'technique',
        'normal',
        'pathological',
        'pitfalls',
        'has_note',
        'is_visible'
    ];

    protected $casts = [
        'has_note' => 'boolean',
        'is_visible' => 'boolean'
    ];

    public function step(): BelongsTo
    {
        return $this->belongsTo(ExamenStep::class);
    }
}
