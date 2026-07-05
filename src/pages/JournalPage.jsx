import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxTextarea } from "../components/ui/Input.jsx"
import { TAG_COLORS, formatTs } from "../utils/helpers.js"

export function JournalPage({ notes, setNotes, showToast }) {
  const [noteText, setNoteText] = useState("")
  const [noteTag, setNoteTag]   = useState("idea")
  const [search, setSearch]     = useState("")

  const saveNote = () => {
    if (!noteText.trim()) return
    setNotes(ns => [{ id: Date.now(), text: noteText.trim(), tag: noteTag, ts: Date.now() }, ...ns])
    setNoteText("")
    showToast("Thought saved! ♡")
  }

  const deleteNote = (id) => { setNotes(ns => ns.filter(n => n.id !== id)) }

  const filtered = notes.filter(n =>
    n.text.toLowerCase().includes(search.toLowerCase()) ||
    n.tag.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ maxWidth: 680 }}>
      {/* Write */}
      <Card bg="#fdfaf0" accent="#e8d898" shadow="#d0c070">
        <CardLabel color="#907020">💭 thought dump</CardLabel>
        {/* Tag pills */}
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 10 }}>
          {Object.entries(TAG_COLORS).map(([tag, col]) => (
            <div key={tag} onClick={() => setNoteTag(tag)} style={{
              fontSize: 8, padding: "4px 10px",
              border: `2px solid ${col.border}`,
              color: noteTag === tag ? "#fff" : col.color,
              background: noteTag === tag ? col.border : col.bg,
              cursor: "pointer",
            }}>{tag}</div>
          ))}
        </div>
        <PxTextarea
          value={noteText}
          onChange={e => setNoteText(e.target.value)}
          placeholder="dump it here — no judgment, no rules..."
          rows={4}
          onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) saveNote() }}
        />
        <div style={{ display: "flex", gap: 7 }}>
          <PxBtn onClick={saveNote} style={{ fontSize: 5 }}>save thought</PxBtn>
          <GhostBtn onClick={() => setNoteText("")} style={{ fontSize: 5 }}>clear</GhostBtn>
        </div>
        <div style={{ fontSize: 8, color: "#c0a080", marginTop: 6 }}>tip: ctrl+enter to save quickly</div>
      </Card>

      {/* Search + list */}
      <div style={{ marginTop: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 7, color: "#c0547e" }}>
            all thoughts ({notes.length})
          </span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="search..."
            style={{
              background: "#fff8fc", border: "3px solid #f0b0d0",
              fontSize: 10, color: "#80304e", padding: "5px 9px",
              fontFamily: "sans-serif", outline: "none", width: 160,
            }}
          />
        </div>

        {filtered.length === 0 && (
          <div style={{ fontSize: 11, color: "#c080a0", textAlign: "center", padding: 24 }}>
            {notes.length === 0 ? "Your first thought is waiting ♡" : "No thoughts match that search"}
          </div>
        )}

        {filtered.map(n => {
          const tc = TAG_COLORS[n.tag] || TAG_COLORS.random
          return (
            <div key={n.id} style={{
              padding: "11px 13px", background: "#fff4f9",
              border: "2px solid #f0c8dc", marginBottom: 7,
              display: "flex", gap: 8, alignItems: "flex-start",
            }}>
              <div style={{ width: 7, height: 7, background: tc.border, marginTop: 5, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <span style={{
                  fontFamily: "'Press Start 2P', monospace", fontSize: 6,
                  color: tc.border, marginRight: 8, padding: "2px 5px",
                  border: `1.5px solid ${tc.border}`, background: tc.bg,
                }}>{n.tag}</span>
                <span style={{ fontSize: 10, color: "#80304e", lineHeight: 1.6 }}> {n.text}</span>
                <div style={{ fontSize: 8, color: "#c0a0b0", marginTop: 5 }}>{formatTs(n.ts)}</div>
              </div>
              <span onClick={() => deleteNote(n.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 16, flexShrink: 0 }}>✕</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
