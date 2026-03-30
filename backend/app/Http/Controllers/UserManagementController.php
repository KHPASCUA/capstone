<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserManagementController extends Controller
{
    private const ALLOWED_ROLES = [
        'administrator',
        'receptionist',
        'cashier',
        'veterinary',
        'customer',
    ];

    public function index()
    {
        $actor = request()->user();
        $query = User::query()->orderBy('id');

        // Receptionists can only see customers
        if ($actor?->role === 'receptionist') {
            $query->where('role', 'customer');
        }

        return response()->json(
            $query->get()->map(fn (User $user) => $this->formatUser($user))
        );
    }

    public function store(Request $request)
    {
        $actor = $request->user();

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'phone' => 'nullable|string|max:30',
            'password' => 'required|string|min:8',
            'role' => ['required', Rule::in(self::ALLOWED_ROLES)],
        ]);

        // Receptionists can only create customers
        if ($actor?->role === 'receptionist') {
            $validated['role'] = 'customer';
        }

        $user = User::create($validated);

        return response()->json($this->formatUser($user), 201);
    }

    public function update(Request $request, User $user)
    {
        $actor = $request->user();
        $isAdmin = $actor?->role === 'administrator';
        $isSelf = $actor?->id === $user->id;

        abort_unless($isAdmin || $isSelf, 403, 'Forbidden.');

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'phone' => 'nullable|string|max:30',
            'role' => [$isAdmin ? 'required' : 'nullable', Rule::in(self::ALLOWED_ROLES)],
            'status' => ['nullable', Rule::in(['Active', 'Inactive'])],
        ]);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'role' => $isAdmin ? ($validated['role'] ?? $user->role) : $user->role,
        ]);

        return response()->json($this->formatUser($user, $validated['status'] ?? 'Active'));
    }

    public function destroy(User $user)
    {
        $user->delete();

        return response()->json(['message' => 'User deleted successfully.']);
    }

    private function formatUser(User $user, string $status = 'Active'): array
    {
        $nameParts = preg_split('/\s+/', trim($user->name)) ?: [];
        $initials = collect($nameParts)
            ->filter()
            ->map(fn (string $part) => strtoupper($part[0]))
            ->join('');

        $roleMap = [
            'administrator' => 'Administrator',
            'receptionist' => 'Receptionist',
            'cashier' => 'Cashier',
            'veterinary' => 'Veterinary',
            'customer' => 'Customer',
        ];

        return [
            'id' => $user->id,
            'initials' => $initials ?: 'U',
            'name' => $user->name,
            'email' => $user->email,
            'phone' => $user->phone,
            'role' => $roleMap[$user->role] ?? 'Customer',
            'status' => $status,
            'lastLogin' => $user->updated_at?->format('Y-m-d h:i A') ?? 'Never',
        ];
    }
}
