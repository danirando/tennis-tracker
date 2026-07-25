function MatchList({ matches, onEdit, onDelete }) {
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
            {match.court && (
              <div className="text-sm text-gray-600">
                Campo: {match.court.name}
              </div>
            )}
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => onEdit(match)}
                className="text-blue-600 text-sm">
                Modifica
              </button>
              <button
                onClick={() => onDelete(match.id)}
                className="text-red-600 text-sm">
                Elimina
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MatchList;
