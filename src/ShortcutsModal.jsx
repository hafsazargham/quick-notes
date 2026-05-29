import { useEffect } from "react";

const SHORTCUTS = [
  { keys: ["?"], description: "Open this shortcuts panel" },
  { keys: ["Esc"], description: "Close modal / cancel form / exit focus" },
  { keys: ["⌘", "↵"], description: "Save note (in form)" },
  { keys: ["⌘", "F"], description: "Enter focus mode (on a note)" },
  { keys: ["⌘", "K"], description: "Jump to search" },
  { keys: ["⌘", "D"], description: "Toggle dark mode" },
  { keys: ["N"], description: "New note (from list view)" },
];

export default function ShortcutsModal({ onClose }) {
  useEffect(() => {
    const handle = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Keyboard Shortcuts</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <ul className="shortcuts-list">
          {SHORTCUTS.map((s, i) => (
            <li key={i} className="shortcut-row">
              <span className="shortcut-desc">{s.description}</span>
              <span className="shortcut-keys">
                {s.keys.map((k, j) => (
                  <kbd key={j} className="kbd">{k}</kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
