<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MatchGame extends Model
{
    protected $fillable = [
     'player_one_id',
     'player_two_id',
     'match_date',
     'match_time',
     'score',
     'winner_id',
     'tactical_notes',
     'court_id',
     'status',
];
    public function playerOne()
    {
        return $this->belongsTo(Player::class, 'player_one_id');
    }

    public function playerTwo()
    {
        return $this->belongsTo(Player::class, 'player_two_id');
    }

    public function winner()
    {
        return $this->belongsTo(Player::class, 'winner_id');
    }

    public function court()
    {
        return $this->belongsTo(Court::class);
    }
}
