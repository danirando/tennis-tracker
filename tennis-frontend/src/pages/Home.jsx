import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";
import NewPlayerForm from "../components/NewPlayerForm";
import NewMatchForm from "../components/NewMatchForm";

function Home() {
  const [players, setPlayers] = useState([]);
  const [isAddPlayerOpen, setIsAddPlayerOpen] = useState(false);
  const [isNewMatchOpen, setIsNewMatchOpen] = useState(false);
  const [matches, setMatches] = useState([]);
  const [courts, setCourts] = useState([]);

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
    setMatches((prevMatches) => [newMatch, ...prevMatches]);
    setIsNewMatchOpen(false);
  }
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/players")
      .then((response) => response.json())
      .then((data) => setPlayers(data))
      .catch((error) => console.error("Errore players:", error));
  }, []);

  function handlePlayerCreated(newPlayer) {
    setPlayers((prevPlayers) => [...prevPlayers, newPlayer]);
    setIsAddPlayerOpen(false);
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div className="flex gap-4 items-center">
        {players.map((player) => (
          <Link
            key={player.id}
            to={`/players/${player.id}`}
            className="flex flex-col items-center text-sm">
            {player.photo_url ? (
              <img
                src={player.photo_url}
                alt={player.name}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                {player.name.charAt(0)}
              </div>
            )}
            <span className="mt-1">{player.name}</span>
          </Link>
        ))}

        <button
          onClick={() => setIsAddPlayerOpen(true)}
          className="flex flex-col items-center text-sm">
          <div className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center text-2xl text-gray-400">
            +
          </div>
          <span className="mt-1 invisible">+</span>
        </button>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Classifica</h2>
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
            {getStandings().map((p) => (
              <tr key={p.id} className="border-b">
                <td className="py-1">{p.name}</td>
                <td className="py-1 text-center">{p.wins}</td>
                <td className="py-1 text-center">{p.losses}</td>
                <td className="py-1 text-center">{p.draws}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setIsNewMatchOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded">
          Nuova partita
        </button>
        <Link to="/matches" className="bg-gray-200 px-4 py-2 rounded">
          Storico partite
        </Link>
        <Link to="/courts" className="text-sm text-gray-600 underline">
          Gestisci campi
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
    </div>
  );
}

export default Home;
