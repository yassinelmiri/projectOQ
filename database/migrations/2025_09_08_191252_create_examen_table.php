<?php
// database/migrations/xxxx_xx_xx_xxxxxx_create_examens_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('examens', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('status', ['brouillon', 'publié', 'archivé'])->default('brouillon');
            $table->json('tags')->nullable();
            $table->timestamps();
        });

        Schema::create('examen_steps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('examen_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->integer('order')->default(0);
            $table->text('introduction')->nullable();
            $table->timestamps();
        });

        Schema::create('step_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('step_id')->constrained('examen_steps')->onDelete('cascade');
            $table->string('text');
            $table->enum('type', ['checkbox', 'input'])->default('checkbox');
            $table->text('interest')->nullable();
            $table->text('technique')->nullable();
            $table->text('normal')->nullable();
            $table->text('pathological')->nullable();
            $table->text('pitfalls')->nullable();
            $table->boolean('has_note')->default(false);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('step_items');
        Schema::dropIfExists('examen_steps');
        Schema::dropIfExists('examens');
    }
};
