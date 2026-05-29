# Luma Notes

A clean, distraction-free note-taking app with markdown support, focus mode, and full keyboard navigation.

---

## Preview (Auto-playing)

![Demo](demo.gif)

---

## Full Video (With Sound)

👉 Click to watch full demo:

[Watch MP4 Demo](demo.mp4)

---

## Overview

Luma Notes is a frontend-only React app that stores everything locally in your browser. Write and organize notes by category, search and sort instantly, and drop into a full-screen focus mode when you need to concentrate.

---

## Features

- 📝 Create, edit, and delete notes with title + body
- 📌 Pin important notes to the top
- 🗂️ Category filter — Personal, Work, Ideas, Journal, Other
- 🔍 Live search across title and body
- 🔃 Sort by newest, oldest, A→Z, or last edited
- 🌙 Dark / light mode (persisted across sessions)
- 🎯 Focus mode — distraction-free full-screen editor
- 👁️ Markdown preview inside focus mode (toggle with ⌘P)
- 📊 Live word count and character count
- 💾 Autosave in focus mode
- 📤 Export any note as `.md` or `.txt`
- ⌨️ Full keyboard shortcuts panel (press `?`)
- 💾 All data stored in `localStorage` — no backend needed

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `N` | New note (from list) |
| `?` | Open shortcuts panel |
| `Esc` | Close modal / cancel / exit focus |
| `⌘ + ↵` | Save note (in form) |
| `⌘ + F` | Enter focus mode |
| `⌘ + K` | Jump to search |
| `⌘ + D` | Toggle dark mode |
| `⌘ + P` | Toggle markdown preview (in focus mode) |

---

## Tech Stack

- React 18
- Vite
- Marked (markdown parsing)
- CSS custom properties (theming)
- localStorage (persistence)

---

## Getting Started

```bash
git clone https://github.com/your-username/luma-notes.git
cd luma-notes
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build for Production

```bash
npm run build
npm run preview
```

---

## Status

Fully functional frontend project. No backend, no database, no login required.