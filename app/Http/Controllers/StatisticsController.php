<?php
// app/Http/Controllers/StatisticsController.php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Patient;
use App\Models\Symptome;
use Illuminate\Http\Request;

class StatisticsController extends Controller
{
    // Statistiques des utilisateurs
    public function getUserStatistics(Request $request)
    {
        try {
            $data = [
                'total' => User::count(),
            ];

            return response()->json([
                'success' => true,
                'data' => $data
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des statistiques utilisateurs',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Statistiques des patients
    public function getPatientStatistics(Request $request)
    {
        try {
            $data = [
                'total' => Patient::count(),
            ];

            return response()->json([
                'success' => true,
                'data' => $data
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des statistiques patients',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Statistiques des symptômes
    public function getSymptomStatistics(Request $request)
    {
        try {
            $data = [
                'total' => Symptome::count(),
            ];

            return response()->json([
                'success' => true,
                'data' => $data
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des statistiques symptômes',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Statistiques des utilisateurs actifs
    public function getActiveUsers(Request $request)
    {
        try {
            $activeUsers = User::where('status', 'active')->count();

            return response()->json([
                'success' => true,
                'data' => [
                    'activeUsers' => $activeUsers
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des utilisateurs actifs',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
