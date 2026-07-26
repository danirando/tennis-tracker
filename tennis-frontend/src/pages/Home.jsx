import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trophy, History, Settings } from "lucide-react";
import Modal from "../components/Modal";
import NewPlayerForm from "../components/NewPlayerForm";
import NewMatchForm from "../components/NewMatchForm";
import { Pencil, Trash2 } from "lucide-react";

function Home() {
  const [players, setPlayers] = useState([]);
  const [isAddPlayerOpen, setIsAddPlayerOpen] = useState(false);
  const [isNewMatchOpen, setIsNewMatchOpen] = useState(false);
  const [matches, setMatches] = useState([]);
  const [courts, setCourts] = useState([]);
  const [editingScheduledMatch, setEditingScheduledMatch] = useState(null);
  const [deletingScheduledMatchId, setDeletingScheduledMatchId] =
    useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/courts")
      .then((res) => res.json())
      .then(setCourts);
  }, []);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/match-games")
      .then((res) => res.json())
      .then(setMatches);
  }, []);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/players")
      .then((res) => res.json())
      .then(setPlayers);
  }, []);

  function getStandings() {
    return players
      .map((p) => {
        const playerMatches = matches.filter(
          (m) => m.player_one_id === p.id || m.player_two_id === p.id,
        );
        const wins = playerMatches.filter((m) => m.winner_id === p.id).length;
        const losses = playerMatches.filter(
          (m) => m.winner_id && m.winner_id !== p.id,
        ).length;
        const draws = playerMatches.filter((m) => !m.winner_id).length;
        return { ...p, wins, losses, draws };
      })
      .sort((a, b) => b.wins - a.wins);
  }

  function handleMatchCreated(newMatch) {
    setMatches((prev) => [newMatch, ...prev]);
    setIsNewMatchOpen(false);
  }

  function handlePlayerCreated(newPlayer) {
    setPlayers((prev) => [...prev, newPlayer]);
    setIsAddPlayerOpen(false);
  }

  function handleScheduledMatchUpdated(updated) {
    setMatches((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setEditingScheduledMatch(null);
  }

  function confirmDeleteScheduled() {
    fetch(`http://127.0.0.1:8000/api/match-games/${deletingScheduledMatchId}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    }).then(() => {
      setMatches((prev) =>
        prev.filter((m) => m.id !== deletingScheduledMatchId),
      );
      setDeletingScheduledMatchId(null);
    });
  }

  const standings = getStandings();

  return (
    <div className="max-w-2xl mx-auto px-6 py-4 space-y-6">
      <h1
        className="text-2xl font-bold"
        style={{ color: "var(--color-primary-dark)" }}>
        🎾 Tennis Tracker
      </h1>

      <div className="flex gap-4 items-center overflow-x-auto pb-2">
        {players.map((player) => (
          <Link
            key={player.id}
            to={`/players/${player.id}`}
            className="flex flex-col items-center text-sm flex-shrink-0">
            {player.photo_url ? (
              <img
                src={player.photo_url}
                alt={player.name}
                className="w-16 h-16 rounded-full object-cover shadow-sm flex-shrink-0"
                style={{ border: "2px solid var(--color-primary)" }}
              />
            ) : (
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold shadow-sm flex-shrink-0"
                style={{ backgroundColor: "var(--color-primary)" }}>
                {player.name.charAt(0)}
              </div>
            )}
            <span className="mt-1">{player.name}</span>
          </Link>
        ))}

        <button
          onClick={() => setIsAddPlayerOpen(true)}
          className="flex flex-col items-center text-sm flex-shrink-0">
          <div className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center text-gray-400">
            <Plus size={24} />
          </div>
          <span className="mt-1 invisible">+</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Trophy size={20} style={{ color: "var(--color-accent)" }} />
          Classifica
        </h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="py-1">Giocatore</th>
              <th className="py-1 text-center">V</th>
              <th className="py-1 text-center">P</th>
              <th className="py-1 text-center">N</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((p, index) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="py-2 flex items-center gap-2">
                  {index === 0 && "🏆"}
                  {p.name}
                </td>
                <td className="py-2 text-center">{p.wins}</td>
                <td className="py-2 text-center">{p.losses}</td>
                <td className="py-2 text-center">{p.draws}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {matches.filter((m) => m.status === "scheduled").length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h2 className="text-lg font-semibold mb-3">Partite in programma</h2>
          <ul className="space-y-2">
            {matches
              .filter((m) => m.status === "scheduled")
              .map((m) => (
                <li
                  key={m.id}
                  className="text-sm border-b last:border-0 pb-2 flex items-center justify-between">
                  <div>
                    {m.player_one.name} vs {m.player_two.name} — {m.match_date}{" "}
                    {m.match_time}
                    {m.court && ` — ${m.court.name}`}
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setEditingScheduledMatch(m)}
                      className="text-gray-500">
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setDeletingScheduledMatchId(m.id)}
                      className="text-red-600">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <button
          onClick={() => setIsNewMatchOpen(true)}
          className="text-white px-4 py-2 rounded-xl shadow-sm font-medium"
          style={{ backgroundColor: "var(--color-primary)" }}>
          Nuova partita
        </button>
        <Link
          to="/matches"
          className="px-4 py-2 rounded-xl border flex items-center gap-2 text-sm font-medium"
          style={{
            borderColor: "var(--color-primary)",
            color: "var(--color-primary-dark)",
          }}>
          <History size={16} />
          Storico partite
        </Link>
        <Link
          to="/courts"
          className="text-sm text-gray-500 flex items-center gap-1 ml-auto">
          <Settings size={14} />
          Campi
        </Link>
      </div>

      <Modal isOpen={isAddPlayerOpen} onClose={() => setIsAddPlayerOpen(false)}>
        <NewPlayerForm onPlayerCreated={handlePlayerCreated} />
      </Modal>

      <Modal isOpen={isNewMatchOpen} onClose={() => setIsNewMatchOpen(false)}>
        <NewMatchForm
          players={players}
          courts={courts}
          onMatchCreated={handleMatchCreated}
        />
      </Modal>

      <Modal
        isOpen={Boolean(editingScheduledMatch)}
        onClose={() => setEditingScheduledMatch(null)}>
        <NewMatchForm
          players={players}
          courts={courts}
          editingMatch={editingScheduledMatch}
          onMatchUpdated={handleScheduledMatchUpdated}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deletingScheduledMatchId)}
        onClose={() => setDeletingScheduledMatchId(null)}>
        <p className="mb-4">Eliminare questa partita programmata?</p>
        <div className="flex gap-3">
          <button
            onClick={confirmDeleteScheduled}
            className="bg-red-600 text-white px-4 py-2 rounded-xl font-medium">
            Elimina
          </button>
          <button
            onClick={() => setDeletingScheduledMatchId(null)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium">
            Annulla
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Home;
