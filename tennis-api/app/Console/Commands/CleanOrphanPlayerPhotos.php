<?php

namespace App\Console\Commands;

use App\Models\Player;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;

#[Signature('app:clean-orphan-player-photos')]
#[Description('Remove player photo files that are no longer referenced by any player record')]
class CleanOrphanPlayerPhotos extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $usedPaths = Player::query()
            ->pluck('photo_path')
            ->filter()
            ->map(function ($path) {
                return ltrim($path, '/');
            })
            ->all();

        $disk = Storage::disk('public');
        $files = $disk->allFiles('players');

        $removed = 0;

        foreach ($files as $file) {
            if (in_array($file, $usedPaths, true)) {
                continue;
            }

            if ($disk->delete($file)) {
                $removed++;
            }
        }

        $this->info("Removed {$removed} orphan player photo file(s).");

        return self::SUCCESS;
    }
}
