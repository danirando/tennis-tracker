import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import Modal from "../components/Modal";
import { ArrowLeft } from "lucide-react";

function Courts() {
  const [courts, setCourts] = useState([]);
  const [name, setName] = useState("");
  const [editingCourt, setEditingCourt] = useState(null);
  const [deletingCourtId, setDeletingCourtId] = useState(null);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/courts")
      .then((res) => res.json())
      .then(setCourts);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const isEditing = Boolean(editingCourt);
    const url = isEditing
      ? `http://127.0.0.1:8000/api/courts/${editingCourt.id}`
      : "http://127.0.0.1:8000/api/courts";

    fetch(url, {
      method: isEditing ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Errore nel salvataggio");
        return res.json();
      })
      .then((court) => {
        if (isEditing) {
          setCourts((prev) => prev.map((c) => (c.id === court.id ? court : c)));
        } else {
          setCourts((prev) => [...prev, court]);
        }
        setName("");
        setEditingCourt(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsSubmitting(false));
  }

  function confirmDelete() {
    fetch(`http://127.0.0.1:8000/api/courts/${deletingCourtId}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    }).then(() => {
      setCourts((prev) => prev.filter((c) => c.id !== deletingCourtId));
      setDeletingCourtId(null);
    });
  }

  function startEdit(court) {
    setEditingCourt(court);
    setName(court.name);
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm font-medium mb-2"
        style={{ color: "var(--color-primary)" }}>
        <ArrowLeft size={16} />
        Home
      </Link>
      <h2 className="text-xl font-semibold">Campi</h2>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <ul className="space-y-2">
        {courts.map((c) => (
          <li
            key={c.id}
            className="flex justify-between items-center bg-white rounded-xl shadow-sm p-3">
            <span>{c.name}</span>
            <div className="flex gap-4">
              <button
                onClick={() => startEdit(c)}
                className="text-sm flex items-center gap-1 text-gray-600">
                <Pencil size={14} /> Modifica
              </button>
              <button
                onClick={() => setDeletingCourtId(c.id)}
                className="text-sm flex items-center gap-1 text-red-600">
                <Trash2 size={14} /> Elimina
              </button>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome campo"
          required
          className="border border-gray-300 rounded-lg p-2 flex-1"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
          style={{ backgroundColor: "var(--color-primary)" }}>
          {isSubmitting ? "..." : editingCourt ? "Salva" : "Aggiungi"}
        </button>
        {editingCourt && (
          <button
            type="button"
            onClick={() => {
              setEditingCourt(null);
              setName("");
            }}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium">
            Annulla
          </button>
        )}
      </form>

      <Modal
        isOpen={Boolean(deletingCourtId)}
        onClose={() => setDeletingCourtId(null)}>
        <p className="mb-4">Eliminare questo campo?</p>
        <div className="flex gap-3">
          <button
            onClick={confirmDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-xl font-medium">
            Elimina
          </button>
          <button
            onClick={() => setDeletingCourtId(null)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium">
            Annulla
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Courts;
