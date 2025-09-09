<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Symptome;
use Illuminate\Http\Request;

class SymptomeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $search = $request->get('search', '');

        $query = Symptome::query();

        // Ajouter la recherche si un terme est fourni
        if (!empty($search)) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%')
                    ->orWhere('description', 'like', '%' . $search . '%')
                    ->orWhere('category', 'like', '%' . $search . '%');
            });
        }

        // Ordonner par date de création décroissante
        $query->orderBy('created_at', 'desc');

        // Paginer les résultats
        $symptomes = $query->paginate($perPage);

        return response()->json([
            'data' => $symptomes->items(),
            'meta' => [
                'current_page' => $symptomes->currentPage(),
                'last_page' => $symptomes->lastPage(),
                'per_page' => $symptomes->perPage(),
                'total' => $symptomes->total(),
                'from' => $symptomes->firstItem(),
                'to' => $symptomes->lastItem(),
            ]
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'icon' => 'nullable|string',
            'category' => 'required|in:vision,douleur,apparence'
        ]);

        $symptome = Symptome::create($validated);

        return response()->json($symptome, 201);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Symptome $symptome)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'icon' => 'nullable|string',
            'category' => 'sometimes|required|in:vision,douleur,apparence'
        ]);

        $symptome->update($validated);

        return response()->json($symptome);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Symptome $symptome)
    {
        $symptome->delete();

        return response()->json(null, 204);
    }
}
