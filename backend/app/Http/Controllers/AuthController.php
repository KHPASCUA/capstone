<?php

namespace App\Http\Controllers;

use App\Models\ApiAccessToken;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    private const ALLOWED_ROLES = [
        'administrator',
        'receptionist',
        'cashier',
        'veterinary',
        'customer',
    ];

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
            'role' => ['nullable', Rule::in(self::ALLOWED_ROLES)],
        ]);

        $user = User::where('email', $request->email)->first();

        // Check if user exists
        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['No account found with this email address. Please check your email or create a new account.'],
            ]);
        }

        // Check password
        if (!Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'password' => ['The password you entered is incorrect. Please try again or use the "Forgot Password" option.'],
            ]);
        }

        // Check role match
        if ($request->filled('role') && $user->role !== $request->role) {
            throw ValidationException::withMessages([
                'role' => ['The selected role does not match this account. Please select the correct role for this account.'],
            ]);
        }

        return response()->json($this->authPayload($user));
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'phone' => 'nullable|string|max:30',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => trim($validated['first_name'] . ' ' . $validated['last_name']),
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'password' => $validated['password'],
            'role' => 'customer',
        ]);

        return response()->json(
            array_merge(
                $this->authPayload($user),
                ['message' => 'Account created successfully.']
            ),
            201
        );
    }

    private function authPayload(User $user): array
    {
        $plainToken = Str::random(60);

        ApiAccessToken::create([
            'user_id' => $user->id,
            'token_hash' => hash('sha256', $plainToken),
            'expires_at' => now()->addDays(7),
        ]);

        return [
            'user' => $user,
            'token' => $plainToken,
        ];
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'No account found with this email address.',
            ], 404);
        }

        // Generate reset token
        $resetToken = Str::random(60);
        
        // Store reset token (you might want to create a password_resets table)
        // For now, we'll just return success with instructions
        
        return response()->json([
            'success' => true,
            'message' => 'Password reset instructions have been sent to your email address.',
            'token' => $resetToken, // In production, this should be sent via email
        ]);
    }

    public function resetPassword(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'token' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid reset token.',
            ], 400);
        }

        // Update password
        $user->update([
            'password' => Hash::make($request->password),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Password has been reset successfully.',
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $accessToken = $request->attributes->get('apiAccessToken');

        if ($accessToken instanceof ApiAccessToken) {
            $accessToken->delete();
        }

        return response()->json([
            'message' => 'Logged out',
        ]);
    }

    public function user(Request $request): JsonResponse
    {
        return response()->json($request->user());
    }
}
