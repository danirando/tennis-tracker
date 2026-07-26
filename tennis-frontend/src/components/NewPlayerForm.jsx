import { useState } from "react";

function NewPlayerForm({ onPlayerCreated }) {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("email", email);
    formData.append("name", name);
    if (photo) {
      formData.append("photo", photo);
    }

    fetch("http://127.0.0.1:8000/api/players", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Errore nella creazione del giocatore");
        }
        return response.json();
      })
      .then((newPlayer) => {
        onPlayerCreated(newPlayer);
        setName("");
        setPhoto(null);
        setEmail("");
        event.target.reset();
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsSubmitting(false));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h2 className="text-xl font-semibold">Aggiungi giocatore</h2>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div>
        <label className="block text-sm font-medium">Nome</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.target.blur();
          }}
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
        <label className="block text-sm font-medium">Foto</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files[0])}
          className="w-full"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        onMouseDown={() => document.activeElement?.blur()}
        onTouchStart={() => document.activeElement?.blur()}
        className="text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
        style={{ backgroundColor: "var(--color-primary)" }}>
        {isSubmitting ? "Salvataggio..." : "Aggiungi"}
      </button>
    </form>
  );
}

export default NewPlayerForm;
