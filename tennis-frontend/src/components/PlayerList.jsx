function PlayerList({ players }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Giocatori</h2>
      <ul className="space-y-1">
        {players.map((player) => (
          <li key={player.id} className="text-gray-700">
            {player.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PlayerList;
