import { useState, useEffect, useRef } from "react"

const ALL_COMMANDS = [
  { id: "dashboard",  label: "go to dashboard",       icon: "🏠", page: "dashboard" },
  { id: "calendar",   label: "go to calendar",        icon: "📅", page: "calendar" },
  { id: "tasks",      label: "go to tasks",           icon: "✅", page: "tasks" },
  { id: "journal",    label: "go to journal",         icon: "📓", page: "journal" },
  { id: "habits",     label: "go to habits",          icon: "🌿", page: "habits" },
  { id: "kanban",     label: "go to kanban board",    icon: "📋", page: "kanban" },
  { id: "focus",      label: "go to focus mode",      icon: "⏱", page: "focus" },
  { id: "budget",     label: "go to budget tracker",  icon: "💰", page: "budget" },
  { id: "goals",      label: "go to goals",           icon: "🎯", page: "goals" },
  { id: "review",     label: "go to weekly review",   icon: "📊", page: "review" },
  { id: "pet",        label: "visit mochi",           icon: "🐱", page: "pet" },
  { id: "capsules",   label: "open capsules",         icon: "💌", page: "capsules" },
  { id: "world",      label: "open pixel world",      icon: "🏡", page: "world" },
  { id: "patterns",   label: "pattern whisperer",     icon: "✨", page: "patterns" },
  { id: "newevent",   label: "new calendar event",    icon: "📅", action: "addEvent" },
  { id: "newtask",    label: "new task",              icon: "✅", action: "addTask" },
  { id: "newcapsule", label: "seal a capsule",        icon: "💌", action: "addCapsule" },
  { id: "newreminder",label: "add reminder",          icon: "🔔", action: "addAlert" },
]

const SHORTCUTS = [
  { keys: "⌘K", desc: "command palette" },
  { keys: "⌘J", desc: "journal" },
  { keys: "⌘T", desc: "tasks" },
  { keys: "⌘F", desc: "focus" },
  { keys: "⌘E", desc: "new event" },
  { keys: "⌘G", desc: "goals" },
  { keys: "⌘B", desc: "budget" },
  { keys: "⌘R", desc: "weekly review" },
]

export function CommandPalette({ open, onClose, setPage, onAction }) {
  const [query, setQuery]   = useState("")
  const [sel, setSel]       = useState(0)
  const inputRef            = useRef(null)

  useEffect(() => {
    if (open) { setQuery(""); setSel(0); setTimeout(() => inputRef.current?.focus(), 50) }
  }, [open])

  const results = query.trim()
    ? ALL_COMMANDS.filter(c => c.label.includes(query.toLowerCase()) || c.id.includes(query.toLowerCase())).slice(0, 8)
    : ALL_COMMANDS.slice(0, 8)

  const execute = (cmd) => {
    if (cmd.page) setPage(cmd.page)
    if (cmd.action) onAction(cmd.action)
    onClose()
  }

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s + 1, results.length - 1)) }
    if (e.key === "ArrowUp")   { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
    if (e.key === "Enter" && results[sel]) execute(results[sel])
    if (e.key === "Escape") onClose()
  }

  if (!open) return null

  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{ position: "fixed", inset: 0, background: "rgba(255,200,230,0.5)", display: "flex", alignItems: "flex-start", justifyContent: "center", zIndex: 9000, paddingTop: "15vh" }}>
      <div style={{ background: "#fdf4fa", border: "3px solid #f0b0d0", width: "100%", maxWidth: 520, boxShadow: "6px 6px 0 #e898c0" }}>
        {/* Search input */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderBottom: "2px solid #fce0f0" }}>
          <span style={{ fontSize: 16 }}>🔍</span>
          <input ref={inputRef} value={query} onChange={e => { setQuery(e.target.value); setSel(0) }} onKeyDown={onKey}
            placeholder="type a command or page name..."
            style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 13, color: "#80304e", fontFamily: "sans-serif" }}
          />
          <span onClick={onClose} style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 7, color: "#e0709a", cursor: "pointer" }}>esc</span>
        </div>

        {/* Results */}
        <div style={{ maxHeight: 320, overflowY: "auto" }}>
          {results.length === 0 && (
            <div style={{ padding: "14px 16px", fontSize: 10, color: "#c080a0", textAlign: "center" }}>no commands found — try "journal", "task", "budget"</div>
          )}
          {results.map((cmd, i) => (
            <div key={cmd.id} onClick={() => execute(cmd)}
              onMouseEnter={() => setSel(i)}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", cursor: "pointer",
                background: sel === i ? "#fce8f4" : "transparent",
                borderLeft: sel === i ? "4px solid #e0709a" : "4px solid transparent",
              }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{cmd.icon}</span>
              <span style={{ fontSize: 11, color: "#80304e", flex: 1 }}>{cmd.label}</span>
              {sel === i && <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 5, color: "#e0709a" }}>↵</span>}
            </div>
          ))}
        </div>

        {/* Shortcuts footer */}
        <div style={{ borderTop: "2px solid #fce0f0", padding: "8px 14px", display: "flex", gap: 12, flexWrap: "wrap" }}>
          {SHORTCUTS.map(s => (
            <span key={s.keys} style={{ fontSize: 8, color: "#c080a0", display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ background: "#fce8f4", border: "2px solid #f0b0d0", fontFamily: "'Press Start 2P', monospace", fontSize: 5, color: "#c0547e", padding: "2px 5px" }}>{s.keys}</span>
              {s.desc}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
