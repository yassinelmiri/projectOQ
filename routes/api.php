<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PatientController;

// user registration (sign-up)
   Route::post('/register', [RegisterController::class, 'register']);

// user login
    Route::post('/login', [LoginController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
    // user logout
    Route::post('/patients', [PatientController::class, 'store']);
    Route::get('/logout', [LogoutController::class, 'logout']);
    Route::put('/patients/{id}', [PatientController::class, 'update']);
    Route::delete('/patients/{id}', [PatientController::class, 'destroy']);
    // Récupérer tous les patients
    Route::get('/patients', [PatientController::class, 'index']);
    Route::get('/patients/{id}', [PatientController::class, 'show']);
    Route::middleware('auth:sanctum')->get('/user', [UserController::class, 'user']);
});
