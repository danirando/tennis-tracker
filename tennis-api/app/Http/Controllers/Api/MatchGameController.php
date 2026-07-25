<?php

namespace App\Http\Controllers\Api;

use App\Models\MatchGame;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class MatchGameController extends Controller
{
    public function index()
    {
        return MatchGame::with(['playerOne', 'playerTwo', 'winner'])->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'player_one_id' => 'required|exists:players,id',
            'player_two_id' => 'required|exists:players,id|different:player_one_id',
            'match_date' => 'required|date',
            'score' => 'nullable|string|max:255',
            'winner_id' => 'nullable|exists:players,id',
            'tactical_notes' => 'nullable|string',
        ]);

        $match = MatchGame::create($validated);

        return $match->load(['playerOne', 'playerTwo', 'winner']);
    }

    public function show(string $id)
    {
        return MatchGame::with(['playerOne', 'playerTwo', 'winner'])->findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $match = MatchGame::findOrFail($id);

        $validated = $request->validate([
            'player_one_id' => 'required|exists:players,id',
            'player_two_id' => 'required|exists:players,id|different:player_one_id',
            'match_date' => 'required|date',
            'score' => 'nullable|string|max:255',
            'winner_id' => 'nullable|exists:players,id',
            'tactical_notes' => 'nullable|string',
        ]);

        $match->update($validated);

        return $match->load(['playerOne', 'playerTwo', 'winner']);
    }

    public function destroy(string $id)
    {
        $match = MatchGame::findOrFail($id);
        $match->delete();

        return response()->json(null, 204);
    }
}
