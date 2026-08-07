<?php

namespace Tests\Feature;

use App\Models\Player;
use Illuminate\Http\Request;
use Tests\TestCase;

class PlayerPhotoTest extends TestCase
{
    public function test_photo_url_uses_current_request_host(): void
    {
        config(['app.url' => 'http://tennis-api.test']);

        $request = Request::create('http://127.0.0.1:8000/api/players', 'GET');
        $this->app->instance('request', $request);

        $player = new Player(['photo_path' => 'players/test.jpg']);

        $this->assertSame('http://127.0.0.1:8000/storage/players/test.jpg', $player->photo_url);
    }
}
