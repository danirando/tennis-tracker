import { useState } from 'react'

function NewMatchForm({ players, onMatchCreated }) {
  const [playerOneId, setPlayerOneId] = useState('')
  const [playerTwoId, setPlayerTwoId] = useState('')
  const [matchDate, setMatchDate] = useState('')
  const [score, setScore] = useState('')
  const [winnerId, setWinnerId] = useState('')
  const [tacticalNotes, setTacticalNotes] = useState('')
  const [error, setError] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    setError(null)

    fetch('http://127.0.0.1:8000/api/match-games', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        player_one_id: playerOneId,
        player_two_id: playerTwoId,
        match_date: matchDate,
        score: score || null,
        winner_id: winnerId || null,
        tactical_notes: tacticalNotes || null,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Errore nella creazione della partita')
        }
        return response.json()
      })
      .then((newMatch) => {
        onMatchCreated(newMatch)
        setPlayerOneId('')
        setPlayerTwoId('')
        setMatchDate('')
        setScore('')
        setWinnerId('')
        setTacticalNotes('')
      })
      .catch((err) => setError(err.message))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border rounded p-4">
      <h2 className="text-xl font-semibold">Nuova partita</h2>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div>
        <label className="block text-sm font-medium">Giocatore 1</label>
        <select
          value={playerOneId}
          onChange={(e) => setPlayerOneId(e.target.value)}
          required
          className="border rounded p-1 w-full"
        >
          <option value="">-- Seleziona --</option>
          {players.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Giocatore 2</label>
        <select
          value={playerTwoId}
          onChange={(e) => setPlayerTwoId(e.target.value)}
          required
          className="border rounded p-1 w-full"
        >
          <option value="">-- Seleziona --</option>
          {players.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Data</label>
        <input
          type="date"
          value={matchDate}
          onChange={(e) => setMatchDate(e.target.value)}
          required
          className="border rounded p-1 w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Punteggio</label>
        <input
          type="text"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="es. 6-4, 3-6, 7-5"
          className="border rounded p-1 w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Vincitore</label>
        <select
          value={winnerId}
          onChange={(e) => setWinnerId(e.target.value)}
          className="border rounded p-1 w-full"
        >
          <option value="">-- Nessuno --</option>
          {players.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Note tattiche</label>
        <textarea
          value={tacticalNotes}
          onChange={(e) => setTacticalNotes(e.target.value)}
          className="border rounded p-1 w-full"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Salva partita
      </button>
    </form>
  )
}

export default NewMatchForm