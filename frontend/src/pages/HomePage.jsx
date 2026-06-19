import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar.jsx";
import RateLimitedUI from "../components/RateLimitedUI.jsx";
import api from "../lib/axios.js"; 
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard.jsx";
import NotesNotFound from "../components/NotesNotFound.jsx";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data);
        console.log(notes);
        setIsRateLimited(false);
      } catch (error) {
        console.error("Error fetching notes:", error);
        if (error.response.status == 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setloading(false);
      }
    };
    fetchNotes();
  }, []);
  return (
    <div className="min-h-screen">
      <NavBar />
      {isRateLimited && <RateLimitedUI />}
      <div className="max-w-7xl mx-auto p-4 mt-6 ">
        {loading && <div className="text-center text-primary py-10">Loding notes...</div>}
        {notes.length === 0 && !isRateLimited && <NotesNotFound /> }
        {notes.map(note => (
          // <div key={note._id}>{note.title} | {note.content}</div>  
          <NoteCard key={note._id} note={note} setNotes={setNotes} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
