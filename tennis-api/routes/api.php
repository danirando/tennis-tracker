<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PlayerController;
use App\Http\Controllers\Api\MatchGameController;
use App\Http\Controllers\Api\CourtController;

Route::apiResource('courts', CourtController::class);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('players', PlayerController::class);
Route::apiResource('match-games', MatchGameController::class);
