<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class () extends Migration {
    public function up(): void
    {
        Schema::table('match_games', function (Blueprint $table) {
            $table->string('status')->default('played'); // 'scheduled' o 'played'
            $table->time('match_time')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('match_games', function (Blueprint $table) {
            $table->dropColumn(['status', 'match_time']);
        });
    }
};
