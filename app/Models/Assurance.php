<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Assurance extends Model
{
    use HasFactory;

    protected $table = 'assurance'; // si la table n’est pas plurielle
    protected $fillable = ['label'];
}
