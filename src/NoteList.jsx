import { useState } from "react";
import NoteCard from "./NoteCard";

export default function NoteList({ notes, search, onEdit, onDelete, onFocus, onTogglePin }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = (id) => {
    setDeletingId(id);
    setTimeout(() => { onDelete(id); setDeletingId(null); }, 320);
  };

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-illustration">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <rect x="20" y="15" width="60" height="75" rx="6" fill="#E8E4DE" stroke="#C8C2B8" strokeWidth="1.5"/>
            <rect x="28" y="30" width="44" height="3" rx="1.5" fill="#C0BAB0"/>
            <rect x="28" y="40" width="36" height="2.5" rx="1.25" fill="#D0CAC0"/>
            <rect x="28" y="49" width="40" height="2.5" rx="1.25" fill="#D0CAC0"/>
            <rect x="28" y="58" width="28" height="2.5" rx="1.25" fill="#D0CAC0"/>
            <rect x="35" y="28" width="60" height="75" rx="6" fill="#F0EDE8" stroke="#D8D2C8" strokeWidth="1.5"/>
            <rect x="43" y="43" width="44" height="3" rx="1.5" fill="#B8B2A8"/>
            <rect x="43" y="53" width="36" height="2.5" rx="1.25" fill="#C8C2B8"/>
            <rect x="43" y="62" width="40" height="2.5" rx="1.25" fill="#C8C2B8"/>
            <circle cx="90" cy="82" r="18" fill="#6B7F6E" opacity="0.15"/>
            <line x1="90" y1="74" x2="90" y2="90" stroke="#6B7F6E" strokeWidth="2" strokeLinecap="round"/>
            <line x1="82" y1="82" x2="98" y2="82" stroke="#6B7F6E" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        {search ? (
          <>
            <h2 className="empty-title">No notes match "{search}"</h2>
            <p className="empty-subtitle">Try a different search term or clear the filter.</p>
          </>
        ) : (
          <>
            <h2 className="empty-title">Your canvas is empty</h2>
            <p className="empty-subtitle">Begin with a thought. It doesn't have to be perfect.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="note-grid">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          isDeleting={deletingId === note.id}
          onEdit={() => onEdit(note)}
          onDelete={() => handleDelete(note.id)}
          onFocus={() => onFocus(note)}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  );
}
