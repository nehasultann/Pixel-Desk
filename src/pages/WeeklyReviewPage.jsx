import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { MOOD_LABELS, MOODS } from "../utils/helpers.js"

export function WeeklyReviewPage({ habits, notes, tasks, sessions, expenses, goals, mood, moodStreak, showToast }) {
  const [aiSummary, setAiSummary] = useState("")
  const [loading, setLoading]     = useState(false)
  const [weekOffset, setWeekOffset] = useState(0)

  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay() + 1 - weekOffset * 7)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)

  const fmt = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
  const weekLabel = weekOffset === 0 ? "this week" : weekOffset === 1 ? "last week" : `${weekOffset} weeks ago`

  // Metrics
  const habitDone = habits.length ? habits.reduce((a, h) => a + h.days.filter(Boolean).length, 0) : 0
  const habitTotal = habits.length * 7
  const habitPct = habitTotal ? Math.round(habitDone / habitTotal * 100) : 0

  const tasksDone = tasks.filter(t => t.done).length
  const tasksTotal = tasks.length

  const focusMin = sessions.reduce((a, s) => a + s.duration, 0)
  const focusHours = (focusMin / 60).toFixed(1)

  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0)
  const noteCount = notes.length

  const goalPcts = goals.map(g => Math.round(g.milestones.filter(m => m.done).length / g.milestones.length * 100))
  const avgGoalPct = goalPcts.length ? Math.round(goalPcts.reduce((a, b) => a + b, 0) / goalPcts.length) : 0

  const topHabit = habits.length ? habits.reduce((best, h) => h.days.filter(Boolean).length > (best?.days.filter(Boolean).length ?? -1) ? h : best, null) : null
  const topTagEntry = notes.length ? Object.entries(notes.reduce((acc, n) => { acc[n.tag] = (acc[n.tag] || 0) + 1; return acc }, {})).sort((a, b) => b[1] - a[1])[0] : null

  const generateAISummary = async () => {
    setLoading(true)
    setAiSummary("")
    try {
      const prompt = `You are PixelDesk's weekly review assistant. Write a warm, honest 3-sentence summary of this person's week. Reference their actual numbers. Sound like a friend who's been paying attention, not a report generator.

Data:
- Habits: ${habitDone}/${habitTotal} completed (${habitPct}%)
- Tasks: ${tasksDone}/${tasksTotal} done
- Focus time: ${focusHours} hours across ${sessions.length} sessions
- Notes logged: ${noteCount} thoughts (top tag: ${topTagEntry ? topTagEntry[0] : "none"})
- Money spent: ₹${totalSpent.toLocaleString()}
- Goals avg progress: ${avgGoalPct}%
- Mood: ${MOOD_LABELS[mood]} (${moodStreak} day streak)
- Best habit: ${topHabit?.name || "none"}

Write exactly 3 sentences. Be specific about their numbers. End with one gentle nudge for next week.`

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
      })
      const data = await res.json()
      setAiSummary(data.content?.find(b => b.type === "text")?.text || "Could not generate summary — try again.")
    } catch {
      setAiSummary("Couldn't reach Claude right now — but your numbers speak for themselves ♡")
    }
    setLoading(false)
  }

  const exportText = () => {
    const text = `PixelDesk Weekly Review — ${fmt(weekStart)} to ${fmt(weekEnd)}\n\nHabits: ${habitDone}/${habitTotal} (${habitPct}%)\nTasks: ${tasksDone}/${tasksTotal} done\nFocus: ${focusHours}h in ${sessions.length} sessions\nNotes: ${noteCount}\nSpent: ₹${totalSpent.toLocaleString()}\nGoals: ${avgGoalPct}% avg progress\nMood: ${MOOD_LABELS[mood]} (${moodStreak}d streak)\n\n${aiSummary ? "AI Summary:\n" + aiSummary : ""}`
    const blob = new Blob([text], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a"); a.href = url; a.download = `pixeldesk-review-${fmt(weekStart)}.txt`; a.click()
    showToast("Review exported!")
  }

  const METRICS = [
    { label: "habits done", value: `${habitDone}/${habitTotal}`, sub: `${habitPct}%`, good: habitPct >= 60, icon: "✅" },
    { label: "tasks completed", value: `${tasksDone}/${tasksTotal}`, sub: tasksTotal ? `${Math.round(tasksDone/tasksTotal*100)}%` : "—", good: tasksDone >= tasksTotal * 0.6, icon: "📋" },
    { label: "focus time", value: `${focusHours}h`, sub: `${sessions.length} sessions`, good: parseFloat(focusHours) >= 3, icon: "⏱" },
    { label: "thoughts logged", value: noteCount, sub: topTagEntry ? `top: ${topTagEntry[0]}` : "no tags", good: noteCount >= 3, icon: "💭" },
    { label: "mood streak", value: `${moodStreak}d`, sub: MOOD_LABELS[mood], good: moodStreak >= 5, icon: MOODS[mood] },
    { label: "money spent", value: `₹${totalSpent.toLocaleString()}`, sub: `${expenses.length} transactions`, good: totalSpent < 15000, icon: "💰" },
    { label: "goals progress", value: `${avgGoalPct}%`, sub: `${goals.length} goals`, good: avgGoalPct >= 50, icon: "🎯" },
    { label: "focus quality", value: sessions.length ? `${Math.round(sessions.filter(s => s.postFeel?.includes("productive") || s.postFeel?.includes("zone")).length / sessions.length * 100)}%` : "—", sub: "great sessions", good: true, icon: "🌸" },
  ]

  return (
    <div style={{ maxWidth: 720 }}>
      {/* Header + week nav */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 8, color: "#c0547e" }}>📊 {weekLabel}</span>
          <div style={{ fontSize: 10, color: "#c080a0", marginTop: 4 }}>{fmt(weekStart)} — {fmt(weekEnd)}</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <GhostBtn onClick={() => setWeekOffset(w => w + 1)} style={{ fontSize: 5 }}>‹ prev week</GhostBtn>
          {weekOffset > 0 && <GhostBtn onClick={() => setWeekOffset(0)} style={{ fontSize: 5 }}>this week</GhostBtn>}
        </div>
      </div>

      {/* Metric cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 14 }}>
        {METRICS.map(m => (
          <div key={m.label} style={{ background: m.good ? "#f0fdf6" : "#fdf4fa", border: `2px solid ${m.good ? "#90d0a8" : "#f0b0d0"}`, padding: "10px 12px" }}>
            <div style={{ fontSize: 16, marginBottom: 4 }}>{m.icon}</div>
            <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 9, color: m.good ? "#309060" : "#c0547e" }}>{m.value}</div>
            <div style={{ fontSize: 8, color: "#c080a0", marginTop: 3 }}>{m.label}</div>
            <div style={{ fontSize: 7, color: m.good ? "#50a070" : "#c080a0", marginTop: 2 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Habit breakdown */}
      <Card bg="#f0fdf6" accent="#98e0b8" shadow="#70c898" style={{ marginBottom: 12 }}>
        <CardLabel color="#309060">✅ habit breakdown</CardLabel>
        {habits.length === 0 && <div style={{ fontSize: 10, color: "#70b070" }}>No habits yet — add some in the Habits page!</div>}
        {habits.map(h => {
          const done = h.days.filter(Boolean).length
          const p = Math.round(done / 7 * 100)
          return (
            <div key={h.id} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#80304e", marginBottom: 3 }}>
                <span>{h.name}</span><span style={{ color: p >= 70 ? "#60b870" : p >= 40 ? "#e0a030" : "#e05060" }}>{done}/7 · {p}%</span>
              </div>
              <div style={{ height: 9, background: "#d8f0e0", border: "2px solid #90d0a8" }}>
                <div style={{ height: "100%", width: `${p}%`, background: p >= 70 ? "#60b870" : p >= 40 ? "#e0c060" : "#e0709a", transition: "width .4s" }} />
              </div>
            </div>
          )
        })}
      </Card>

      {/* Goals snapshot */}
      {goals.length > 0 && (
        <Card bg="#f8f0fd" accent="#ddb8f0" shadow="#c898e0" style={{ marginBottom: 12 }}>
          <CardLabel color="#8050c0">🎯 goals snapshot</CardLabel>
          {goals.map(g => {
            const p = Math.round(g.milestones.filter(m => m.done).length / g.milestones.length * 100)
            const dl = Math.max(0, Math.round((new Date(g.endDate) - new Date()) / (1000 * 60 * 60 * 24)))
            return (
              <div key={g.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#80304e", marginBottom: 3 }}>
                  <span>{g.name}</span><span style={{ color: "#c080a0" }}>{p}% · {dl}d left</span>
                </div>
                <div style={{ height: 9, background: "#ece8fc", border: "2px solid #c0a0e8" }}>
                  <div style={{ height: "100%", width: `${p}%`, background: "#a070d0", transition: "width .4s" }} />
                </div>
              </div>
            )
          })}
        </Card>
      )}

      {/* AI Summary */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <CardLabel>✨ ai weekly summary</CardLabel>
          <div style={{ display: "flex", gap: 6 }}>
            <PxBtn onClick={generateAISummary} disabled={loading} style={{ fontSize: 5, background: "#9070d0", borderColor: "#7050b0" }}>
              {loading ? "writing..." : "generate summary"}
            </PxBtn>
            {aiSummary && <GhostBtn onClick={exportText} style={{ fontSize: 5 }}>export</GhostBtn>}
          </div>
        </div>
        {!aiSummary && !loading && (
          <div style={{ fontSize: 10, color: "#c080a0", padding: "12px 0", lineHeight: 1.7 }}>
            Hit "generate summary" to get an AI-written overview of your week — personalized to your actual data. ♡
          </div>
        )}
        {loading && (
          <div style={{ fontSize: 10, color: "#a070d0", padding: "12px 0" }}>Reading your week... ♡</div>
        )}
        {aiSummary && (
          <div style={{ padding: "12px 14px", background: "#ece8fc", borderLeft: "4px solid #b090e0", fontSize: 11, color: "#50308a", lineHeight: 1.9 }}>
            {aiSummary}
          </div>
        )}
      </Card>

      {/* What went well / what to improve */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <Card bg="#f0fdf6" accent="#98e0b8" shadow="#70c898">
          <CardLabel color="#309060">🌸 went well</CardLabel>
          {[
            habitPct >= 70 && `Habits at ${habitPct}% — strong week`,
            tasksDone >= tasksTotal * 0.7 && `Crushed ${tasksDone} tasks`,
            parseFloat(focusHours) >= 5 && `${focusHours}h of deep focus`,
            moodStreak >= 7 && `${moodStreak}-day mood logging streak`,
            noteCount >= 5 && `${noteCount} thoughts captured`,
          ].filter(Boolean).map((item, i) => (
            <div key={i} style={{ fontSize: 9, color: "#205030", padding: "4px 0", borderBottom: "1px solid #d0f0e0" }}>✓ {item}</div>
          ))}
          {habitPct < 50 && tasksDone < 2 && <div style={{ fontSize: 9, color: "#70b070" }}>Keep going — every week is a fresh start ♡</div>}
        </Card>
        <Card bg="#fdf4fa" accent="#f0b0d0" shadow="#e898c0">
          <CardLabel>🎯 next week focus</CardLabel>
          {[
            habitPct < 60 && `Habits need attention — ${Math.round((habitTotal - habitDone) / habits.length || 0)} missed days avg`,
            tasksDone < tasksTotal * 0.5 && `${tasksTotal - tasksDone} tasks still pending`,
            parseFloat(focusHours) < 3 && "Try 3+ focus sessions next week",
            noteCount < 3 && "Journal more — even 1 thought/day helps",
            goals.some(g => !g.milestones.some(m => !m.done)) && "Check in on your goals",
          ].filter(Boolean).map((item, i) => (
            <div key={i} style={{ fontSize: 9, color: "#80304e", padding: "4px 0", borderBottom: "1px solid #fce0f0" }}>→ {item}</div>
          ))}
          {habitPct >= 80 && tasksDone >= tasksTotal * 0.8 && <div style={{ fontSize: 9, color: "#c0547e" }}>Excellent week — raise the bar a little! ✨</div>}
        </Card>
      </div>
    </div>
  )
}
