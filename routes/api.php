<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\SymptomeController;
use App\Http\Controllers\LibraryResourceController;
use App\Http\Controllers\ChapterController;
use App\Http\Controllers\ExamenController;
use App\Http\Controllers\AssuranceMaladieController;
use App\Http\Controllers\ChecklistController;
use App\Http\Controllers\ReferenceController;
use App\Http\Controllers\AbbreviationController;



use App\Http\Controllers\StatisticsController;

// Routes pour les statistiques
Route::get('/statistics/users', [StatisticsController::class, 'getUserStatistics']);
Route::get('/statistics/patients', [StatisticsController::class, 'getPatientStatistics']);
Route::get('/statistics/symptoms', [StatisticsController::class, 'getSymptomStatistics']);
Route::get('/statistics/users/active', [StatisticsController::class, 'getActiveUsers']);

/*
|--------------------------------------------------------------------------
| Routes API
|--------------------------------------------------------------------------
*/

// 📚 Références
Route::apiResource('references', ReferenceController::class);
Route::post('/references/{id}/archive', [ReferenceController::class, 'archive'])->name('references.archive');

// 🔤 Abréviations
Route::apiResource('abbreviations', AbbreviationController::class);
Route::post('/abbreviations/{id}/archive', [AbbreviationController::class, 'archive'])->name('abbreviations.archive');

// 📝 Examens
Route::get('/examens', [ExamenController::class, 'index']);
Route::post('/examens', [ExamenController::class, 'store']);
Route::get('/examens/{id}', [ExamenController::class, 'show']);
Route::put('/examens/{id}', [ExamenController::class, 'update']);
Route::delete('/examens/{id}', [ExamenController::class, 'destroy']);
Route::put('/examens/{id}/archive', [ExamenController::class, 'archive']);

// Étapes d’examen
Route::post('/examens/{examenId}/steps', [ExamenController::class, 'storeStep']);
Route::put('/steps/{stepId}', [ExamenController::class, 'updateStep']);
Route::delete('/steps/{stepId}', [ExamenController::class, 'destroyStep']);

// Items d’étape
Route::post('/steps/{stepId}/items', [ExamenController::class, 'storeItem']);
Route::put('/items/{itemId}', [ExamenController::class, 'updateItem']);
Route::delete('/items/{itemId}', [ExamenController::class, 'destroyItem']);

// ✅ Autres ressources API
Route::apiResource('checklists', ChecklistController::class);
Route::post('/checklists/{id}/archive', [ChecklistController::class, 'archive'])->name('checklists.archive');

Route::apiResource('assurance-maladies', AssuranceMaladieController::class);
Route::apiResource('users', UserController::class);
Route::apiResource('chapters', ChapterController::class);
Route::apiResource('symptomes', SymptomeController::class);
Route::apiResource('library', LibraryResourceController::class);
Route::apiResource('patients', PatientController::class);

// 🔐 Authentification
Route::post('/register', [RegisterController::class, 'register']);
Route::post('/login', [LoginController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [LogoutController::class, 'logout']); // POST au lieu de GET
    Route::get('/user', [UserController::class, 'user']);
});
