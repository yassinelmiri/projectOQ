<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\LibraryResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LibraryResourceController extends Controller
{
    public function index(Request $request)
    {
        $query = LibraryResource::query();

        // Recherche
        if ($request->has('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
                $q->where('title', 'like', "%{$searchTerm}%")
                    ->orWhere('description', 'like', "%{$searchTerm}%")
                    ->orWhere('category', 'like', "%{$searchTerm}%");
            });
        }

        // Pagination
        $perPage = $request->per_page ?? 10;
        $resources = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($resources);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'lien' => 'required|url',
            'type' => 'required|in:video,document,lien',
            'category' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $resource = LibraryResource::create($request->all());

        return response()->json([
            'message' => 'Resource created successfully',
            'data' => $resource
        ], 201);
    }

    public function show($id)
    {
        $resource = LibraryResource::find($id);

        if (!$resource) {
            return response()->json([
                'message' => 'Resource not found'
            ], 404);
        }

        return response()->json($resource);
    }

    public function update(Request $request, $id)
    {
        $resource = LibraryResource::find($id);

        if (!$resource) {
            return response()->json([
                'message' => 'Resource not found'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'lien' => 'sometimes|required|url',
            'type' => 'sometimes|required|in:video,document,lien',
            'category' => 'sometimes|required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $resource->update($request->all());

        return response()->json([
            'message' => 'Resource updated successfully',
            'data' => $resource
        ]);
    }

    public function destroy($id)
    {
        $resource = LibraryResource::find($id);

        if (!$resource) {
            return response()->json([
                'message' => 'Resource not found'
            ], 404);
        }

        $resource->delete();

        return response()->json([
            'message' => 'Resource deleted successfully'
        ]);
    }
}
