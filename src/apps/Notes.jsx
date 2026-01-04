import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Notes = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('web-os-notes');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Welcome to Web OS! This is a persistent note.", date: new Date().toISOString() },
      { id: 2, text: "Try dragging windows around and exploring the terminal.", date: new Date().toISOString() }
    ];
  });
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    localStorage.setItem('web-os-notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNotes([{ id: Date.now(), text: newNote, date: new Date().toISOString() }, ...notes]);
    setNewNote('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="flex flex-col h-full bg-os-bg-dark/30">
      <div className="p-4 border-b border-os-border">
        <form onSubmit={addNote} className="flex gap-2">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Type a new note..."
            className="flex-1 bg-os-bg border border-os-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-os-accent transition-colors"
          />
          <button 
            type="submit"
            className="p-2 bg-os-accent/10 text-os-accent hover:bg-os-accent/20 rounded-md transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        <AnimatePresence initial={false}>
          {notes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layout
              className="bg-os-bg border border-os-border p-3 rounded-lg group relative hover:border-os-highlight/30 transition-colors"
            >
              <p className="text-sm text-os-text pr-6 whitespace-pre-wrap">{note.text}</p>
              <button
                onClick={() => deleteNote(note.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"
              >
                <Trash2 className="w-3 h-3" />
              </button>
              <span className="text-[10px] text-os-text/40 mt-2 block">
                {new Date(note.date).toLocaleDateString()} • {new Date(note.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {notes.length === 0 && (
          <div className="text-center text-os-text/30 mt-10 text-sm italic">
            No notes yet. Start typing above!
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;
