<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

abstract class Controller
{
    protected function currentUser(Request $request): User
    {
        return $request->user();
    }

    protected function hasRole(Request $request, string ...$roles): bool
    {
        return in_array($this->currentUser($request)->role, $roles, true);
    }

    protected function isCustomer(Request $request): bool
    {
        return $this->hasRole($request, 'customer');
    }

    protected function isStaff(Request $request): bool
    {
        return $this->hasRole($request, 'administrator', 'receptionist', 'veterinary', 'cashier');
    }

    protected function isAdmin(Request $request): bool
    {
        return $this->hasRole($request, 'administrator');
    }
}
