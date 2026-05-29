import { useState, useEffect, useRef } from "react";
import NoteList from "./NoteList";
import NoteForm from "./NoteForm";
import FocusMode from "./FocusMode";
import ShortcutsModal from "./ShortcutsModal";

const PASTEL_TAGS = ["#F2E4D8", "#DDE8D8", "#E8E0F0", "#F5E8C8", "#D8E8E8"];

const CATEGORY_OPTIONS = ["Personal", "Work", "Ideas", "Journal", "Other"];

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("luma-dark");
    return stored ? JSON.parse(stored) : false;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("luma-dark", JSON.stringify(dark));
  }, [dark]);

  return [dark, setDark];
}

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const stored = localStorage.getItem("luma-notes");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [view, setView] = useState("list");
  const [editingNote, setEditingNote] = useState(null);
  const [focusNote, setFocusNote] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [dark, setDark] = useDarkMode();
  const searchRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("luma-notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const handle = (e) => {
      if (view !== "list") return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.key === "?" ) { setShowShortcuts(true); return; }
      if (e.key === "n" || e.key === "N") { setEditingNote(null); setView("form"); return; }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "d") {
        e.preventDefault();
        setDark((d) => !d);
        return;
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [view]);

  const createNote = (title, body, category) => {
    const newNote = {
      id: generateId(),
      title,
      body,
      category: category || "Personal",
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tagColor: PASTEL_TAGS[notes.length % PASTEL_TAGS.length],
      pinned: false,
    };
    setNotes((prev) => [newNote, ...prev]);
    setView("list");
  };

  const updateNote = (id, title, body, category) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, title, body, category: category || n.category, updatedAt: Date.now() } : n
      )
    );
    setEditingNote(null);
    setView("list");
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  const openEdit = (note) => { setEditingNote(note); setView("form"); };
  const openFocus = (note) => { setFocusNote(note); setView("focus"); };

  const exitFocus = (updatedTitle, updatedBody) => {
    if (focusNote) updateNote(focusNote.id, updatedTitle, updatedBody, focusNote.category);
    setFocusNote(null);
    setView("list");
  };

  const cancelForm = () => { setEditingNote(null); setView("list"); };

  const filteredAndSorted = notes
    .filter((n) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
      const matchesCat = filterCategory === "all" || n.category === filterCategory;
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      if (sort === "newest") return b.updatedAt - a.updatedAt;
      if (sort === "oldest") return a.createdAt - b.createdAt;
      if (sort === "alpha") return (a.title || "").localeCompare(b.title || "");
      if (sort === "edited") return b.updatedAt - a.updatedAt;
      return 0;
    });

  if (view === "focus" && focusNote) {
    return <FocusMode note={focusNote} onExit={exitFocus} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-mark">◆</span>
            <span className="logo-text">Luma Notes</span>
          </div>

          <div className="header-controls">
            {view === "list" && (
              <div className="search-wrap">
                <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  ref={searchRef}
                  className="search-input"
                  type="text"
                  placeholder="Search notes…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button className="search-clear" onClick={() => setSearch("")} aria-label="Clear search">×</button>
                )}
              </div>
            )}

            {view === "list" && (
              <select
                className="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort notes"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="alpha">A → Z</option>
                <option value="edited">Last edited</option>
              </select>
            )}

            <button
              className="icon-btn"
              onClick={() => setDark((d) => !d)}
              title="Toggle dark mode (⌘D)"
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>

            <button
              className="icon-btn"
              onClick={() => setShowShortcuts(true)}
              title="Keyboard shortcuts (?)"
              aria-label="Show keyboard shortcuts"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>
              </svg>
            </button>

            {view === "list" && (
              <button
                className="btn-primary"
                onClick={() => { setEditingNote(null); setView("form"); }}
              >
                + New Note
              </button>
            )}
          </div>
        </div>

        {view === "list" && (
          <div className="category-bar">
            <div className="category-bar-inner">
              {["all", ...CATEGORY_OPTIONS].map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${filterCategory === cat ? "cat-pill-active" : ""}`}
                  onClick={() => setFilterCategory(cat)}
                >
                  {cat === "all" ? "All notes" : cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="app-main">
        {view === "form" ? (
          <NoteForm
            note={editingNote}
            onCreate={createNote}
            onUpdate={updateNote}
            onCancel={cancelForm}
          />
        ) : (
          <NoteList
            notes={filteredAndSorted}
            search={search}
            onEdit={openEdit}
            onDelete={deleteNote}
            onFocus={openFocus}
            onTogglePin={togglePin}
          />
        )}
      </main>

      {showShortcuts && <ShortcutsModal onClose={() => setShowShortcuts(false)} />}
    </div>
  );
}
