export default function ExportButton({ note }) {
  const exportAs = (ext) => {
    const content =
      ext === "md"
        ? `# ${note.title}\n\n${note.body}`
        : `${note.title}\n${"─".repeat(note.title.length)}\n\n${note.body}`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${note.title.replace(/[^a-z0-9]/gi, "-").toLowerCase() || "note"}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="export-group">
      <span className="export-label">Export</span>
      <button className="export-btn" onClick={() => exportAs("md")} title="Export as Markdown">
        .md
      </button>
      <button className="export-btn" onClick={() => exportAs("txt")} title="Export as plain text">
        .txt
      </button>
    </div>
  );
}
