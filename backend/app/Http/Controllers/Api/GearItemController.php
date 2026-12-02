<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GearItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;

class GearItemController extends Controller
{
    private const RELATIONS = ['category:id,name', 'owner:id,name,city'];

    // Catálogo: solo el equipo que no ha ocultado un moderador
    public function index(): JsonResponse
    {
        $items = GearItem::with(self::RELATIONS)
            ->where('is_hidden', false)
            ->latest()
            ->get();

        return response()->json($items);
    }

    public function show(GearItem $gearItem): JsonResponse
    {
        if ($gearItem->is_hidden) {
            abort(404);
        }

        return response()->json($gearItem->load(self::RELATIONS));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate($this->rules());

        $item = $request->user()->gearItems()->create($data);

        return response()->json($item->fresh(self::RELATIONS), 201);
    }

    public function update(Request $request, GearItem $gearItem): JsonResponse
    {
        Gate::authorize('update', $gearItem);

        $data = $request->validate($this->rules());
        $gearItem->update($data);

        return response()->json($gearItem->fresh(self::RELATIONS));
    }

    public function destroy(GearItem $gearItem): JsonResponse
    {
        Gate::authorize('delete', $gearItem);

        $gearItem->delete();

        return response()->json(['message' => 'Gear item deleted.']);
    }

    private function rules(): array
    {
        return [
            'category_id' => ['required', 'exists:categories,id'],
            'brand' => ['required', 'string', 'max:60'],
            'model' => ['required', 'string', 'max:100'],
            'condition' => ['required', Rule::in(['new', 'very_good', 'good', 'fair'])],
            'is_available' => ['sometimes', 'boolean'],
        ];
    }
}
