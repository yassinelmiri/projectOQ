<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('assurance_maladies', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->enum('coverage', ['basic', 'medium', 'comprehensive'])->default('basic');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('assurance_maladies');
    }
};
