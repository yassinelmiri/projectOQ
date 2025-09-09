<?php

namespace App\Http\Controllers;

use App\Models\Abbreviation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AbbreviationController extends Controller
{
    public function index(Request $request)
    {
        $searchTerm = $request->query('search', '');
        $statusFilter = $request->query('status', 'all');
        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $query = Abbreviation::query();

        if (!empty($searchTerm)) {
            $query->where(function ($q) use ($searchTerm) {
                $q->where('abbreviation', 'like', '%' . $searchTerm . '%')
                    ->orWhere('definition', 'like', '%' . $searchTerm . '%');
            });
        }

        if ($statusFilter !== 'all') {
            $query->where('status', $statusFilter);
        }

        $abbreviations = $query->orderBy('updated_at', 'desc')
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $abbreviations->items(),
            'current_page' => $abbreviations->currentPage(),
            'per_page' => $abbreviations->perPage(),
            'total' => $abbreviations->total(),
            'last_page' => $abbreviations->lastPage(),
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'abbreviation' => 'required|string|max:255',
            'definition' => 'required|string',
            'status' => 'required|in:brouillon,publié,archivé',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $abbreviation = Abbreviation::create($request->all());

        return response()->json($abbreviation, 201);
    }

    public function show($id)
    {
        $abbreviation = Abbreviation::findOrFail($id);
        return response()->json($abbreviation);
    }

    public function update(Request $request, $id)
    {
        $abbreviation = Abbreviation::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'abbreviation' => 'sometimes|required|string|max:255',
            'definition' => 'sometimes|required|string',
            'status' => 'sometimes|required|in:brouillon,publié,archivé',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $abbreviation->update($request->all());

        return response()->json($abbreviation);
    }

    public function destroy($id)
    {
        $abbreviation = Abbreviation::findOrFail($id);
        $abbreviation->delete();

        return response()->json(['message' => 'Abréviation supprimée avec succès']);
    }

    public function archive($id)
    {
        $abbreviation = Abbreviation::findOrFail($id);
        $abbreviation->update(['status' => 'archivé']);

        return response()->json($abbreviation);
    }
}
