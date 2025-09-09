<?php

namespace App\Http\Controllers;

use App\Models\Checklist;
use App\Models\ChecklistItem;   
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ChecklistController extends Controller
{
    public function index(Request $request)
    {
        $searchTerm = $request->query('search', '');
        $statusFilter = $request->query('status', 'all');
        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $query = Checklist::with('items');

        if (!empty($searchTerm)) {
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'like', '%' . $searchTerm . '%')
                    ->orWhere('description', 'like', '%' . $searchTerm . '%')
                    ->orWhereJsonContains('tags', $searchTerm);
            });
        }

        if ($statusFilter !== 'all') {
            $query->where('status', $statusFilter);
        }

        $checklists = $query->orderBy('updated_at', 'desc')
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $checklists->items(),
            'current_page' => $checklists->currentPage(),
            'per_page' => $checklists->perPage(),
            'total' => $checklists->total(),
            'last_page' => $checklists->lastPage(),
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:brouillon,publié,archivé',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:255',
            'items' => 'nullable|array',
            'items.*.text' => 'required|string',
            'items.*.explanation' => 'nullable|array',
            'items.*.has_note' => 'boolean',
            'items.*.is_visible' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $checklist = Checklist::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'tags' => $request->tags,
        ]);

        if ($request->has('items')) {
            foreach ($request->items as $itemData) {
                $checklist->items()->create([
                    'text' => $itemData['text'],
                    'explanation' => $itemData['explanation'] ?? null,
                    'has_note' => $itemData['has_note'] ?? false,
                    'is_visible' => $itemData['is_visible'] ?? true,
                ]);
            }
        }

        return response()->json($checklist->load('items'), 201);
    }

    public function show($id)
    {
        $checklist = Checklist::with('items')->findOrFail($id);
        return response()->json($checklist);
    }

    public function update(Request $request, $id)
    {
        $checklist = Checklist::with('items')->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'sometimes|required|in:brouillon,publié,archivé',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:255',
            'items' => 'nullable|array',
            'items.*.id' => 'sometimes|exists:checklist_items,id', // Pour mettre à jour un item existant
            'items.*.text' => 'required_with:items|string',
            'items.*.explanation' => 'nullable|array',
            'items.*.has_note' => 'boolean',
            'items.*.is_visible' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $checklist->update([
            'title' => $request->has('title') ? $request->title : $checklist->title,
            'description' => $request->has('description') ? $request->description : $checklist->description,
            'status' => $request->has('status') ? $request->status : $checklist->status,
            'tags' => $request->has('tags') ? $request->tags : $checklist->tags,
        ]);

        // Gestion des items
        if ($request->has('items')) {
            $existingItemIds = [];
            foreach ($request->items as $itemData) {
                if (isset($itemData['id'])) {
                    // Mise à jour d'un item existant
                    $item = $checklist->items()->find($itemData['id']);
                    if ($item) {
                        $item->update([
                            'text' => $itemData['text'],
                            'explanation' => $itemData['explanation'] ?? $item->explanation,
                            'has_note' => $itemData['has_note'] ?? $item->has_note,
                            'is_visible' => $itemData['is_visible'] ?? $item->is_visible,
                        ]);
                        $existingItemIds[] = $item->id;
                    }
                } else {
                    // Création d'un nouvel item
                    $newItem = $checklist->items()->create([
                        'text' => $itemData['text'],
                        'explanation' => $itemData['explanation'] ?? null,
                        'has_note' => $itemData['has_note'] ?? false,
                        'is_visible' => $itemData['is_visible'] ?? true,
                    ]);
                    $existingItemIds[] = $newItem->id;
                }
            }

            // Supprimer les items qui ne sont plus dans la requête
            $checklist->items()->whereNotIn('id', $existingItemIds)->delete();
        }

        return response()->json($checklist->load('items'));
    }

    public function destroy($id)
    {
        $checklist = Checklist::findOrFail($id);
        $checklist->delete();

        return response()->json(['message' => 'Checklist supprimée avec succès']);
    }

    public function archive($id)
    {
        $checklist = Checklist::findOrFail($id);
        $checklist->update(['status' => 'archivé']);

        return response()->json($checklist);
    }
}
