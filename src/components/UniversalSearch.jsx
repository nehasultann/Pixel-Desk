import { useState } from "react"
import { EVENT_COLORS, TAG_COLORS } from "../utils/helpers.js"

export function UniversalSearch({ open, onClose, events, tasks, notes, habits, goals, capsules, expenses, sessions, setPage }) {
  const [query, setQuery] = useState("")

  if (!open) return null

  const q = query.toLowerCase().trim()

  const results = q ? [
    ...notes.filter(n => n.text.toLowerCase().includes(q) || n.tag.includes(q)).slice(0, 4).map(n => ({ type: "note", icon: "💭", title: n.text, sub: `${n.tag} · ${new Date(n.ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`, action: () => { setPage("journal"); onClose() } })),
    ...tasks.filter(t => t.text.toLowerCase().includes(q) || t.tag?.includes(q)).slice(0, 4).map(t => ({ type: "task", icon: t.done ? "✅" : "☐", title: t.text, sub: `${t.priority} priority · ${t.done ? "done" : "pending"}`, action: () => { setPage("tasks"); onClose() } })),
    ...events.filter(e => e.title.toLowerCase().includes(q) || e.type.includes(q)).slice(0, 3).map(e => ({ type: "event", icon: "📅", title: e.title, sub: `${e.date} ${e.time} · ${e.type}`, action: () => { setPage("calendar"); onClose() } })),
    ...habits.filter(h => h.name.toLowerCase().includes(q)).slice(0, 3).map(h => ({ type: "habit", icon: "🌿", title: h.name, sub: `${h.days.filter(Boolean).length}/7 this week`, action: () => { setPage("habits"); onClose() } })),
    ...goals.filter(g => g.name.toLowerCase().includes(q) || g.category?.includes(q)).slice(0, 3).map(g => ({ type: "goal", icon: "🎯", title: g.name, sub: `${Math.round(g.milestones.filter(m => m.done).length / g.milestones.length * 100)}% complete`, action: () => { setPage("goals"); onClose() } })),
    ...(capsules || []).filter(c => c.text.toLowerCase().includes(q)).slice(0, 2).map(c => ({ type: "capsule", icon: "💌", title: c.text.slice(0, 60) + "...", sub: `opens ${c.openDate}`, action: () => { setPage("capsules"); onClose() } })),
    ...(expenses || []).filter(e => e.name.toLowerCase().includes(q) || e.cat.includes(q)).slice(0, 3).map(e => ({ type: "expense", icon: "💰", title: e.name, sub: `₹${e.amount.toLocaleString()} · ${e.cat}`, action: () => { setPage("budget"); onClose() } })),
    ...(sessions || []).filter(s => s.task?.toLowerCase().includes(q)).slice(0, 2).map(s => ({ type: "session", icon: "⏱", title: s.task, sub: `${s.duration} min focus session`, action: () => { setPage("focus"); onClose() } })),
  ] : []

  const grouped = results.reduce((acc, r) => { if (!acc[r.type]) acc[r.type] = []; acc[r.type].push(r); return acc }, {})

  const TYPE_COLORS = { note: "#d0a030", task: "#60b870", event: "#6090d8", habit: "#e0709a", goal: "#a070d0", capsule: "#f0c060", expense: "#e0a060", session: "#70c8b0" }

  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{ position: "fixed", inset: 0, background: "rgba(255,200,230,0.5)", display: "flex", alignItems: "flex-start", justifyContent: "center", zIndex: 9000, paddingTop: "12vh" }}>
      <div style={{ background: "#fdf4fa", border: "3px solid #f0b0d0", width: "100%", maxWidth: 580, boxShadow: "6px 6px 0 #e898c0", maxHeight: "70vh", display: "flex", flexDirection: "column" }}>
        {/* Input */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderBottom: "2px solid #fce0f0", flexShrink: 0 }}>
          <span style={{ fontSize: 16 }}>🔍</span>
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Escape" && onClose()}
            placeholder="search notes, tasks, events, goals, expenses..."
            style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 13, color: "#80304e", fontFamily: "sans-serif" }}
          />
          <span onClick={onClose} style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 7, color: "#e0709a", cursor: "pointer" }}>esc</span>
        </div>

        {/* Results */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          {!q && (
            <div style={{ padding: "20px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>🔍</div>
              <div style={{ fontSize: 10, color: "#c080a0", lineHeight: 1.7 }}>
                Search across all your notes, tasks, events,<br />habits, goals, expenses and focus sessions
              </div>
            </div>
          )}
          {q && results.length === 0 && (
            <div style={{ padding: "20px 16px", textAlign: "center", fontSize: 10, color: "#c080a0" }}>
              nothing found for "{query}" — try different keywords
            </div>
          )}
          {Object.entries(grouped).map(([type, items]) => (
            <div key={type}>
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 5, color: TYPE_COLORS[type] || "#c0547e", padding: "8px 14px 4px", textTransform: "uppercase", background: "#fce8f4", borderBottom: "1px solid #fce0f0" }}>{type}s</div>
              {items.map((item, i) => (
                <div key={i} onClick={item.action}
                  onMouseEnter={e => e.currentTarget.style.background = "#fce8f4"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", cursor: "pointer", borderBottom: "1px solid #fce0f0" }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11, color: "#80304e", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</div>
                    <div style={{ fontSize: 9, color: "#c080a0", marginTop: 2 }}>{item.sub}</div>
                  </div>
                  <span style={{ fontSize: 9, color: "#e0b0cc", flexShrink: 0 }}>→</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {q && results.length > 0 && (
          <div style={{ borderTop: "2px solid #fce0f0", padding: "6px 14px", fontSize: 8, color: "#c080a0", flexShrink: 0 }}>
            {results.length} results across {Object.keys(grouped).length} categories
          </div>
        )}
      </div>
    </div>
  )
}
