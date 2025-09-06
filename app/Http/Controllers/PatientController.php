<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Patient;

class PatientController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nomPrenom' => 'required|string|max:255',
            'sexe' => 'required|in:homme,femme',
            'profession' => 'nullable|string|max:255',
            'statutMarital' => 'nullable|string|max:255',
            'consanguinite' => 'nullable|in:oui,non,inconnu',
            'origine' => 'nullable|string|max:255',
            'assuranceMaladie' => 'nullable|string|max:255',
            'typeAssurance' => 'nullable|string|max:255',
            'niveauSocioEconomique' => 'nullable|string|max:255',
            'telephone' => 'nullable|string|max:255'
        ]);

        $patient = Patient::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Patient ajouté avec succès',
            'data' => $patient
        ]);
    }

    // Modifier un patient
    public function update(Request $request, $id)
    {
        $patient = Patient::find($id);

        if (!$patient) {
            return response()->json([
                "success" => false,
                "message" => "Patient not found!"
            ], 404);
        }

        $patient->update($request->all());

        return response()->json([
            "success" => true,
            "message" => "Patient updated successfully!",
            "patient" => $patient
        ]);
    }

    // Supprimer un patient
    public function destroy($id)
    {
        $patient = Patient::find($id);

        if (!$patient) {
            return response()->json([
                "success" => false,
                "message" => "Patient not found!"
            ], 404);
        }

        $patient->delete();

        return response()->json([
            "success" => true,
            "message" => "Patient deleted successfully!"
        ]);
    }

    public function index()
    {
        $patients = Patient::all();

        return response()->json([
            "success" => true,
            "patients" => $patients
        ]);
    }

    // Récupérer un patient par ID
    public function show($id)
    {
        $patient = Patient::find($id);

        if (!$patient) {
            return response()->json([
                "success" => false,
                "message" => "Patient not found!"
            ], 404);
        }

        return response()->json([
            "success" => true,
            "patient" => $patient
        ]);
    }
}
