<?php
// app/Models/ExamenStep.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ExamenStep extends Model
{
    use HasFactory;

    protected $fillable = [
        'examen_id',
        'title',
        'order',
        'introduction'
    ];

    public function examen(): BelongsTo
    {
        return $this->belongsTo(Examen::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(StepItem::class)->orderBy('id');
    }
}
