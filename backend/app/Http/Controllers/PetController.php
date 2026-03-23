<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use Illuminate\Http\Request;

class PetController extends Controller
{
    public function index(Request $request)
    {
        $query = Pet::query()->with('owner');

        if ($this->isCustomer($request)) {
            $query->where('owner_id', $this->currentUser($request)->id);
        }

        return $query->orderBy('name')->get();
    }

    public function store(Request $request)
    {
        abort_unless($this->hasRole($request, 'administrator', 'receptionist', 'customer'), 403, 'Forbidden.');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'species' => ['required', 'string', 'max:255'],
            'breed' => ['nullable', 'string', 'max:255'],
            'age' => ['nullable', 'integer', 'min:0'],
            'age_unit' => ['nullable', 'string', 'in:newborn,weeks,months,years'],
            'sex' => ['nullable', 'string', 'in:male,female,unknown'],
            'color' => ['nullable', 'string', 'max:255'],
            'birthdate' => ['nullable', 'date'],
            'notes' => ['nullable', 'string'],
            'weight' => ['nullable', 'string', 'max:255'],
            'owner_id' => ['required', 'exists:users,id'],
        ]);

        if ($this->isCustomer($request)) {
            $validated['owner_id'] = $this->currentUser($request)->id;
        }

        $pet = Pet::create($validated);
        return response()->json($pet->load('owner'), 201);
    }

    public function show(Request $request, $id)
    {
        $pet = Pet::with('owner')->findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($pet->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        return $pet;
    }

    public function update(Request $request, $id)
    {
        $pet = Pet::findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($pet->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist', 'veterinary'), 403, 'Forbidden.');
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'species' => ['sometimes', 'required', 'string', 'max:255'],
            'breed' => ['nullable', 'string', 'max:255'],
            'age' => ['nullable', 'integer', 'min:0'],
            'age_unit' => ['nullable', 'string', 'in:newborn,weeks,months,years'],
            'sex' => ['nullable', 'string', 'in:male,female,unknown'],
            'color' => ['nullable', 'string', 'max:255'],
            'birthdate' => ['nullable', 'date'],
            'notes' => ['nullable', 'string'],
            'weight' => ['nullable', 'string', 'max:255'],
            'owner_id' => ['sometimes', 'required', 'exists:users,id'],
        ]);

        if ($this->isCustomer($request)) {
            unset($validated['owner_id']);
        }

        $pet->update($validated);
        return response()->json($pet->load('owner'), 200);
    }

    public function destroy(Request $request, $id)
    {
        $pet = Pet::findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($pet->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist'), 403, 'Forbidden.');
        }

        $pet->delete();
        return response()->json(null, 204);
    }
}
