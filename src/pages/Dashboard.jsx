import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { EVENT_COLORS, TAG_COLORS, MOODS, MOOD_LABELS } from "../utils/helpers.js"

const ENERGY_SLOTS = [
  { label: "morning",   pct: 88, color: "#90d898", note: "peak"     },
  { label: "afternoon", pct: 32, color: "#f0d870", note: "dip"      },
  { label: "evening",   pct: 72, color: "#b090e0", note: "creative" },
]

export function Dashboard({ events, habits, notes, mood, setMood, alerts, snoozeAlert, dismissAlert,
  todayStr, setPage, setShowAddEvent, setShowAddAlert, showToast }) {

  const todayEvents = events.filter(e => e.date === todayStr)

  return (
    <div>
      {/* Stat pills */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {[
          { label: `${todayEvents.length} events today`,             c: "#e0709a", bg: "#fce8f4" },
          { label: `habits: ${habits.filter(h=>h.days[0]).length}/${habits.length} today`, c: "#60b870", bg: "#e8faec" },
          { label: `${notes.length} thoughts logged`,                c: "#d0a030", bg: "#fdf6e0" },
          { label: `feeling ${MOOD_LABELS[mood]}`,                   c: "#c0547e", bg: "#fce8f4" },
        ].map(p => (
          <div key={p.label} style={{ fontSize: 9, padding: "5px 10px", border: `2px solid ${p.c}`, color: p.c, background: p.bg }}>
            {p.label}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>

        {/* Today's events */}
        <Card bg="#f0f6fd" accent="#98c8f0" shadow="#70a8e0">
          <CardLabel color="#2060b0">📅 today</CardLabel>
          {todayEvents.length === 0 && (
            <div style={{ fontSize: 10, color: "#c080a0", padding: "10px 0" }}>No events — enjoy the free time! ♡</div>
          )}
          {todayEvents.map(ev => {
            const col = EVENT_COLORS[ev.type] || EVENT_COLORS.personal
            return (
              <div key={ev.id} style={{ display: "flex", alignItems: "center", gap: 7, padding: "7px 0", borderBottom: "2px solid #fce0f0" }}>
                <div style={{ width: 10, height: 10, background: col.border, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: "#80304e" }}>{ev.title}</div>
                  <div style={{ fontSize: 9, color: "#c080a0", marginTop: 1 }}>{ev.time}{ev.duration ? ` · ${ev.duration}` : ""}</div>
                </div>
                <span style={{ fontSize: 7, padding: "2px 5px", border: `2px solid ${col.border}`, color: col.text, background: col.bg }}>{ev.type}</span>
              </div>
            )
          })}
          <div style={{ display: "flex", gap: 5, marginTop: 9 }}>
            <PxBtn onClick={() => setShowAddEvent(true)} style={{ fontSize: 5 }}>+ add event</PxBtn>
            <GhostBtn onClick={() => setPage("calendar")} style={{ fontSize: 5 }}>calendar</GhostBtn>
          </div>
        </Card>

        {/* Quick habits */}
        <Card bg="#f0fdf6" accent="#98e0b8" shadow="#70c898">
          <CardLabel color="#309060">✅ habits today</CardLabel>
          {habits.map(h => (
            <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
              <div style={{
                width: 18, height: 18, border: "3px solid #60b870",
                background: h.days[0] ? "#60b870" : "#e8faec",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 11, flexShrink: 0,
              }}>{h.days[0] ? "✓" : ""}</div>
              <span style={{ fontSize: 9, color: h.days[0] ? "#309060" : "#80304e", textDecoration: h.days[0] ? "line-through" : "none" }}>
                {h.name}
              </span>
            </div>
          ))}
          <GhostBtn onClick={() => setPage("habits")} style={{ fontSize: 5, width: "100%", marginTop: 4 }}>all habits</GhostBtn>
        </Card>

        {/* Mood + Energy */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Card>
            <CardLabel>🌸 mood today</CardLabel>
            <div style={{ display: "flex", gap: 4 }}>
              {MOODS.map((m, i) => (
                <div key={i} onClick={() => { setMood(i); showToast(`Mood: ${MOOD_LABELS[i]}!`) }}
                  title={MOOD_LABELS[i]}
                  style={{
                    flex: 1, padding: "5px 2px", textAlign: "center", fontSize: 15,
                    border: "3px solid", cursor: "pointer",
                    borderColor: mood === i ? "#e0709a" : "#f0b0d0",
                    background: mood === i ? "#fce0ee" : "#fce8f4",
                  }}>
                  {m}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 9, color: "#c080a0", textAlign: "center", marginTop: 5 }}>
              feeling {MOOD_LABELS[mood]}
            </div>
          </Card>

          <Card bg="#f8f0fd" accent="#ddb8f0" shadow="#c898e0">
            <CardLabel color="#8050c0">⚡ energy</CardLabel>
            {ENERGY_SLOTS.map(e => (
              <div key={e.label} style={{ marginBottom: 7 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#c080a0", marginBottom: 2 }}>
                  <span>{e.label}</span>
                  <span style={{ color: e.color }}>{e.note}</span>
                </div>
                <div style={{ height: 9, background: "#fce8f4", border: "3px solid #f0b0d0" }}>
                  <div style={{ height: "100%", width: `${e.pct}%`, background: e.color }} />
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Alerts */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#f0f6fd" accent="#98c8f0" shadow="#70a8e0">
          <CardLabel color="#2060b0">🔔 reminders</CardLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px,1fr))", gap: 7 }}>
            {alerts.filter(a => !a.snoozed).map(a => (
              <div key={a.id} style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 10px", background: "#fff8fc",
                border: `2px solid ${a.color}`,
              }}>
                <div style={{ width: 9, height: 9, background: a.color, flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: 10, color: "#80304e" }}>{a.text}</div>
                <div style={{ fontSize: 9, color: "#c080a0", flexShrink: 0 }}>{a.time}</div>
                <span onClick={() => snoozeAlert(a.id)} title="snooze" style={{ cursor: "pointer", fontSize: 13 }}>💤</span>
                <span onClick={() => dismissAlert(a.id)} title="dismiss" style={{ cursor: "pointer", color: "#e0709a", fontSize: 13 }}>✕</span>
              </div>
            ))}
            <div
              onClick={() => setShowAddAlert(true)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "8px", border: "2px dashed #f0b0d0",
                cursor: "pointer", color: "#e0709a", fontSize: 9,
              }}
            >+ add reminder</div>
          </div>
        </Card>
      </div>

      {/* Recent thoughts */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#fdfaf0" accent="#e8d898" shadow="#d0c070">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <CardLabel color="#907020">💭 recent thoughts</CardLabel>
            <GhostBtn onClick={() => setPage("journal")} style={{ fontSize: 5 }}>see all</GhostBtn>
          </div>
          {notes.slice(0, 3).map(n => {
            const tc = TAG_COLORS[n.tag] || TAG_COLORS.random
            return (
              <div key={n.id} style={{
                padding: "8px 10px", background: "#fff4f9", border: "2px solid #f0c8dc",
                fontSize: 10, color: "#80304e", lineHeight: 1.5,
                display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 5,
              }}>
                <div style={{ width: 6, height: 6, background: tc.border, marginTop: 4, flexShrink: 0 }} />
                <div>
                  <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: tc.border, marginRight: 6 }}>{n.tag}</span>
                  {n.text}
                </div>
              </div>
            )
          })}
          {notes.length === 0 && <div style={{ fontSize: 10, color: "#c080a0" }}>No thoughts yet — open the journal to add one ♡</div>}
        </Card>
      </div>
    </div>
  )
}
