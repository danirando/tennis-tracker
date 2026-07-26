<?php

namespace App\Http\Controllers\Api;

use App\Models\MatchGame;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Mail\MatchScheduledMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class MatchGameController extends Controller
{
    public function index()
    {
        return MatchGame::with(['playerOne', 'playerTwo', 'winner', 'court'])->get();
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
            'court_id' => 'nullable|exists:courts,id',
            'status' => 'nullable|string|in:scheduled,played',
            'match_time' => 'nullable',
        ]);

        $match = MatchGame::create($validated);

        if ($match->status === 'scheduled') {
            $match->load(['playerOne', 'playerTwo', 'court']);
            try {
                if ($match->playerOne->email) {
                    Mail::to($match->playerOne->email)->send(new MatchScheduledMail($match));
                }
                if ($match->playerTwo->email) {
                    Mail::to($match->playerTwo->email)->send(new MatchScheduledMail($match));
                }
            } catch (\Exception $e) {
                Log::error('Errore invio email partita: ' . $e->getMessage());
            }
        }

        return $match->load(['playerOne', 'playerTwo', 'winner', 'court']);
    }

    public function show(string $id)
    {
        return MatchGame::with(['playerOne', 'playerTwo', 'winner', 'court'])->findOrFail($id);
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
            'court_id' => 'nullable|exists:courts,id',
            'status' => 'nullable|string|in:scheduled,played',
            'match_time' => 'nullable',
        ]);

        $match->update($validated);

        return $match->load(['playerOne', 'playerTwo', 'winner', 'court']);
    }

    public function destroy(string $id)
    {
        $match = MatchGame::findOrFail($id);
        $match->delete();

        return response()->json(null, 204);
    }
}
