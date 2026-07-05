import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { MONTHS, DAYS_SHORT, getDaysInMonth, getFirstDayOfMonth, toDateStr, formatDate, EVENT_COLORS } from "../utils/helpers.js"

const EV_BG = { personal: "#f8d0e8", work: "#d0e0f8", habit: "#c8ecd8", idea: "#e0c8f8" }

export function CalendarPage({ events, setEvents, showToast, setShowAddEvent, setNewEvent, selectedDate, setSelectedDate }) {
  const today = new Date()
  const todayStr = today.toISOString().slice(0, 10)

  const [calYear, setCalYear]   = useState(today.getFullYear())
  const [calMonth, setCalMonth] = useState(today.getMonth())

  const daysInMonth = getDaysInMonth(calYear, calMonth)
  const firstDay    = getFirstDayOfMonth(calYear, calMonth)

  const prevMonth = () => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y-1) } else setCalMonth(m => m-1) }
  const nextMonth = () => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y+1) } else setCalMonth(m => m+1) }

  const eventsForDate  = (d) => events.filter(e => e.date === d)
  const typeForDate    = (d) => { const ev = eventsForDate(d); return ev.length ? ev[0].type : null }

  const deleteEvent = (id) => { setEvents(ev => ev.filter(e => e.id !== id)); showToast("Removed!") }

  return (
    <div style={{ maxWidth: 740, margin: "0 auto" }}>
      <Card bg="#f0f6fd" accent="#98c8f0" shadow="#70a8e0">
        {/* Month nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <button onClick={prevMonth} style={{ width: 28, height: 28, background: "#fce0ee", border: "2px solid #f0a0c8", cursor: "pointer", fontSize: 14, color: "#c0547e", fontWeight: 700 }}>‹</button>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 8, color: "#2060b0" }}>{MONTHS[calMonth]} {calYear}</span>
          <button onClick={nextMonth} style={{ width: 28, height: 28, background: "#fce0ee", border: "2px solid #f0a0c8", cursor: "pointer", fontSize: 14, color: "#c0547e", fontWeight: 700 }}>›</button>
        </div>

        {/* Day headers */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 3 }}>
          {DAYS_SHORT.map((d, i) => (
            <div key={i} style={{ textAlign: "center", fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: "#d898b8", padding: "4px 0" }}>{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
          {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const d      = i + 1
            const ds     = toDateStr(calYear, calMonth, d)
            const isToday = ds === todayStr
            const isSel  = ds === selectedDate
            const type   = typeForDate(ds)
            const evCount = eventsForDate(ds).length
            return (
              <div
                key={d}
                onClick={() => setSelectedDate(ds)}
                style={{
                  height: 38, display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  fontSize: 10, cursor: "pointer",
                  background: isToday ? "#e0709a" : isSel ? "#fce8f4" : type ? EV_BG[type] : "transparent",
                  color: isToday ? "#fff" : "#b06080",
                  border: isSel && !isToday ? "2px solid #e0709a" : "2px solid transparent",
                  fontWeight: isToday ? 700 : 400,
                  position: "relative",
                }}
              >
                {d}
                {evCount > 0 && !isToday && (
                  <div style={{ width: 4, height: 4, borderRadius: 2, background: type ? EVENT_COLORS[type]?.border : "#e0709a" }} />
                )}
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
          {Object.entries(EVENT_COLORS).map(([k, v]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 10, height: 10, background: v.bg, border: `2px solid ${v.border}` }} />
              <span style={{ fontSize: 9, color: v.text }}>{k}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Selected day events */}
      <div style={{ marginTop: 12 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <CardLabel>{formatDate(selectedDate)}</CardLabel>
            <PxBtn
              onClick={() => { setNewEvent(e => ({ ...e, date: selectedDate })); setShowAddEvent(true) }}
              style={{ fontSize: 5 }}
            >+ add event</PxBtn>
          </div>
          {eventsForDate(selectedDate).length === 0 && (
            <div style={{ fontSize: 10, color: "#c080a0", padding: "14px 0", textAlign: "center" }}>
              No events — tap + to add one ♡
            </div>
          )}
          {eventsForDate(selectedDate).map(ev => {
            const col = EVENT_COLORS[ev.type] || EVENT_COLORS.personal
            return (
              <div key={ev.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 0", borderBottom: "2px solid #fce0f0" }}>
                <div style={{ width: 12, height: 12, background: col.border, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: "#80304e", fontWeight: 600 }}>{ev.title}</div>
                  <div style={{ fontSize: 9, color: "#c080a0", marginTop: 2 }}>{ev.time}{ev.duration ? ` · ${ev.duration}` : ""}</div>
                </div>
                <span style={{ fontSize: 7, padding: "2px 6px", border: `2px solid ${col.border}`, color: col.text, background: col.bg }}>{ev.type}</span>
                <span onClick={() => deleteEvent(ev.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 14 }}>✕</span>
              </div>
            )
          })}
        </Card>
      </div>
    </div>
  )
}
