function MatchList({ matches }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Partite</h2>
      <ul className="space-y-3">
        {matches.map((match) => (
          <li key={match.id} className="border rounded p-3">
            <div className="font-medium">
              {match.player_one.name} vs {match.player_two.name}
            </div>
            <div className="text-sm text-gray-600">{match.match_date}</div>
            {match.score && (
              <div className="text-sm">Punteggio: {match.score}</div>
            )}
            {match.winner && (
              <div className="text-sm text-green-700">
                Vincitore: {match.winner.name}
              </div>
            )}
            {match.tactical_notes && (
              <div className="text-sm text-gray-500 italic mt-1">
                {match.tactical_notes}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MatchList