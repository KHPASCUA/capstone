<?php

namespace App\Http\Controllers;

use App\Models\MedicalRecord;
use Illuminate\Http\Request;

class MedicalRecordController extends Controller
{
    public function index(Request $request)
    {
        $query = MedicalRecord::with('pet.owner');

        if ($this->isCustomer($request)) {
            $query->whereHas('pet', fn ($petQuery) => $petQuery->where('owner_id', $this->currentUser($request)->id));
        }

        return $query
            ->orderByDesc('record_date')
            ->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'pet_id' => ['required', 'exists:pets,id'],
            'record_date' => ['required', 'date'],
            'diagnosis' => ['nullable', 'string'],
            'treatment' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ]);

        $record = MedicalRecord::create($validated);
        return response()->json($record, 201);
    }

    public function show(Request $request, $id)
    {
        $record = MedicalRecord::with('pet.owner')->findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($record->pet?->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        return $record;
    }

    public function update(Request $request, $id)
    {
        $record = MedicalRecord::findOrFail($id);
        $validated = $request->validate([
            'pet_id' => ['sometimes', 'required', 'exists:pets,id'],
            'record_date' => ['sometimes', 'required', 'date'],
            'diagnosis' => ['nullable', 'string'],
            'treatment' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ]);

        $record->update($validated);
        return response()->json($record, 200);
    }

    public function destroy($id)
    {
        if (request()->user()?->role === 'vet_assistant') {
            return response()->json(['message' => 'Forbidden.'], 403);
        }
        MedicalRecord::destroy($id);
        return response()->json(null, 204);
    }
}
