import { useEffect, useState } from "react";
import PlayerList from "./components/PlayerList";
import MatchList from "./components/MatchList";
import NewMatchForm from "./components/NewMatchForm";
import NewPlayerForm from "./components/NewPlayerForm";

function App() {
  const [players, setPlayers] = useState([]);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/players")
      .then((response) => response.json())
      .then((data) => setPlayers(data))
      .catch((error) => console.error("Errore players:", error));

    fetch("http://127.0.0.1:8000/api/match-games")
      .then((response) => response.json())
      .then((data) => setMatches(data))
      .catch((error) => console.error("Errore matches:", error));
  }, []);

  function handleMatchCreated(newMatch) {
    setMatches((prevMatches) => [newMatch, ...prevMatches]);
  }

  function handlePlayerCreated(newPlayer) {
    setPlayers((prevPlayers) => [...prevPlayers, newPlayer]);
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <PlayerList players={players} />
      <NewPlayerForm onPlayerCreated={handlePlayerCreated} />
      <NewMatchForm players={players} onMatchCreated={handleMatchCreated} />
      <MatchList matches={matches} />
    </div>
  );
}

export default App;
