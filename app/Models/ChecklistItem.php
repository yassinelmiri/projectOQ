<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChecklistItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'checklist_id',
        'text',
        'explanation',
        'has_note',
        'is_visible'
    ];

    protected $casts = [
        'explanation' => 'array',
        'has_note' => 'boolean',
        'is_visible' => 'boolean',
    ];

    public function checklist()
    {
        return $this->belongsTo(Checklist::class);
    }
}
