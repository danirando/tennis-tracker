function PlayerList({ players }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Giocatori</h2>
      <ul className="flex gap-4">
        {players.map((player) => (
          <li key={player.id} className="flex flex-col items-center text-sm">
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
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PlayerList;
