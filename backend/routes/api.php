<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ✅ Import your controllers
use App\Http\Controllers\PetController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\MedicalRecordController;
use App\Http\Controllers\BillingController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\InventoryBatchController;
use App\Http\Controllers\TelegramController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserManagementController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| These routes are loaded by the RouteServiceProvider within a group
| which is assigned the "api" middleware group.
|--------------------------------------------------------------------------
*/

// Auth routes
Route::post('login', [AuthController::class, 'login']);
Route::post('register', [AuthController::class, 'register']);
Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('reset-password', [AuthController::class, 'resetPassword']);

Route::middleware('auth.api')->group(function () {
    Route::get('user', [AuthController::class, 'user']);
    Route::post('logout', [AuthController::class, 'logout']);

    Route::put('users/{user}', [UserManagementController::class, 'update']);

    Route::middleware('role:administrator')->group(function () {
        Route::get('users', [UserManagementController::class, 'index']);
        Route::post('users', [UserManagementController::class, 'store']);
        Route::delete('users/{user}', [UserManagementController::class, 'destroy']);
    });

    Route::apiResource('pets', PetController::class);
    Route::apiResource('appointments', AppointmentController::class);
    Route::apiResource('reservations', ReservationController::class);
    Route::apiResource('billings', BillingController::class);

    Route::get('medical-records', [MedicalRecordController::class, 'index']);
    Route::get('medical-records/{medical_record}', [MedicalRecordController::class, 'show']);
    Route::middleware('role:administrator,veterinary')->group(function () {
        Route::post('medical-records', [MedicalRecordController::class, 'store']);
        Route::put('medical-records/{medical_record}', [MedicalRecordController::class, 'update']);
        Route::delete('medical-records/{medical_record}', [MedicalRecordController::class, 'destroy']);
    });

    Route::get('products', [ProductController::class, 'index']);
    Route::get('products/{product}', [ProductController::class, 'show']);
    Route::get('products/{product}/batches', [InventoryBatchController::class, 'index']);

    Route::middleware('role:administrator')->group(function () {
        Route::post('products', [ProductController::class, 'store']);
        Route::put('products/{product}', [ProductController::class, 'update']);
        Route::delete('products/{product}', [ProductController::class, 'destroy']);
        Route::post('products/{product}/batches', [InventoryBatchController::class, 'store']);
        Route::put('products/{product}/batches/{inventoryBatch}', [InventoryBatchController::class, 'update']);
        Route::delete('products/{product}/batches/{inventoryBatch}', [InventoryBatchController::class, 'destroy']);
    });
});

// Telegram Webhook
Route::post('telegram/webhook', [TelegramController::class, 'webhook']);
