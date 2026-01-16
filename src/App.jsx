import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote() {
    if (!text.trim()) return;

    if (editId !== null) {
      setNotes(
        notes.map(note =>
          note.id === editId ? { ...note, text } : note
        )
      );
      setEditId(null);
    } else {
      setNotes([
        ...notes,
        { id: Date.now(), text }
      ]);
    }

    setText("");
  }

  function editNote(note) {
    setText(note.text);
    setEditId(note.id);
  }

  function deleteNote(id) {
    setNotes(notes.filter(note => note.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Notes App</h1>

        <div className="flex gap-2 mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a note..."
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={addNote}
            className="bg-blue-500 text-white px-4 rounded"
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <ul>
          {notes.map(note => (
            <li
              key={note.id}
              className="flex justify-between items-center mb-2 border-b pb-1"
            >
              <span>{note.text}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => editNote(note)}
                  className="text-blue-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {notes.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            No notes yet
          </p>
        )}
      </div>
    </div>
  );
}
