<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    use HasFactory;

    protected $fillable = [
        'nomPrenom',
        'sexe',
        'profession',
        'statutMarital',
        'consanguinite',
        'origine',
        'assuranceMaladie',
        'typeAssurance',
        'niveauSocioEconomique',
        'telephone'
    ];
}
