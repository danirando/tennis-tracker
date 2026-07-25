import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MatchList from "../components/MatchList";
import NewMatchForm from "../components/NewMatchForm";
import Modal from "../components/Modal";

function MatchHistory() {
  const [matches, setMatches] = useState([]);
  const [players, setPlayers] = useState([]);
  const [editingMatch, setEditingMatch] = useState(null);
  const [deletingMatchId, setDeletingMatchId] = useState(null);
  const [filterPlayerId, setFilterPlayerId] = useState("");
  const [courts, setCourts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/courts")
      .then((res) => res.json())
      .then(setCourts);
  }, []);

  const visibleMatches = matches
    .filter((m) =>
      filterPlayerId
        ? m.player_one_id === Number(filterPlayerId) ||
          m.player_two_id === Number(filterPlayerId)
        : true,
    )
    .sort((a, b) => new Date(b.match_date) - new Date(a.match_date));

  function confirmDelete() {
    fetch(`http://127.0.0.1:8000/api/match-games/${deletingMatchId}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    }).then(() => {
      setMatches((prev) => prev.filter((m) => m.id !== deletingMatchId));
      setDeletingMatchId(null);
    });
  }

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/match-games")
      .then((res) => res.json())
      .then(setMatches);
    fetch("http://127.0.0.1:8000/api/players")
      .then((res) => res.json())
      .then(setPlayers);
  }, []);

  function handleMatchUpdated(updated) {
    setMatches((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setEditingMatch(null);
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <Link to="/" className="text-blue-600 text-sm">
        ← Home
      </Link>
      <select
        value={filterPlayerId}
        onChange={(e) => setFilterPlayerId(e.target.value)}
        className="border rounded p-1">
        <option value="">Tutti i giocatori</option>
        {players.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
      <MatchList
        matches={visibleMatches}
        onEdit={setEditingMatch}
        onDelete={setDeletingMatchId}
      />

      <Modal
        isOpen={Boolean(editingMatch)}
        onClose={() => setEditingMatch(null)}>
        <NewMatchForm
          players={players}
          courts={courts}
          editingMatch={editingMatch}
          onMatchUpdated={handleMatchUpdated}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deletingMatchId)}
        onClose={() => setDeletingMatchId(null)}>
        <p className="mb-4">Eliminare questa partita?</p>
        <div className="flex gap-3">
          <button
            onClick={confirmDelete}
            className="bg-red-600 text-white px-4 py-2 rounded">
            Elimina
          </button>
          <button
            onClick={() => setDeletingMatchId(null)}
            className="bg-gray-200 px-4 py-2 rounded">
            Annulla
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default MatchHistory;
