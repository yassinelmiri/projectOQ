<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bibliotheque extends Model
{
    use HasFactory;

    protected $table = 'bibliotheque'; // table non plurielle
    protected $fillable = ['titre', 'description', 'lien_youtube'];
}
