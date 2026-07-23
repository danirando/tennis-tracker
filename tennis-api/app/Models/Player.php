<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Player extends Model
{
    protected $fillable = ['name'];
    public function matchesAsPlayerOne()
    {
        return $this->hasMany(MatchGame::class, 'player_one_id');
    }

    public function matchesAsPlayerTwo()
    {
        return $this->hasMany(MatchGame::class, 'player_two_id');
    }
}
