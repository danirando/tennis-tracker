<?php

namespace App\Http\Controllers\Api;

use App\Models\Player;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Artisan;

class PlayerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Player::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        if (! is_link(public_path('storage')) && ! file_exists(public_path('storage'))) {
            Artisan::call('storage:link');
        }

        $validated = $request->validate([
         'name' => 'required|string|max:255',
         'photo' => 'nullable|mimes:jpg,jpeg,png,gif,webp,avif|max:5120',
         'email' => 'nullable|email',
        ]);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('players', 'public');
        }

        return Player::create([
            'name' => $validated['name'],
            'photo_path' => $photoPath,
            'email' => $validated['email'] ?? null,
        ]);
    }
    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Player::findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $player = Player::findOrFail($id);

        if (! is_link(public_path('storage')) && ! file_exists(public_path('storage'))) {
            Artisan::call('storage:link');
        }

        $validated = $request->validate([
    'name' => 'required|string|max:255',
    'photo' => 'nullable|mimes:jpg,jpeg,png,gif,webp,avif|max:5120',
    'email' => 'nullable|email',
]);

        $photoPath = $player->photo_path;
        if ($request->hasFile('photo')) {
            if ($player->photo_path && Storage::disk('public')->exists($player->photo_path)) {
                Storage::disk('public')->delete($player->photo_path);
            }

            $photoPath = $request->file('photo')->store('players', 'public');
        }

        $player->update([
            'name' => $validated['name'],
            'photo_path' => $photoPath,
            'email' => $validated['email'] ?? $player->email,
        ]);

        return $player;
    }

    public function destroy(string $id)
    {
        $player = Player::findOrFail($id);

        $hasMatches = $player->matchesAsPlayerOne()->exists() || $player->matchesAsPlayerTwo()->exists();
        if ($hasMatches) {
            return response()->json(['message' => 'Impossibile eliminare: il giocatore ha partite registrate.'], 422);
        }

        if ($player->photo_path && Storage::disk('public')->exists($player->photo_path)) {
            Storage::disk('public')->delete($player->photo_path);
        }

        $player->delete();

        return response()->json(null, 204);
    }
}
