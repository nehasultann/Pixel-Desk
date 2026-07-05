import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxInput, PxTextarea, PxSelect } from "../components/ui/Input.jsx"
import { Modal } from "../components/ui/Modal.jsx"

const CATS = ["work", "personal", "health", "finance", "learning", "creative"]
const CAT_COLORS = { work: "#6090d8", personal: "#e0709a", health: "#60b870", finance: "#f0c060", learning: "#a070d0", creative: "#f0a060" }

export function GoalsPage({ goals, setGoals, showToast }) {
  const [showAdd, setShowAdd]         = useState(false)
  const [showEdit, setShowEdit]       = useState(null)
  const [newName, setNewName]         = useState("")
  const [newCat, setNewCat]           = useState("work")
  const [newEnd, setNewEnd]           = useState("")
  const [newNotes, setNewNotes]       = useState("")
  const [newMilestones, setNewMilestones] = useState(["", "", ""])

  const addGoal = () => {
    if (!newName.trim() || !newEnd) return
    const ms = newMilestones.filter(m => m.trim()).map(t => ({ t: t.trim(), done: false }))
    if (!ms.length) { showToast("Add at least one milestone!"); return }
    setGoals(gs => [...gs, { id: Date.now(), name: newName.trim(), category: newCat, endDate: newEnd, milestones: ms, notes: newNotes }])
    setNewName(""); setNewEnd(""); setNewNotes(""); setNewMilestones(["", "", ""]); setShowAdd(false); showToast("Goal created! ♡")
  }

  const toggleMilestone = (gid, idx) => {
    setGoals(gs => gs.map(g => g.id === gid ? { ...g, milestones: g.milestones.map((m, i) => i === idx ? { ...m, done: !m.done } : m) } : g))
  }

  const deleteGoal = (id) => { setGoals(gs => gs.filter(g => g.id !== id)); showToast("Goal removed") }

  const daysLeft = (dateStr) => Math.max(0, Math.round((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24)))
  const pct = (g) => Math.round(g.milestones.filter(m => m.done).length / g.milestones.length * 100)
  const totalDays = (g) => Math.round((new Date(g.endDate) - new Date(g.id)) / (1000 * 60 * 60 * 24))
  const onPace = (g) => {
    const done = g.milestones.filter(m => m.done).length / g.milestones.length
    const dl = daysLeft(g.endDate)
    const elapsed = 1 - dl / Math.max(1, (new Date(g.endDate) - new Date()) / (1000 * 60 * 60 * 24) + dl)
    return done >= elapsed * 0.8
  }

  const overall = goals.length ? Math.round(goals.reduce((a, g) => a + pct(g), 0) / goals.length) : 0

  return (
    <div style={{ maxWidth: 680 }}>
      {/* Summary */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        <div style={{ fontSize: 9, padding: "5px 10px", border: "2px solid #e0709a", color: "#a0407a", background: "#fce8f4" }}>{goals.length} active goals</div>
        <div style={{ fontSize: 9, padding: "5px 10px", border: "2px solid #60b870", color: "#205030", background: "#e8faec" }}>{goals.filter(g => onPace(g)).length} on pace</div>
        <div style={{ fontSize: 9, padding: "5px 10px", border: "2px solid #e0a030", color: "#805010", background: "#fdf4e0" }}>{goals.filter(g => !onPace(g)).length} at risk</div>
        <div style={{ fontSize: 9, padding: "5px 10px", border: "2px solid #a070d0", color: "#6030a0", background: "#f4eafd" }}>{overall}% avg progress</div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
        <PxBtn onClick={() => setShowAdd(true)} style={{ fontSize: 5 }}>+ new goal</PxBtn>
      </div>

      {goals.length === 0 && (
        <div style={{ textAlign: "center", fontSize: 11, color: "#c080a0", padding: 30 }}>No goals yet — what do you want to achieve? ♡</div>
      )}

      {goals.map(g => {
        const p = pct(g)
        const dl = daysLeft(g.endDate)
        const pace = onPace(g)
        const cc = CAT_COLORS[g.category] || "#c0547e"
        const done = g.milestones.filter(m => m.done).length
        return (
          <Card key={g.id} style={{ marginBottom: 14 }}>
            {/* Goal header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 7, padding: "2px 6px", border: `2px solid ${cc}`, color: cc, background: cc + "22" }}>{g.category}</span>
                  <span style={{ fontSize: 7, padding: "2px 6px", border: `2px solid ${pace ? "#60b870" : "#e0a030"}`, color: pace ? "#205030" : "#805010", background: pace ? "#e8faec" : "#fdf4e0" }}>{pace ? "on pace ✓" : "at risk ⚠"}</span>
                </div>
                <div style={{ fontSize: 13, color: "#80304e", fontWeight: 600 }}>{g.name}</div>
                {g.notes && <div style={{ fontSize: 9, color: "#c080a0", marginTop: 3 }}>{g.notes}</div>}
              </div>
              <span onClick={() => deleteGoal(g.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 16, marginLeft: 8 }}>✕</span>
            </div>

            {/* Progress arc / bar */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#c080a0", marginBottom: 4 }}>
                <span>{done}/{g.milestones.length} milestones · {p}% complete</span>
                <span style={{ color: dl < 14 ? "#e05060" : "#c080a0" }}>{dl} days left · due {g.endDate}</span>
              </div>
              <div style={{ height: 12, background: "#fce8f4", border: "2px solid #f0b0d0" }}>
                <div style={{ height: "100%", width: `${p}%`, background: p >= 75 ? "#60b870" : p >= 40 ? "#e0709a" : "#f0c060", transition: "width .4s" }} />
              </div>
            </div>

            {/* Milestones */}
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {g.milestones.map((m, i) => (
                <div key={i} onClick={() => toggleMilestone(g.id, i)} style={{
                  fontSize: 8, padding: "4px 9px", border: `2px solid ${m.done ? "#60b870" : "#f0b0d0"}`,
                  background: m.done ? "#e8faec" : "transparent", color: m.done ? "#205030" : "#c080a0",
                  cursor: "pointer", textDecoration: m.done ? "line-through" : "none",
                  transition: "all .15s",
                }}>{m.done ? "✓ " : ""}{m.t}</div>
              ))}
            </div>

            {/* Add milestone inline */}
            <div style={{ marginTop: 8 }}>
              <GhostBtn onClick={() => {
                const label = prompt("New milestone:")
                if (label?.trim()) {
                  setGoals(gs => gs.map(gg => gg.id === g.id ? { ...gg, milestones: [...gg.milestones, { t: label.trim(), done: false }] } : gg))
                  showToast("Milestone added!")
                }
              }} style={{ fontSize: 5 }}>+ add milestone</GhostBtn>
            </div>
          </Card>
        )
      })}

      {/* Add goal modal */}
      {showAdd && (
        <Modal title="new goal 🎯" onClose={() => setShowAdd(false)} width={480}>
          <PxInput value={newName} onChange={e => setNewName(e.target.value)} placeholder="what do you want to achieve?" />
          <div style={{ display: "flex", gap: 8 }}>
            <PxSelect value={newCat} onChange={e => setNewCat(e.target.value)} style={{ flex: 1 }}>
              {CATS.map(c => <option key={c} value={c}>{c}</option>)}
            </PxSelect>
            <PxInput type="date" value={newEnd} onChange={e => setNewEnd(e.target.value)} style={{ flex: 1, marginBottom: 0 }} />
          </div>
          <div style={{ height: 8 }} />
          <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 6 }}>milestones (steps to get there):</div>
          {newMilestones.map((m, i) => (
            <PxInput key={i} value={m} onChange={e => setNewMilestones(ms => ms.map((v, j) => j === i ? e.target.value : v))} placeholder={`milestone ${i + 1}...`} />
          ))}
          <GhostBtn onClick={() => setNewMilestones(ms => [...ms, ""])} style={{ fontSize: 5, marginBottom: 10 }}>+ add milestone</GhostBtn>
          <PxTextarea value={newNotes} onChange={e => setNewNotes(e.target.value)} placeholder="notes (optional)" rows={2} />
          <div style={{ display: "flex", gap: 8 }}>
            <PxBtn onClick={addGoal} style={{ flex: 1, fontSize: 5 }}>create goal</PxBtn>
            <GhostBtn onClick={() => setShowAdd(false)} style={{ flex: 1, fontSize: 5 }}>cancel</GhostBtn>
          </div>
        </Modal>
      )}
    </div>
  )
}
