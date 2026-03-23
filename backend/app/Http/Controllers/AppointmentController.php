<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\MedicalRecord;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AppointmentController extends Controller
{
    public function index(Request $request)
    {
        $query = Appointment::with('pet.owner');

        if ($this->isCustomer($request)) {
            $query->whereHas('pet', fn ($petQuery) => $petQuery->where('owner_id', $this->currentUser($request)->id));
        }

        return $query
            ->orderBy('appointment_date')
            ->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'pet_id' => 'required|exists:pets,id',
            'appointment_date' => 'required|date',
            'service_type' => 'required|string|max:255',
            'notes' => 'nullable|string',
            'status' => ['nullable', Rule::in(['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'])],
            'fee' => 'nullable|numeric|min:0',
        ]);

        if ($this->isCustomer($request)) {
            $ownsPet = \App\Models\Pet::where('id', $validated['pet_id'])
                ->where('owner_id', $this->currentUser($request)->id)
                ->exists();

            abort_unless($ownsPet, 403, 'Forbidden.');
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist', 'veterinary'), 403, 'Forbidden.');
        }

        $existing = Appointment::where('appointment_date', $validated['appointment_date'])->exists();
        if ($existing) {
            return response()->json([
                'message' => 'This time slot is already booked.',
                'errors' => [
                    'appointment_date' => ['This time slot is already booked.'],
                ],
            ], 422);
        }

        $appointment = Appointment::create([
            ...$validated,
            'status' => $validated['status'] ?? 'Pending',
            'fee' => $validated['fee'] ?? 500,
        ]);

        $appointment->load('pet.owner');
        return response()->json($appointment, 201);
    }

    public function show(Request $request, $id)
    {
        $appointment = Appointment::with('pet.owner')->findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($appointment->pet?->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        return $appointment;
    }

    public function update(Request $request, $id)
    {
        $appointment = Appointment::findOrFail($id);
        $isCustomer = $this->isCustomer($request);

        if ($isCustomer) {
            abort_unless($appointment->pet?->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        $validated = $request->validate([
            'pet_id' => 'sometimes|required|exists:pets,id',
            'appointment_date' => 'sometimes|required|date',
            'service_type' => 'sometimes|required|string|max:255',
            'notes' => 'nullable|string',
            'status' => ['nullable', Rule::in(['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'])],
            'time_in' => 'nullable|date_format:H:i',
            'time_out' => 'nullable|date_format:H:i',
            'diagnosis' => 'nullable|string',
            'treatment' => 'nullable|string',
            'fee' => 'nullable|numeric|min:0',
            'records' => 'nullable|array',
            'records.*.item' => 'required_with:records|string',
            'records.*.price' => 'required_with:records|numeric|min:0',
        ]);

        if ($isCustomer) {
            $allowedCustomerFields = ['appointment_date', 'service_type', 'notes', 'status'];
            foreach (array_keys($validated) as $field) {
                abort_unless(in_array($field, $allowedCustomerFields, true), 403, 'Forbidden.');
            }

            if (($validated['status'] ?? null) && $validated['status'] !== 'Cancelled') {
                abort(403, 'Customers can only cancel their own appointments.');
            }

            if (isset($validated['pet_id'])) {
                unset($validated['pet_id']);
            }
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist', 'veterinary'), 403, 'Forbidden.');
        }

        if (isset($validated['appointment_date'])) {
            $existing = Appointment::where('appointment_date', $validated['appointment_date'])
                ->where('id', '!=', $appointment->id)
                ->exists();
            if ($existing) {
                return response()->json([
                    'message' => 'This time slot is already booked.',
                    'errors' => [
                        'appointment_date' => ['This time slot is already booked.'],
                    ],
                ], 422);
            }
        }

        $previousStatus = $appointment->status;
        $appointment->update($validated);

        if (($validated['status'] ?? null) === 'Completed' && $previousStatus !== 'Completed') {
            MedicalRecord::create([
                'pet_id' => $appointment->pet_id,
                'record_date' => $appointment->appointment_date->toDateString(),
                'diagnosis' => $appointment->diagnosis,
                'treatment' => $appointment->treatment,
                'notes' => !empty($appointment->records) ? json_encode($appointment->records) : $appointment->notes,
            ]);
        }

        $appointment->load('pet.owner');
        return response()->json($appointment, 200);
    }

    public function destroy(Request $request, $id)
    {
        $appointment = Appointment::with('pet')->findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($appointment->pet?->owner_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist', 'veterinary'), 403, 'Forbidden.');
        }

        $appointment->delete();
        return response()->json(null, 204);
    }
}
