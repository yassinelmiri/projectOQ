<?php

namespace App\Http\Controllers;

use App\Models\AssuranceMaladie;
use Illuminate\Http\Request;

class AssuranceMaladieController extends Controller
{
    public function index(Request $request)
    {
        $searchTerm = $request->query('search', '');
        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);
        $query = AssuranceMaladie::query();

        if (!empty($searchTerm)) {
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'like', '%' . $searchTerm . '%')
                    ->orWhere('description', 'like', '%' . $searchTerm . '%');
            });
        }

        $assurances = $query->orderBy('created_at', 'desc')
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $assurances->items(),
            'current_page' => $assurances->currentPage(),
            'per_page' => $assurances->perPage(),
            'total' => $assurances->total(),
            'last_page' => $assurances->lastPage(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'coverage' => 'required|in:basic,medium,comprehensive'
        ]);

        $assurance = AssuranceMaladie::create($validated);

        return response()->json($assurance, 201);
    }

    public function show($id)
    {
        $assurance = AssuranceMaladie::findOrFail($id);
        return response()->json($assurance);
    }

    public function update(Request $request, $id)
    {
        $assurance = AssuranceMaladie::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'coverage' => 'sometimes|required|in:basic,medium,comprehensive'
        ]);

        $assurance->update($validated);

        return response()->json($assurance);
    }

    public function destroy($id)
    {
        $assurance = AssuranceMaladie::findOrFail($id);
        $assurance->delete();

        return response()->json(['message' => 'Assurance supprimée avec succès']);
    }
}
