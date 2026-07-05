import { useState, useEffect, useRef } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxSelect } from "../components/ui/Input.jsx"

const DURATIONS = [{ label: "25 min", val: 25 }, { label: "45 min", val: 45 }, { label: "60 min", val: 60 }, { label: "5 min break", val: 5 }]
const MOODS_PRE = ["😴 tired", "😐 okay", "🌸 focused", "✨ energised"]
const FEELS_POST = ["😤 distracted", "😐 okay", "🌸 productive", "✨ in the zone"]

export function FocusPage({ tasks, sessions, setSessions, showToast }) {
  const [durMin, setDurMin]       = useState(25)
  const [secsLeft, setSecsLeft]   = useState(25 * 60)
  const [running, setRunning]     = useState(false)
  const [taskName, setTaskName]   = useState(tasks.filter(t => !t.done)[0]?.text || "")
  const [preMood, setPreMood]     = useState(2)
  const [postFeel, setPostFeel]   = useState(null)
  const [phase, setPhase]         = useState("idle") // idle | running | done
  const intervalRef = useRef(null)

  const pad = n => String(n).padStart(2, "0")
  const display = `${pad(Math.floor(secsLeft / 60))}:${pad(secsLeft % 60)}`
  const pct = Math.round((1 - secsLeft / (durMin * 60)) * 100)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecsLeft(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            setPhase("done")
            showToast("Focus session complete! ♡")
            return 0
          }
          return s - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const startSession = () => {
    setPhase("running")
    setRunning(true)
    setPostFeel(null)
  }

  const pauseResume = () => setRunning(r => !r)

  const resetSession = () => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setPhase("idle")
    setSecsLeft(durMin * 60)
    setPostFeel(null)
  }

  const changeDur = (val) => {
    if (phase === "idle") {
      setDurMin(val)
      setSecsLeft(val * 60)
    }
  }

  const saveSession = () => {
    if (postFeel === null) { showToast("Pick how it felt first!"); return }
    setSessions(ss => [{
      id: Date.now(),
      task: taskName || "untitled",
      duration: durMin,
      preMood: MOODS_PRE[preMood],
      postFeel: FEELS_POST[postFeel],
      ts: Date.now(),
    }, ...ss])
    resetSession()
    showToast("Session logged! ♡")
  }

  const totalHours = sessions.reduce((a, s) => a + s.duration, 0)
  const avgFeel = sessions.length ? sessions.filter(s => s.postFeel.includes("productive") || s.postFeel.includes("zone")).length : 0

  return (
    <div style={{ maxWidth: 620 }}>
      {/* Stats */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {[
          { label: `${sessions.length} sessions total`, c: "#e0709a", bg: "#fce8f4" },
          { label: `${Math.floor(totalHours / 60)}h ${totalHours % 60}m focused`, c: "#6090d8", bg: "#e8eefa" },
          { label: `${sessions.length ? Math.round(avgFeel / sessions.length * 100) : 0}% great sessions`, c: "#60b870", bg: "#e8faec" },
        ].map(p => (
          <div key={p.label} style={{ fontSize: 9, padding: "5px 10px", border: `2px solid ${p.c}`, color: p.c, background: p.bg }}>{p.label}</div>
        ))}
      </div>

      {/* Timer card */}
      <Card>
        <CardLabel>⏱ focus session</CardLabel>

        {/* Duration picker */}
        <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
          {DURATIONS.map(d => (
            <div key={d.val} onClick={() => changeDur(d.val)} style={{
              fontSize: 8, padding: "5px 10px", border: `2px solid ${durMin === d.val ? "#e0709a" : "#f0b0d0"}`,
              background: durMin === d.val ? "#fce8f4" : "transparent", color: durMin === d.val ? "#c0547e" : "#c080a0",
              cursor: phase === "idle" ? "pointer" : "not-allowed", opacity: phase !== "idle" ? 0.5 : 1,
            }}>{d.label}</div>
          ))}
        </div>

        {/* Task selector */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 5 }}>working on:</div>
          <PxSelect value={taskName} onChange={e => setTaskName(e.target.value)} style={{ width: "100%", marginBottom: 0 }}>
            {tasks.filter(t => !t.done).map(t => <option key={t.id} value={t.text}>{t.text}</option>)}
            <option value="free focus">free focus (no task)</option>
          </PxSelect>
        </div>

        {/* Pre-mood (only when idle) */}
        {phase === "idle" && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 5 }}>energy going in:</div>
            <div style={{ display: "flex", gap: 5 }}>
              {MOODS_PRE.map((m, i) => (
                <div key={i} onClick={() => setPreMood(i)} style={{
                  flex: 1, fontSize: 9, padding: "5px 2px", textAlign: "center",
                  border: `2px solid ${preMood === i ? "#e0709a" : "#f0b0d0"}`,
                  background: preMood === i ? "#fce8f4" : "transparent", cursor: "pointer",
                }}>{m}</div>
              ))}
            </div>
          </div>
        )}

        {/* Timer display */}
        <div style={{ background: "#fce8f4", border: "3px solid #f0a8cc", padding: "20px 0", textAlign: "center", marginBottom: 14 }}>
          <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 36, color: phase === "done" ? "#60b870" : "#c0547e" }}>
            {phase === "done" ? "done!" : display}
          </div>
          {phase !== "idle" && (
            <div style={{ marginTop: 10 }}>
              <div style={{ height: 8, background: "#fcd0e8", border: "2px solid #f0a0c8", margin: "0 24px" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: "#e0709a", transition: "width 1s linear" }} />
              </div>
              <div style={{ fontSize: 9, color: "#c080a0", marginTop: 5 }}>{pct}% complete · {taskName}</div>
            </div>
          )}
        </div>

        {/* Controls */}
        {phase === "idle" && <PxBtn onClick={startSession} style={{ width: "100%", fontSize: 6, padding: "10px" }}>start focus session</PxBtn>}
        {phase === "running" && (
          <div style={{ display: "flex", gap: 8 }}>
            <PxBtn onClick={pauseResume} style={{ flex: 1, fontSize: 6, background: running ? "#c0507a" : "#60b870", borderColor: running ? "#a03060" : "#409050" }}>{running ? "pause" : "resume"}</PxBtn>
            <GhostBtn onClick={resetSession} style={{ flex: 1, fontSize: 6 }}>abandon</GhostBtn>
          </div>
        )}
        {phase === "done" && (
          <div>
            <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 8 }}>how did it feel?</div>
            <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
              {FEELS_POST.map((f, i) => (
                <div key={i} onClick={() => setPostFeel(i)} style={{
                  flex: 1, fontSize: 8, padding: "5px 2px", textAlign: "center",
                  border: `2px solid ${postFeel === i ? "#e0709a" : "#f0b0d0"}`,
                  background: postFeel === i ? "#fce8f4" : "transparent", cursor: "pointer",
                }}>{f}</div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <PxBtn onClick={saveSession} style={{ flex: 1, fontSize: 6, background: "#60b870", borderColor: "#409050" }}>log session ♡</PxBtn>
              <GhostBtn onClick={resetSession} style={{ flex: 1, fontSize: 6 }}>skip</GhostBtn>
            </div>
          </div>
        )}
      </Card>

      {/* Session log */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#f0fdf6" accent="#98e0b8" shadow="#70c898">
          <CardLabel color="#309060">📋 session history</CardLabel>
          {sessions.length === 0 && <div style={{ fontSize: 10, color: "#70b070", padding: "10px 0" }}>No sessions yet — start your first focus block! ♡</div>}
          {sessions.slice(0, 10).map(s => {
            const great = s.postFeel.includes("productive") || s.postFeel.includes("zone")
            return (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "2px solid #d0f0e0" }}>
                <div style={{ width: 9, height: 9, borderRadius: "50%", background: great ? "#60b870" : "#f0c060", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: "#80304e" }}>{s.task}</div>
                  <div style={{ fontSize: 8, color: "#60a070", marginTop: 1 }}>{s.duration} min · {s.preMood} → {s.postFeel}</div>
                </div>
                <div style={{ fontSize: 8, color: "#90c0a0" }}>{new Date(s.ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>
              </div>
            )
          })}
        </Card>
      </div>
    </div>
  )
}
