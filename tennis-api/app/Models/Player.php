<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Player extends Model
{
    protected $fillable = ['name', 'photo_path', 'email'];

    public function matchesAsPlayerOne()
    {
        return $this->hasMany(MatchGame::class, 'player_one_id');
    }

    public function matchesAsPlayerTwo()
    {
        return $this->hasMany(MatchGame::class, 'player_two_id');
    }

    protected $appends = ['photo_url'];

    public function getPhotoUrlAttribute()
    {
        if (! $this->photo_path) {
            return null;
        }

        $path = ltrim($this->photo_path, '/');

        return url('/storage/'.$path);
    }
}
