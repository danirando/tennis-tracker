<?php

namespace App\Mail;

use App\Models\MatchGame;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class MatchScheduledMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public MatchGame $match;

    public function __construct(MatchGame $match)
    {
        $this->match = $match;
    }

    public function build()
    {
        $icsContent = $this->generateIcs();

        return $this->subject('Partita di tennis programmata')
    ->view('emails.match-scheduled')
    ->with([
        'match' => $this->match,
        'formattedDate' => \Carbon\Carbon::parse($this->match->match_date)->format('d-m-Y'),
    ])
    ->attachData($icsContent, 'partita.ics', [
        'mime' => 'text/calendar',
    ]);
    }

    private function generateIcs(): string
    {
        $match = $this->match;
        $start = \Carbon\Carbon::parse($match->match_date . ' ' . ($match->match_time ?? '00:00'));
        $end = $start->copy()->addHours(1);
        $location = $match->court->name ?? '';
        $summary = "Partita: {$match->playerOne->name} vs {$match->playerTwo->name}";

        return "BEGIN:VCALENDAR\r\n"
            . "VERSION:2.0\r\n"
            . "BEGIN:VEVENT\r\n"
            . "UID:" . uniqid() . "@tennis-tracker\r\n"
            . "DTSTAMP:" . now()->format('Ymd\THis\Z') . "\r\n"
            . "DTSTART:" . $start->format('Ymd\THis') . "\r\n"
            . "DTEND:" . $end->format('Ymd\THis') . "\r\n"
            . "SUMMARY:" . $summary . "\r\n"
            . "LOCATION:" . $location . "\r\n"
            . "END:VEVENT\r\n"
            . "END:VCALENDAR\r\n";
    }
}
