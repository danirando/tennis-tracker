<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class () extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('match_games', function (Blueprint $table) {
            $table->id();
            $table->foreignId('player_one_id')->constrained('players');
            $table->foreignId('player_two_id')->constrained('players');
            $table->date('match_date');
            $table->string('score')->nullable();
            $table->foreignId('winner_id')->nullable()->constrained('players');
            $table->text('tactical_notes')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('match_games');
    }
};
