import { useState, useEffect } from "react";
import { marked } from "marked";

marked.setOptions({ breaks: true, gfm: true });

function formatRelativeTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (seconds < 60) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getPlainPreview(body) {
  if (!body) return "";
  const plain = body.replace(/#{1,6}\s/g, "").replace(/[*_`~>]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
  return plain.length > 180 ? plain.slice(0, 180) + "…" : plain;
}

export default function NoteCard({ note, isDeleting, onEdit, onDelete, onFocus, onTogglePin }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 20);
    return () => clearTimeout(t);
  }, []);

  const preview = getPlainPreview(note.body);
  const relTime = formatRelativeTime(note.updatedAt || note.createdAt);

  return (
    <div
      className={`note-card ${visible ? "card-visible" : ""} ${isDeleting ? "card-deleting" : ""} ${note.pinned ? "card-pinned" : ""}`}
    >
      <div className="card-tag-strip" style={{ backgroundColor: note.tagColor }} />
      <div className="card-body">
        <div className="card-top-row">
          <h3 className="card-title">{note.title || "Untitled"}</h3>
          {note.pinned && (
            <span className="pin-badge" title="Pinned">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5v6l1 1 1-1v-6h5v-2l-2-2z"/>
              </svg>
            </span>
          )}
        </div>
        {note.category && <span className="card-category">{note.category}</span>}
        {preview && <p className="card-preview">{preview}</p>}
        <div className="card-footer">
          <span className="card-time">{relTime}</span>
          <div className="card-actions">
            <button className={`card-action-btn ${note.pinned ? "action-pinned" : ""}`} onClick={() => onTogglePin(note.id)} title={note.pinned ? "Unpin" : "Pin note"} aria-label="Toggle pin">
              <svg width="12" height="12" viewBox="0 0 24 24" fill={note.pinned ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5v6l1 1 1-1v-6h5v-2l-2-2z"/>
              </svg>
            </button>
            <button className="card-action-btn" onClick={onFocus} title="Focus mode" aria-label="Open in focus mode">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
              </svg>
            </button>
            <button className="card-action-btn" onClick={onEdit} title="Edit note" aria-label="Edit note">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button className="card-action-btn card-action-delete" onClick={onDelete} title="Delete note" aria-label="Delete note">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
