<?php

namespace App\Http\Controllers;

use App\Models\Chapter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ChapterController extends Controller
{
    public function index(Request $request)
    {
        $query = Chapter::query();

        // Recherche
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%')
                    ->orWhere('content', 'like', '%' . $search . '%')
                    ->orWhereJsonContains('tags', $search);
            });
        }

        // Filtre par statut
        if ($request->has('status') && $request->status != 'all') {
            $query->where('status', $request->status);
        }

        // Pagination
        $perPage = $request->perPage ?? 10;
        $chapters = $query->orderBy('order')->paginate($perPage);

        return response()->json([
            'success' => true,
            'chapters' => $chapters->items(),
            'total' => $chapters->total(),
            'currentPage' => $chapters->currentPage(),
            'perPage' => $chapters->perPage(),
            'lastPage' => $chapters->lastPage()
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:brouillon,publié,archivé',
            'order' => 'nullable|integer',
            'is_visible' => 'boolean',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        // Déterminer l'ordre si non fourni
        $order = $request->order;
        if (is_null($order)) {
            $order = Chapter::max('order') + 1;
        }

        $chapter = Chapter::create([
            'title' => $request->title,
            'content' => $request->content,
            'status' => $request->status,
            'order' => $order,
            'is_visible' => $request->is_visible ?? true,
            'tags' => $request->tags ?? []
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Chapitre créé avec succès',
            'chapter' => $chapter
        ], 201);
    }

    public function show($id)
    {
        $chapter = Chapter::find($id);

        if (!$chapter) {
            return response()->json([
                'success' => false,
                'message' => 'Chapitre non trouvé'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'chapter' => $chapter
        ]);
    }

    public function update(Request $request, $id)
    {
        $chapter = Chapter::find($id);

        if (!$chapter) {
            return response()->json([
                'success' => false,
                'message' => 'Chapitre non trouvé'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            'status' => 'sometimes|required|in:brouillon,publié,archivé',
            'order' => 'sometimes|integer',
            'is_visible' => 'sometimes|boolean',
            'tags' => 'sometimes|nullable|array',
            'tags.*' => 'string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $chapter->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Chapitre mis à jour avec succès',
            'chapter' => $chapter
        ]);
    }

    public function destroy($id)
    {
        $chapter = Chapter::find($id);

        if (!$chapter) {
            return response()->json([
                'success' => false,
                'message' => 'Chapitre non trouvé'
            ], 404);
        }

        $chapter->delete();

        return response()->json([
            'success' => true,
            'message' => 'Chapitre supprimé avec succès'
        ]);
    }
}
