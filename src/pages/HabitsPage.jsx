import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxInput } from "../components/ui/Input.jsx"

const DAY_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]

export function HabitsPage({ habits, setHabits, showToast }) {
  const [showAdd, setShowAdd] = useState(false)
  const [newName, setNewName] = useState("")

  const toggle = (hid, dayIdx) => {
    setHabits(hs => hs.map(h =>
      h.id === hid ? { ...h, days: h.days.map((d, i) => i === dayIdx ? !d : d) } : h
    ))
  }

  const addHabit = () => {
    if (!newName.trim()) return
    setHabits(hs => [...hs, { id: Date.now(), name: newName.trim(), days: Array(7).fill(false) }])
    setNewName(""); setShowAdd(false); showToast("Habit added!")
  }

  const deleteHabit = (id) => { setHabits(hs => hs.filter(h => h.id !== id)); showToast("Habit removed!") }

  return (
    <div style={{ maxWidth: 680 }}>
      <Card bg="#f0fdf6" accent="#98e0b8" shadow="#70c898">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <CardLabel color="#309060">✅ this week</CardLabel>
          <PxBtn onClick={() => setShowAdd(s => !s)} style={{ fontSize: 5, background: "#60b870", borderColor: "#409050" }}>
            {showAdd ? "cancel" : "+ add habit"}
          </PxBtn>
        </div>

        {showAdd && (
          <div style={{ display: "flex", gap: 7, marginBottom: 12, padding: "10px", background: "#e8faec", border: "2px solid #90d8a8" }}>
            <PxInput
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="habit name..."
              style={{ marginBottom: 0, flex: 1 }}
              onKeyDown={e => e.key === "Enter" && addHabit()}
            />
            <PxBtn onClick={addHabit} style={{ fontSize: 5, background: "#60b870", borderColor: "#409050", whiteSpace: "nowrap" }}>add</PxBtn>
          </div>
        )}

        {/* Day column headers */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr repeat(7, 34px)", gap: 3, marginBottom: 6 }}>
          <div />
          {DAY_LABELS.map((d, i) => (
            <div key={i} style={{ textAlign: "center", fontFamily: "'Press Start 2P', monospace", fontSize: 5, color: "#88b898" }}>{d}</div>
          ))}
        </div>

        {habits.length === 0 && (
          <div style={{ fontSize: 10, color: "#70b070", padding: "14px 0", textAlign: "center" }}>
            No habits yet — add one above! ♡
          </div>
        )}

        {habits.map(h => (
          <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 3, marginBottom: 9 }}>
            <div style={{ flex: 1, fontSize: 10, color: "#80304e", paddingRight: 6 }}>{h.name}</div>
            {h.days.map((done, i) => (
              <div
                key={i}
                onClick={() => toggle(h.id, i)}
                title={DAY_LABELS[i]}
                style={{
                  width: 28, height: 28, border: "3px solid #60b870",
                  background: done ? "#60b870" : "#e8faec",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: "#fff", fontSize: 13, flexShrink: 0,
                  transition: "background .15s",
                }}
              >{done ? "✓" : ""}</div>
            ))}
            <span onClick={() => deleteHabit(h.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 16, marginLeft: 5 }}>✕</span>
          </div>
        ))}
      </Card>

      {/* Progress bars */}
      {habits.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <Card bg="#f8f0fd" accent="#ddb8f0" shadow="#c898e0">
            <CardLabel color="#8050c0">📊 weekly progress</CardLabel>
            {habits.map(h => {
              const done = h.days.filter(Boolean).length
              const pct  = (done / 7) * 100
              const color = pct >= 70 ? "#e0709a" : pct >= 40 ? "#f0c870" : "#f0b0d0"
              return (
                <div key={h.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#8050c0", marginBottom: 3 }}>
                    <span>{h.name}</span>
                    <span>{done}/7 {pct >= 70 ? "✨" : pct >= 40 ? "🌸" : ""}</span>
                  </div>
                  <div style={{ height: 11, background: "#fce8f4", border: "3px solid #f0b0d0" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: color, transition: "width .4s" }} />
                  </div>
                </div>
              )
            })}

            {/* Weekly summary */}
            <div style={{ marginTop: 10, padding: "8px 10px", background: "#f0eafc", border: "2px solid #c0a0e0", fontSize: 9, color: "#6040a0", lineHeight: 1.6 }}>
              {(() => {
                const perfect = habits.filter(h => h.days.every(Boolean)).length
                const struggling = habits.filter(h => h.days.filter(Boolean).length < 2).length
                if (perfect > 0) return `${perfect} habit${perfect > 1 ? "s" : ""} at 100% this week ✨ Keep it up!`
                if (struggling > 0) return `${struggling} habit${struggling > 1 ? "s" : ""} need a little love this week. You've got this! ♡`
                return "You're making progress on all your habits! ♡"
              })()}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
