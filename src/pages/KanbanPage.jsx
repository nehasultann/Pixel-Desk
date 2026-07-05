import { useState, useRef } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxInput, PxSelect } from "../components/ui/Input.jsx"
import { Modal } from "../components/ui/Modal.jsx"

const COLS = [
  { id: "backlog",     label: "backlog",     color: "#8050c0", bg: "#f0e8fc", border: "#c0a0e8" },
  { id: "inprogress",  label: "in progress", color: "#2060b0", bg: "#e8f2fc", border: "#90c0e8" },
  { id: "review",      label: "review",      color: "#907020", bg: "#fdf4e0", border: "#d8c070" },
  { id: "done",        label: "done",        color: "#309060", bg: "#e8faec", border: "#90d0a8" },
]

const TAG_COLORS = { work: "#6090d8", design: "#a070d0", dev: "#60b870", personal: "#e0709a", idea: "#f0c060", urgent: "#e05060" }

export function KanbanPage({ kanban, setKanban, showToast }) {
  const [cards, setCards] = kanban ? [kanban, setKanban] : useState([])
  const [showAdd, setShowAdd]   = useState(false)
  const [addCol, setAddCol]     = useState("backlog")
  const [newTitle, setNewTitle] = useState("")
  const [newTag, setNewTag]     = useState("work")
  const [newDue, setNewDue]     = useState("")
  const [projects, setProjects] = useState(["pixel desk redesign"])
  const [activeProject, setActiveProject] = useState("pixel desk redesign")
  const dragCard = useRef(null)

  const addCard = () => {
    if (!newTitle.trim()) return
    setCards(cs => [...cs, { id: Date.now(), col: addCol, title: newTitle.trim(), tag: newTag, due: newDue }])
    setNewTitle(""); setNewDue(""); setShowAdd(false); showToast("Card added!")
  }

  const deleteCard = (id) => { setCards(cs => cs.filter(c => c.id !== id)); showToast("Card removed") }

  const moveCard = (id, toCol) => setCards(cs => cs.map(c => c.id === id ? { ...c, col: toCol } : c))

  const onDragStart = (id) => { dragCard.current = id }
  const onDrop = (col) => { if (dragCard.current) { moveCard(dragCard.current, col); dragCard.current = null } }

  const colCounts = COLS.reduce((acc, col) => { acc[col.id] = cards.filter(c => c.col === col.id).length; return acc }, {})

  return (
    <div style={{ maxWidth: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 7, color: "#c0547e" }}>📋</span>
          <PxSelect value={activeProject} onChange={e => setActiveProject(e.target.value)} style={{ marginBottom: 0 }}>
            {projects.map(p => <option key={p} value={p}>{p}</option>)}
          </PxSelect>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <PxBtn onClick={() => setShowAdd(true)} style={{ fontSize: 5 }}>+ add card</PxBtn>
          <GhostBtn onClick={() => { const name = prompt("Project name:"); if (name) { setProjects(p => [...p, name]); setActiveProject(name) } }} style={{ fontSize: 5 }}>+ new project</GhostBtn>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        {COLS.map(col => (
          <div key={col.id} style={{ fontSize: 9, padding: "4px 10px", border: `2px solid ${col.border}`, color: col.color, background: col.bg }}>
            {colCounts[col.id]} {col.label}
          </div>
        ))}
      </div>

      {/* Board */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {COLS.map(col => (
          <div key={col.id}
            onDragOver={e => e.preventDefault()}
            onDrop={() => onDrop(col.id)}
            style={{ minHeight: 300 }}
          >
            {/* Column header */}
            <div style={{ background: col.bg, border: `2px solid ${col.border}`, padding: "7px 10px", marginBottom: 8, textAlign: "center" }}>
              <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: col.color }}>{col.label}</span>
              <span style={{ fontSize: 9, color: col.color, marginLeft: 6, opacity: 0.7 }}>{colCounts[col.id]}</span>
            </div>

            {/* Cards */}
            {cards.filter(c => c.col === col.id).map(card => {
              const tc = TAG_COLORS[card.tag] || "#c0547e"
              const isOverdue = card.due && col.id !== "done" && new Date(card.due) < new Date()
              return (
                <div key={card.id}
                  draggable
                  onDragStart={() => onDragStart(card.id)}
                  style={{
                    background: col.id === "done" ? "#f5fdf7" : "#fff8fc",
                    border: `2px solid ${isOverdue ? "#e05060" : col.border}`,
                    padding: "9px 10px", marginBottom: 6, cursor: "grab",
                    opacity: col.id === "done" ? 0.65 : 1,
                    textDecoration: col.id === "done" ? "line-through" : "none",
                  }}
                >
                  <div style={{ fontSize: 10, color: "#80304e", lineHeight: 1.5, marginBottom: 5 }}>{card.title}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 7, padding: "1px 5px", border: `1.5px solid ${tc}`, color: tc }}>{card.tag}</span>
                    {card.due && <span style={{ fontSize: 8, color: isOverdue ? "#e05060" : "#c080a0" }}>{isOverdue ? "⚠ " : ""}{card.due}</span>}
                  </div>
                  {/* Move buttons */}
                  <div style={{ display: "flex", gap: 3, marginTop: 6, flexWrap: "wrap" }}>
                    {COLS.filter(c => c.id !== col.id).map(c => (
                      <span key={c.id} onClick={() => moveCard(card.id, c.id)} style={{ fontSize: 7, padding: "2px 5px", border: `1.5px solid ${c.border}`, color: c.color, cursor: "pointer", background: c.bg }}>→ {c.label}</span>
                    ))}
                    <span onClick={() => deleteCard(card.id)} style={{ fontSize: 7, padding: "2px 5px", border: "1.5px solid #f0b0d0", color: "#e0709a", cursor: "pointer", marginLeft: "auto" }}>✕</span>
                  </div>
                </div>
              )
            })}

            {/* Add to this column quick button */}
            <div onClick={() => { setAddCol(col.id); setShowAdd(true) }} style={{ border: "2px dashed #f0b0d0", padding: "8px", textAlign: "center", cursor: "pointer", color: "#e0b0cc", fontSize: 9 }}>+ add here</div>
          </div>
        ))}
      </div>

      {showAdd && (
        <Modal title="add kanban card" onClose={() => setShowAdd(false)}>
          <PxInput value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="card title" onKeyDown={e => e.key === "Enter" && addCard()} />
          <PxSelect value={addCol} onChange={e => setAddCol(e.target.value)}>
            {COLS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </PxSelect>
          <PxSelect value={newTag} onChange={e => setNewTag(e.target.value)}>
            {Object.keys(TAG_COLORS).map(t => <option key={t} value={t}>{t}</option>)}
          </PxSelect>
          <PxInput type="date" value={newDue} onChange={e => setNewDue(e.target.value)} />
          <div style={{ display: "flex", gap: 8 }}>
            <PxBtn onClick={addCard} style={{ flex: 1, fontSize: 5 }}>add card</PxBtn>
            <GhostBtn onClick={() => setShowAdd(false)} style={{ flex: 1, fontSize: 5 }}>cancel</GhostBtn>
          </div>
        </Modal>
      )}
    </div>
  )
}
