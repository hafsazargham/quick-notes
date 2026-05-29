import { useState } from "react";
import { marked } from "marked";
import ExportButton from "./ExportButton";

marked.setOptions({ breaks: true, gfm: true });

const CATEGORY_OPTIONS = ["Personal", "Work", "Ideas", "Journal", "Other"];

export default function NoteForm({ note, onCreate, onUpdate, onCancel }) {
  const isEditing = Boolean(note);
  const [title, setTitle] = useState(note?.title || "");
  const [body, setBody] = useState(note?.body || "");
  const [category, setCategory] = useState(note?.category || "Personal");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) { setError("A title helps you find this note later."); return; }
    if (isEditing) {
      onUpdate(note.id, title.trim(), body.trim(), category);
    } else {
      onCreate(title.trim(), body.trim(), category);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onCancel();
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") handleSubmit();
  };

  const wordCount = body.trim() ? body.trim().split(/\s+/).filter(Boolean).length : 0;
  const parsedMarkdown = body ? marked.parse(body) : "<p class='preview-empty'>Nothing to preview yet.</p>";

  return (
    <div className="form-wrapper" onKeyDown={handleKeyDown}>
      <div className="form-card">
        <div className="form-header">
          <h2 className="form-heading">{isEditing ? "Edit note" : "New note"}</h2>
          <div className="form-header-right">
            <span className="form-hint">⌘↵ save · Esc cancel</span>
            {isEditing && <ExportButton note={{ ...note, title, body }} />}
          </div>
        </div>

        <div className="form-row">
          <div className="form-field" style={{ flex: 1 }}>
            <input
              className={`form-title-input ${error ? "input-error" : ""}`}
              type="text"
              placeholder="Give it a title…"
              value={title}
              onChange={(e) => { setTitle(e.target.value); if (error) setError(""); }}
              autoFocus
              maxLength={120}
            />
            {error && <p className="field-error">{error}</p>}
          </div>

          <select
            className="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="form-body-toolbar">
          <span className="word-count-hint">{wordCount} {wordCount === 1 ? "word" : "words"}</span>
          <button
            type="button"
            className={`preview-toggle ${preview ? "preview-toggle-active" : ""}`}
            onClick={() => setPreview((p) => !p)}
          >
            {preview ? "← Edit" : "Preview →"}
          </button>
        </div>

        <div className="form-field">
          {preview ? (
            <div
              className="markdown-preview"
              dangerouslySetInnerHTML={{ __html: parsedMarkdown }}
            />
          ) : (
            <textarea
              className="form-body-input"
              placeholder="What's on your mind? Markdown supported — **bold**, # Heading, - list…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={14}
            />
          )}
        </div>

        <div className="form-actions">
          <button className="btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>
            {isEditing ? "Save changes" : "Create note"}
          </button>
        </div>
      </div>
    </div>
  );
}
