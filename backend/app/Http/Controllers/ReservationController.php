<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ReservationController extends Controller
{
    public function index(Request $request)
    {
        $query = Reservation::with(['user', 'pet.owner']);

        if ($this->isCustomer($request)) {
            $query->where('user_id', $this->currentUser($request)->id);
        }

        return $query
            ->latest('check_in_date')
            ->latest('created_at')
            ->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'pet_id' => ['required', 'exists:pets,id'],
            'check_in_date' => ['required', 'date'],
            'check_out_date' => ['required', 'date', 'after_or_equal:check_in_date'],
            'room_type' => ['required', 'string', 'max:255'],
            'special_requests' => ['nullable', 'string'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'status' => ['nullable', Rule::in(['pending', 'confirmed', 'completed', 'cancelled'])],
        ]);

        if ($this->isCustomer($request)) {
            $validated['user_id'] = $this->currentUser($request)->id;
            unset($validated['status']);
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist'), 403, 'Forbidden.');
        }

        $this->ensurePetBelongsToCustomer((int) $validated['pet_id'], (int) $validated['user_id']);
        $this->ensureNoDateConflict((int) $validated['pet_id'], $validated['check_in_date'], $validated['check_out_date']);

        $reservation = Reservation::create([
            ...$validated,
            'reservation_date' => $validated['check_in_date'],
            'status' => $validated['status'] ?? 'pending',
            'price' => $validated['price'] ?? 0,
        ]);

        return response()->json($reservation->load(['user', 'pet.owner']), 201);
    }

    public function show(Request $request, $id)
    {
        $reservation = Reservation::with(['user', 'pet.owner'])->findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($reservation->user_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        return $reservation;
    }

    public function update(Request $request, $id)
    {
        $reservation = Reservation::findOrFail($id);
        $isCustomer = $this->isCustomer($request);

        if ($isCustomer) {
            abort_unless($reservation->user_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        }

        $validated = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'pet_id' => ['sometimes', 'required', 'exists:pets,id'],
            'check_in_date' => ['sometimes', 'required', 'date'],
            'check_out_date' => ['sometimes', 'required', 'date', 'after_or_equal:check_in_date'],
            'room_type' => ['sometimes', 'required', 'string', 'max:255'],
            'special_requests' => ['nullable', 'string'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'status' => ['sometimes', 'required', Rule::in(['pending', 'confirmed', 'completed', 'cancelled'])],
        ]);

        if ($isCustomer) {
            $validated['user_id'] = $this->currentUser($request)->id;
            unset($validated['status']);
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist'), 403, 'Forbidden.');
        }

        $userId = (int) ($validated['user_id'] ?? $reservation->user_id);
        $petId = (int) ($validated['pet_id'] ?? $reservation->pet_id);
        $checkInDate = $validated['check_in_date'] ?? optional($reservation->check_in_date)->format('Y-m-d');
        $checkOutDate = $validated['check_out_date'] ?? optional($reservation->check_out_date)->format('Y-m-d');

        $this->ensurePetBelongsToCustomer($petId, $userId);

        if ($checkInDate && $checkOutDate) {
            $this->ensureNoDateConflict($petId, $checkInDate, $checkOutDate, $reservation->id);
        }

        $reservation->update([
            ...$validated,
            'reservation_date' => $checkInDate ?? $reservation->reservation_date,
        ]);

        return response()->json($reservation->load(['user', 'pet.owner']), 200);
    }

    public function destroy(Request $request, $id)
    {
        $reservation = Reservation::findOrFail($id);

        if ($this->isCustomer($request)) {
            abort_unless($reservation->user_id === $this->currentUser($request)->id, 403, 'Forbidden.');
        } else {
            abort_unless($this->hasRole($request, 'administrator', 'receptionist'), 403, 'Forbidden.');
        }

        $reservation->delete();
        return response()->json(null, 204);
    }

    private function ensurePetBelongsToCustomer(int $petId, int $userId): void
    {
        $matchesOwner = Pet::where('id', $petId)
            ->where('owner_id', $userId)
            ->exists();

        abort_unless($matchesOwner, 422, 'The selected pet does not belong to this customer.');
    }

    private function ensureNoDateConflict(int $petId, string $checkInDate, string $checkOutDate, ?int $ignoreReservationId = null): void
    {
        $query = Reservation::where('pet_id', $petId)
            ->whereNotIn('status', ['cancelled'])
            ->whereDate('check_in_date', '<=', $checkOutDate)
            ->whereDate('check_out_date', '>=', $checkInDate);

        if ($ignoreReservationId) {
            $query->where('id', '!=', $ignoreReservationId);
        }

        abort_if($query->exists(), 422, 'This pet already has an overlapping hotel reservation.');
    }
}
