<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('references', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['livre', 'article', 'recommandation']);
            $table->string('title');
            $table->text('content');
            $table->enum('status', ['brouillon', 'publié', 'archivé'])->default('brouillon');
            $table->string('category')->nullable();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('references');
    }
};
