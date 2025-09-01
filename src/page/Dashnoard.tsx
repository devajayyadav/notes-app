import React, { useEffect, useState } from "react";
import axios from "axios";


interface Note {
  id: number;
  text: string;
}

const Dashboard: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

interface Note {
    id: number;
    emal: string;
    text: string
}

// console.log(user.name); // ✅ works


  // ✅ Fetch notes from backend
  useEffect(() => {
    axios
      .get<Note[]>("http://localhost:5000/api/notes") // replace with your backend URL
      .then((res) => {
        setNotes(res.data);
        console.log(res)
        setLoading(false);
      })
      .catch((err:string) => {
        console.error("Error fetching notes:", err);
        setLoading(false);
      });
  }, []);

  // ✅ Add new note
  const handleAddNote = async () => {
    try {
      const res = await axios.post<Note>("http://localhost:5000/api/notes", {
        text: `Note ${notes.length + 1}`,
      });
      setNotes([...notes, res.data]); // update UI
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  // ✅ Delete note
  const handleDeleteNote = async (id: number) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      setNotes(notes.filter((note) => note.id !== id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-4">
      {/* Header */}
      <header className="w-full flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <h1 className="font-semibold text-lg">Dashboard</h1>
        </div>
        <a href="/" className="text-blue-600 hover:underline flex items-center gap-1">
        logout
        </a>
      </header>

      {/* User Card */}
      <div className="w-full max-w-md bg-gray-50 rounded-xl shadow p-4 mb-6">
        <h2 className="text-lg font-bold">Welcome, Jonas Kahnwald !</h2>
        <p className="text-gray-600">Email: xxxxxx@xxxx.com</p>
      </div>

      {/* Create Note Button */}
      <button
        onClick={handleAddNote}
        className="w-full max-w-md bg-blue-600 text-white font-medium py-3 rounded-xl shadow mb-6 hover:bg-blue-700"
      >
        Create Note
      </button>

      {/* Notes Section */}
      <div className="w-full max-w-md">
        <h3 className="font-semibold mb-2">Notes</h3>
        {loading ? (
          <p className="text-gray-500">Loading notes...</p>
        ) : notes.length > 0 ? (
          <div className="flex flex-col gap-3">
            {notes.map((note) => (
              <div
                key={note.id}
                className="flex justify-between items-center bg-white border rounded-xl shadow px-4 py-3"
              >
                <span>{note.text}</span>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="text-red-500 hover:text-red-700"
                >
        
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No notes available</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
