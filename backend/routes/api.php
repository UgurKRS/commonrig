<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\GearItemController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

// El catálogo se puede ver sin cuenta
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/gear-items', [GearItemController::class, 'index']);
Route::get('/gear-items/{gearItem}', [GearItemController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::post('/gear-items', [GearItemController::class, 'store']);
    Route::put('/gear-items/{gearItem}', [GearItemController::class, 'update']);
    Route::delete('/gear-items/{gearItem}', [GearItemController::class, 'destroy']);
});
