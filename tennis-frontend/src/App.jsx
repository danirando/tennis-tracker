import { useEffect, useState } from "react";
import PlayerList from "./components/PlayerList";

function App() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/players")
      .then((response) => response.json())
      .then((data) => setPlayers(data))
      .catch((error) => console.error("Errore:", error));
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <PlayerList players={players} />
    </div>
  );
}

export default App;
