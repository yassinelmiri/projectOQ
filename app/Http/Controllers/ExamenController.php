<?php
// app/Http/Controllers/ExamenController.php

namespace App\Http\Controllers;

use App\Models\Examen;
use App\Models\ExamenStep;
use App\Models\StepItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExamenController extends Controller
{
    public function index(Request $request)
    {
        $searchTerm = $request->query('search', '');
        $statusFilter = $request->query('status', 'all');
        $perPage = $request->query('perPage', 10);

        $examens = Examen::withCount('steps')
            ->when($searchTerm, function ($query, $searchTerm) {
                return $query->where('title', 'like', '%' . $searchTerm . '%')
                    ->orWhere('description', 'like', '%' . $searchTerm . '%')
                    ->orWhereJsonContains('tags', $searchTerm);
            })
            ->when($statusFilter !== 'all', function ($query) use ($statusFilter) {
                return $query->where('status', $statusFilter);
            })
            ->orderBy('updated_at', 'desc')
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'examens' => $examens->items(),
            'total' => $examens->total(),
            'currentPage' => $examens->currentPage(),
            'perPage' => $examens->perPage(),
            'lastPage' => $examens->lastPage()
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:brouillon,publié,archivé',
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

        $examen = Examen::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'tags' => $request->tags ?? []
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Examen créé avec succès',
            'examen' => $examen
        ], 201);
    }

    public function show($id)
    {
        $examen = Examen::with(['steps' => function ($query) {
            $query->orderBy('order')->with('items');
        }])->find($id);

        if (!$examen) {
            return response()->json([
                'success' => false,
                'message' => 'Examen non trouvé'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'examen' => $examen
        ]);
    }

    public function update(Request $request, $id)
    {
        $examen = Examen::find($id);

        if (!$examen) {
            return response()->json([
                'success' => false,
                'message' => 'Examen non trouvé'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:brouillon,publié,archivé',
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

        $examen->update([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'tags' => $request->tags ?? $examen->tags
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Examen mis à jour avec succès',
            'examen' => $examen
        ]);
    }

    public function destroy($id)
    {
        $examen = Examen::find($id);

        if (!$examen) {
            return response()->json([
                'success' => false,
                'message' => 'Examen non trouvé'
            ], 404);
        }

        $examen->delete();

        return response()->json([
            'success' => true,
            'message' => 'Examen supprimé avec succès'
        ]);
    }

    public function archive($id)
    {
        $examen = Examen::find($id);

        if (!$examen) {
            return response()->json([
                'success' => false,
                'message' => 'Examen non trouvé'
            ], 404);
        }

        $examen->update(['status' => 'archivé']);

        return response()->json([
            'success' => true,
            'message' => 'Examen archivé avec succès',
            'examen' => $examen
        ]);
    }

    // Méthodes pour gérer les étapes
    public function storeStep(Request $request, $examenId)
    {
        $examen = Examen::find($examenId);

        if (!$examen) {
            return response()->json([
                'success' => false,
                'message' => 'Examen non trouvé'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'order' => 'nullable|integer',
            'introduction' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $order = $request->order ?? ($examen->steps()->max('order') + 1);

        $step = ExamenStep::create([
            'examen_id' => $examenId,
            'title' => $request->title,
            'order' => $order,
            'introduction' => $request->introduction
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Étape créée avec succès',
            'step' => $step
        ], 201);
    }

    public function updateStep(Request $request, $stepId)
    {
        $step = ExamenStep::find($stepId);

        if (!$step) {
            return response()->json([
                'success' => false,
                'message' => 'Étape non trouvée'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'order' => 'nullable|integer',
            'introduction' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $step->update([
            'title' => $request->title,
            'order' => $request->order ?? $step->order,
            'introduction' => $request->introduction
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Étape mise à jour avec succès',
            'step' => $step
        ]);
    }

    public function destroyStep($stepId)
    {
        $step = ExamenStep::find($stepId);

        if (!$step) {
            return response()->json([
                'success' => false,
                'message' => 'Étape non trouvée'
            ], 404);
        }

        $step->delete();

        return response()->json([
            'success' => true,
            'message' => 'Étape supprimée avec succès'
        ]);
    }

    // Méthodes pour gérer les items d'étape
    public function storeItem(Request $request, $stepId)
    {
        $step = ExamenStep::find($stepId);

        if (!$step) {
            return response()->json([
                'success' => false,
                'message' => 'Étape non trouvée'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'text' => 'required|string|max:255',
            'type' => 'required|in:checkbox,input',
            'interest' => 'nullable|string',
            'technique' => 'nullable|string',
            'normal' => 'nullable|string',
            'pathological' => 'nullable|string',
            'pitfalls' => 'nullable|string',
            'has_note' => 'boolean',
            'is_visible' => 'boolean'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $item = StepItem::create([
            'step_id' => $stepId,
            'text' => $request->text,
            'type' => $request->type,
            'interest' => $request->interest,
            'technique' => $request->technique,
            'normal' => $request->normal,
            'pathological' => $request->pathological,
            'pitfalls' => $request->pitfalls,
            'has_note' => $request->has_note ?? false,
            'is_visible' => $request->is_visible ?? true
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Item créé avec succès',
            'item' => $item
        ], 201);
    }

    public function updateItem(Request $request, $itemId)
    {
        $item = StepItem::find($itemId);

        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Item non trouvé'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'text' => 'required|string|max:255',
            'type' => 'required|in:checkbox,input',
            'interest' => 'nullable|string',
            'technique' => 'nullable|string',
            'normal' => 'nullable|string',
            'pathological' => 'nullable|string',
            'pitfalls' => 'nullable|string',
            'has_note' => 'boolean',
            'is_visible' => 'boolean'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $item->update([
            'text' => $request->text,
            'type' => $request->type,
            'interest' => $request->interest,
            'technique' => $request->technique,
            'normal' => $request->normal,
            'pathological' => $request->pathological,
            'pitfalls' => $request->pitfalls,
            'has_note' => $request->has_note ?? $item->has_note,
            'is_visible' => $request->is_visible ?? $item->is_visible
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Item mis à jour avec succès',
            'item' => $item
        ]);
    }

    public function destroyItem($itemId)
    {
        $item = StepItem::find($itemId);

        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Item non trouvé'
            ], 404);
        }

        $item->delete();

        return response()->json([
            'success' => true,
            'message' => 'Item supprimé avec succès'
        ]);
    }
}
