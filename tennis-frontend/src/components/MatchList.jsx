import { Pencil, Trash2 } from "lucide-react";

function MatchList({ matches, onEdit, onDelete }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Partite</h2>
      <ul className="space-y-3">
        {matches.map((match) => (
          <li key={match.id} className="bg-white rounded-xl shadow-sm p-4">
            <div className="font-medium">
              {match.player_one.name} vs {match.player_two.name}
            </div>
            <div className="text-sm text-gray-500">{match.match_date}</div>
            {match.score && (
              <div className="text-sm">Punteggio: {match.score}</div>
            )}
            {match.winner && (
              <div
                className="text-sm font-medium"
                style={{ color: "var(--color-primary)" }}>
                Vincitore: {match.winner.name}
              </div>
            )}
            {match.court && (
              <div className="text-sm text-gray-500">
                Campo: {match.court.name}
              </div>
            )}
            {match.tactical_notes && (
              <div className="text-sm text-gray-500 italic mt-1">
                {match.tactical_notes}
              </div>
            )}
            <div className="flex gap-4 mt-3">
              <button
                onClick={() => onEdit(match)}
                className="text-sm flex items-center gap-1 text-gray-600">
                <Pencil size={14} /> Modifica
              </button>
              <button
                onClick={() => onDelete(match.id)}
                className="text-sm flex items-center gap-1 text-red-600">
                <Trash2 size={14} /> Elimina
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MatchList;
