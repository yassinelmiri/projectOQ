<?php

namespace App\Http\Controllers;

use App\Models\Reference;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReferenceController extends Controller
{
    public function index(Request $request)
    {
        $searchTerm = $request->query('search', '');
        $statusFilter = $request->query('status', 'all');
        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $query = Reference::query();

        if (!empty($searchTerm)) {
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'like', '%' . $searchTerm . '%')
                    ->orWhere('content', 'like', '%' . $searchTerm . '%')
                    ->orWhere('category', 'like', '%' . $searchTerm . '%');
            });
        }

        if ($statusFilter !== 'all') {
            $query->where('status', $statusFilter);
        }

        $references = $query->orderBy('updated_at', 'desc')
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $references->items(),
            'current_page' => $references->currentPage(),
            'per_page' => $references->perPage(),
            'total' => $references->total(),
            'last_page' => $references->lastPage(),
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'type' => 'required|in:livre,article,recommandation',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:brouillon,publié,archivé',
            'category' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $reference = Reference::create($request->all());

        return response()->json($reference, 201);
    }

    public function show($id)
    {
        $reference = Reference::findOrFail($id);
        return response()->json($reference);
    }

    public function update(Request $request, $id)
    {
        $reference = Reference::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'type' => 'sometimes|required|in:livre,article,recommandation',
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            'status' => 'sometimes|required|in:brouillon,publié,archivé',
            'category' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $reference->update($request->all());

        return response()->json($reference);
    }

    public function destroy($id)
    {
        $reference = Reference::findOrFail($id);
        $reference->delete();

        return response()->json(['message' => 'Référence supprimée avec succès']);
    }

    public function archive($id)
    {
        $reference = Reference::findOrFail($id);
        $reference->update(['status' => 'archivé']);

        return response()->json($reference);
    }
}
