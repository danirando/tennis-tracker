import { useState, useEffect } from "react";
import ScorePicker from "./ScorePicker";

function NewMatchForm({
  players,
  courts,
  onMatchCreated,
  editingMatch,
  onMatchUpdated,
}) {
  const [playerOneId, setPlayerOneId] = useState("");
  const [playerTwoId, setPlayerTwoId] = useState("");
  const [matchDate, setMatchDate] = useState("");
  const [score, setScore] = useState("");
  const [tacticalNotes, setTacticalNotes] = useState("");
  const [error, setError] = useState(null);
  const [courtId, setCourtId] = useState("");
  const [status, setStatus] = useState("played");
  const [matchTime, setMatchTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingMatch) {
      setPlayerOneId(editingMatch.player_one_id);
      setPlayerTwoId(editingMatch.player_two_id);
      setMatchDate(editingMatch.match_date);
      setScore(editingMatch.score || "");
      setTacticalNotes(editingMatch.tactical_notes || "");
      setCourtId(editingMatch.court_id || "");
      setStatus(editingMatch.status || "played");
      setMatchTime(editingMatch.match_time || "");
    }
  }, [editingMatch]);

  function handleDateChange(value) {
    setMatchDate(value);
    const today = new Date().toISOString().split("T")[0];
    if (value > today) {
      setStatus("scheduled");
    } else {
      setStatus("played");
    }
  }

  function calculateWinner(scoreString, p1Id, p2Id) {
    if (!scoreString) return null;
    const sets = scoreString.split(", ").map((s) => s.split("-").map(Number));
    let p1Sets = 0;
    let p2Sets = 0;
    sets.forEach(([a, b]) => {
      if (a > b) p1Sets++;
      else p2Sets++;
    });
    if (p1Sets === p2Sets) return null;
    return p1Sets > p2Sets ? p1Id : p2Id;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError(null);

    if (String(playerOneId) === String(playerTwoId)) {
      setError("Giocatore 1 e Giocatore 2 devono essere diversi");
      return;
    }

    setIsSubmitting(true);

    const isEditing = Boolean(editingMatch);
    const url = isEditing
      ? `http://127.0.0.1:8000/api/match-games/${editingMatch.id}`
      : "http://127.0.0.1:8000/api/match-games";

    fetch(url, {
      method: isEditing ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        player_one_id: playerOneId,
        player_two_id: playerTwoId,
        match_date: matchDate,
        score: status === "scheduled" ? null : score || null,
        winner_id:
          status === "scheduled"
            ? null
            : calculateWinner(score, playerOneId, playerTwoId),
        tactical_notes: tacticalNotes || null,
        court_id: courtId || null,
        status: status,
        match_time: matchTime || null,
      }),
    })
      .then((response) => {
        if (!response.ok)
          throw new Error("Errore nel salvataggio della partita");
        return response.json();
      })
      .then((match) => {
        if (isEditing) {
          onMatchUpdated(match);
        } else {
          onMatchCreated(match);
        }
        setPlayerOneId("");
        setPlayerTwoId("");
        setMatchDate("");
        setScore("");
        setTacticalNotes("");
        setCourtId("");
        setStatus("played");
        setMatchTime("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsSubmitting(false));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h2 className="text-xl font-semibold">
        {editingMatch ? "Modifica partita" : "Nuova partita"}
      </h2>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div>
        <label className="block text-sm font-medium mb-1">Giocatore 1</label>
        <div className="flex gap-3 overflow-x-auto p-1">
          {players.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => setPlayerOneId(p.id)}
              className="flex flex-col items-center text-sm rounded-lg p-1 flex-shrink-0"
              style={
                String(playerOneId) === String(p.id)
                  ? { boxShadow: "0 0 0 2px var(--color-primary)" }
                  : {}
              }>
              {p.photo_url ? (
                <img
                  src={p.photo_url}
                  alt={p.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
              ) : (
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: "var(--color-primary)" }}>
                  {p.name.charAt(0)}
                </div>
              )}
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Giocatore 2</label>
        <div className="flex gap-3 overflow-x-auto p-1">
          {players.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => setPlayerTwoId(p.id)}
              className="flex flex-col items-center text-sm rounded-lg p-1 flex-shrink-0"
              style={
                String(playerTwoId) === String(p.id)
                  ? { boxShadow: "0 0 0 2px var(--color-primary)" }
                  : {}
              }>
              {p.photo_url ? (
                <img
                  src={p.photo_url}
                  alt={p.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
              ) : (
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: "var(--color-primary)" }}>
                  {p.name.charAt(0)}
                </div>
              )}
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Data</label>
        <input
          type="date"
          value={matchDate}
          onChange={(e) => handleDateChange(e.target.value)}
          required
          className="border border-gray-300 rounded-lg p-2 w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Stato</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-full">
          <option value="played">Già giocata</option>
          <option value="scheduled">Programmata</option>
        </select>
      </div>

      {status === "scheduled" && (
        <div>
          <label className="block text-sm font-medium">Orario</label>
          <input
            type="time"
            value={matchTime}
            onChange={(e) => setMatchTime(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium">Campo</label>
        <select
          value={courtId}
          onChange={(e) => setCourtId(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-full">
          <option value="">-- Nessuno --</option>
          {courts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {status !== "scheduled" && (
        <div>
          <label className="block text-sm font-medium mb-1">Punteggio</label>
          <ScorePicker value={score} onChange={setScore} />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium">Note tattiche</label>
        <textarea
          value={tacticalNotes}
          onChange={(e) => setTacticalNotes(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-full"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
        style={{ backgroundColor: "var(--color-primary)" }}>
        {isSubmitting
          ? "Salvataggio..."
          : editingMatch
            ? "Salva modifiche"
            : "Salva partita"}
      </button>
    </form>
  );
}

export default NewMatchForm;
