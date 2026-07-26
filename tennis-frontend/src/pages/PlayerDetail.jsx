import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Modal from "../components/Modal";
import { ArrowLeft } from "lucide-react";

function PlayerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [matches, setMatches] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/match-games")
      .then((res) => res.json())
      .then(setMatches);
  }, []);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/players/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPlayer(data);
        setName(data.name);
        setEmail(data.email || "");
      });
  }, [id]);

  function getStats() {
    const playerMatches = matches.filter(
      (m) => m.player_one_id === Number(id) || m.player_two_id === Number(id),
    );
    const wins = playerMatches.filter((m) => m.winner_id === Number(id)).length;
    const losses = playerMatches.filter(
      (m) => m.winner_id && m.winner_id !== Number(id),
    ).length;
    const undecided = playerMatches.filter((m) => !m.winner_id).length;

    const headToHead = {};
    playerMatches.forEach((m) => {
      const opponent =
        m.player_one_id === Number(id) ? m.player_two : m.player_one;
      if (!opponent) return;
      if (!headToHead[opponent.id]) {
        headToHead[opponent.id] = {
          name: opponent.name,
          wins: 0,
          losses: 0,
          undecided: 0,
        };
      }
      if (m.winner_id === Number(id)) headToHead[opponent.id].wins++;
      else if (m.winner_id) headToHead[opponent.id].losses++;
      else headToHead[opponent.id].undecided++;
    });

    return { total: playerMatches.length, wins, losses, undecided, headToHead };
  }

  function handleUpdate(event) {
    event.preventDefault();
    setError(null);
    setIsSaving(true);

    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("name", name);
    formData.append("email", email);
    if (photo) formData.append("photo", photo);

    fetch(`http://127.0.0.1:8000/api/players/${id}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Errore aggiornamento");
        return res.json();
      })
      .then((updated) => {
        setPlayer(updated);
        setPhoto(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsSaving(false));
  }

  function confirmDelete() {
    fetch(`http://127.0.0.1:8000/api/players/${id}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (!res.ok)
          return res.json().then((data) => {
            throw new Error(data.message);
          });
        navigate("/");
      })
      .catch((err) => {
        setError(err.message);
        setIsDeleteOpen(false);
      });
  }

  if (!player)
    return <div className="max-w-2xl mx-auto p-6">Caricamento...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm font-medium mb-2"
        style={{ color: "var(--color-primary)" }}>
        <ArrowLeft size={16} />
        Home
      </Link>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      {player.photo_url ? (
        <img
          src={player.photo_url}
          alt={player.name}
          className="w-24 h-24 rounded-full object-cover shadow-sm"
          style={{ border: "3px solid var(--color-primary)" }}
        />
      ) : (
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl font-semibold shadow-sm"
          style={{ backgroundColor: "var(--color-primary)" }}>
          {player.name.charAt(0)}
        </div>
      )}

      <form
        onSubmit={handleUpdate}
        className="space-y-3 bg-white rounded-xl shadow-sm p-4">
        <div>
          <label className="block text-sm font-medium">Nome</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border border-gray-300 rounded-lg p-2 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Nuova foto</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
          />
        </div>
        <button
          type="submit"
          disabled={isSaving}
          className="text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
          style={{ backgroundColor: "var(--color-primary)" }}>
          {isSaving ? "Salvataggio..." : "Salva modifiche"}
        </button>
      </form>

      {matches.length > 0 &&
        (() => {
          const stats = getStats();
          return (
            <div className="bg-white rounded-xl shadow-sm p-4 space-y-2">
              <h3 className="font-semibold">Statistiche</h3>
              <div className="text-sm">
                Partite giocate: {stats.total} — Vinte: {stats.wins} — Perse:{" "}
                {stats.losses} — Non decise: {stats.undecided}
              </div>
              {Object.values(stats.headToHead).map((h) => (
                <div key={h.name} className="text-sm text-gray-600">
                  vs {h.name}: {h.wins}-{h.losses}{" "}
                  {h.undecided > 0 && `(${h.undecided} non decise)`}
                </div>
              ))}
            </div>
          );
        })()}

      {matches
        .filter(
          (m) =>
            (m.player_one_id === Number(id) ||
              m.player_two_id === Number(id)) &&
            m.tactical_notes,
        )
        .map((m) => (
          <div
            key={m.id}
            className="text-sm text-gray-600 border-l-2 pl-2 mt-1">
            {m.match_date}: {m.tactical_notes}
          </div>
        ))}

      <button
        onClick={() => setIsDeleteOpen(true)}
        className="bg-red-600 text-white px-4 py-2 rounded-xl font-medium">
        Elimina giocatore
      </button>

      <Modal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}>
        <p className="mb-4">Eliminare {player.name}?</p>
        <div className="flex gap-3">
          <button
            onClick={confirmDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-xl font-medium">
            Elimina
          </button>
          <button
            onClick={() => setIsDeleteOpen(false)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium">
            Annulla
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default PlayerDetail;
