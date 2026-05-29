import { useState, useEffect, useRef } from "react";
import { marked } from "marked";

marked.setOptions({ breaks: true, gfm: true });

function wordCount(text) {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export default function FocusMode({ note, onExit }) {
  const [title, setTitle] = useState(note.title || "");
  const [body, setBody] = useState(note.body || "");
  const [visible, setVisible] = useState(false);
  const [preview, setPreview] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const bodyRef = useRef(null);
  const autoSaveRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 20);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!preview && bodyRef.current) {
      bodyRef.current.focus();
      const len = bodyRef.current.value.length;
      bodyRef.current.setSelectionRange(len, len);
    }
  }, [preview]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleExit();
      if ((e.metaKey || e.ctrlKey) && e.key === "p") {
        e.preventDefault();
        setPreview((p) => !p);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [title, body]);

  useEffect(() => {
    clearTimeout(autoSaveRef.current);
    autoSaveRef.current = setTimeout(() => {
      setLastSaved(new Date());
    }, 2000);
    return () => clearTimeout(autoSaveRef.current);
  }, [title, body]);

  const handleExit = () => {
    setVisible(false);
    setTimeout(() => onExit(title, body), 280);
  };

  const words = wordCount(body);
  const chars = body.length;

  return (
    <div className={`focus-overlay ${visible ? "focus-visible" : ""}`}>
      <div className="focus-top-bar">
        <button
          className={`focus-mode-toggle ${preview ? "focus-mode-toggle-active" : ""}`}
          onClick={() => setPreview((p) => !p)}
          title="Toggle preview (⌘P)"
        >
          {preview ? "Edit" : "Preview"}
        </button>
        <button className="focus-exit-btn" onClick={handleExit} title="Exit focus mode (Esc)" aria-label="Exit focus mode">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>
          </svg>
          <span>Exit</span>
        </button>
      </div>

      <div className="focus-canvas">
        <input
          className="focus-title"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          readOnly={preview}
        />
        {preview ? (
          <div
            className="focus-markdown-preview"
            dangerouslySetInnerHTML={{ __html: body ? marked.parse(body) : "<p class='preview-empty'>Nothing to preview yet.</p>" }}
          />
        ) : (
          <textarea
            ref={bodyRef}
            className="focus-body"
            placeholder="Begin writing…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        )}
      </div>

      <div className="focus-footer">
        <span className="focus-word-count">
          {words} {words === 1 ? "word" : "words"} · {chars} chars
        </span>
        <span className="focus-save-hint">
          {lastSaved ? `Last autosaved ${lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "Saves on exit"}
        </span>
      </div>
    </div>
  );
}
