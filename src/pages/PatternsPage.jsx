import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn } from "../components/ui/Buttons.jsx"
import { PxTextarea } from "../components/ui/Input.jsx"
import { MOOD_LABELS, MOOD_COLORS, MOODS, DAYS_SHORT } from "../utils/helpers.js"

export function PatternsPage({ habits, notes, mood, moodStreak, moodHistory }) {
  const [question, setQuestion]     = useState("")
  const [answer, setAnswer]         = useState("")
  const [loading, setLoading]       = useState(false)

  const askPattern = async () => {
    if (!question.trim()) return
    setLoading(true)
    setAnswer("")
    try {
      const habitSummary = habits.map(h =>
        `${h.name}: ${h.days.filter(Boolean).length}/7 days`
      ).join(", ")

      const noteSample = notes.slice(0, 5).map(n => `[${n.tag}] ${n.text}`).join("; ")

      const prompt = `You are a gentle, warm pattern-recognition companion inside a personal productivity app called PixelDesk. You have access to this user's real data:

- Current mood: ${MOOD_LABELS[mood]} (${mood}/4 scale)
- Mood streak: ${moodStreak} consecutive days logged
- Habits this week: ${habitSummary || "none yet"}
- Recent thoughts/notes: ${noteSample || "none yet"}

The user asks: "${question}"

Reply in 2–3 warm, specific sentences. Reference their actual data where possible. Sound like a caring friend who's been quietly paying attention — not a wellness app. Be encouraging and gentle. Use simple language, no jargon.`

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      })
      const data = await res.json()
      const text = data.content?.find(b => b.type === "text")?.text
        || "Hmm, I'm still getting to know your patterns. Keep logging and I'll catch them! ♡"
      setAnswer(text)
    } catch {
      setAnswer("Something went quiet on my end — try again in a moment? ♡")
    }
    setLoading(false)
  }

  // Built-in pattern insights from real data
  const buildInsights = () => {
    const insights = []
    const bestHabit = habits.reduce((best, h) => {
      const done = h.days.filter(Boolean).length
      return done > (best?.done ?? -1) ? { name: h.name, done } : best
    }, null)
    const worstHabit = habits.reduce((worst, h) => {
      const done = h.days.filter(Boolean).length
      return done < (worst?.done ?? 8) ? { name: h.name, done } : worst
    }, null)

    if (bestHabit) insights.push({ q: "What's my strongest habit?", a: `Your best habit this week is "${bestHabit.name}" at ${bestHabit.done}/7 days. That kind of consistency is what real change is made of. ♡` })
    if (worstHabit && worstHabit.done < 3) insights.push({ q: "Where do I need the most support?", a: `"${worstHabit.name}" has only been done ${worstHabit.done} day${worstHabit.done !== 1 ? "s" : ""} this week. No judgment — just a gentle nudge to start small tomorrow.` })
    if (notes.length > 0) {
      const topTag = Object.entries(notes.reduce((acc, n) => { acc[n.tag] = (acc[n.tag] || 0) + 1; return acc }, {})).sort((a,b) => b[1]-a[1])[0]
      if (topTag) insights.push({ q: "What's on my mind most?", a: `Your most common thought tag is "${topTag[0]}" (${topTag[1]} notes). That's what's living rent-free in your head right now — maybe worth exploring? ✨` })
    }
    insights.push({ q: "How am I doing overall?", a: `You've logged your mood for ${moodStreak} days in a row — that's real self-awareness. You're currently feeling ${MOOD_LABELS[mood]}, which is completely valid wherever you are today.` })
    return insights
  }

  const insights = buildInsights()

  return (
    <div style={{ maxWidth: 620 }}>
      {/* Built-in insights */}
      <Card bg="#f4f0fd" accent="#c0a0e8" shadow="#a880d0">
        <CardLabel color="#6040b0">✨ pattern whisperer</CardLabel>
        <div style={{ fontSize: 10, color: "#8060c0", lineHeight: 1.7, marginBottom: 14 }}>
          I read across all your data and surface quiet patterns you might not notice yourself.
        </div>
        {insights.map((ins, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 9, color: "#7050b0", padding: "6px 10px", background: "#ece8fc", borderLeft: "4px solid #b090e0", marginBottom: 4, lineHeight: 1.5 }}>
              {ins.q}
            </div>
            <div style={{ fontSize: 10, color: "#50308a", padding: "8px 10px", background: "#f4f0fd", borderLeft: "4px solid #c0a0e8", lineHeight: 1.6 }}>
              {ins.a}
            </div>
          </div>
        ))}
      </Card>

      {/* Ask AI */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#f4f0fd" accent="#c0a0e8" shadow="#a880d0">
          <CardLabel color="#6040b0">🤖 ask a question</CardLabel>
          <PxTextarea
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="what patterns do you see in my mood this month?"
            rows={3}
            onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) askPattern() }}
          />
          <PxBtn
            onClick={askPattern}
            disabled={loading}
            style={{ fontSize: 5, background: "#9070d0", borderColor: "#7050b0" }}
          >
            {loading ? "thinking..." : "ask ✨"}
          </PxBtn>
          <div style={{ fontSize: 8, color: "#b090d0", marginTop: 6 }}>powered by Claude AI · ctrl+enter to send</div>
          {answer && (
            <div style={{
              marginTop: 12, padding: "12px 14px",
              background: "#ece8fc", borderLeft: "4px solid #b090e0",
              fontSize: 10, color: "#50308a", lineHeight: 1.8,
            }}>
              {answer}
            </div>
          )}
        </Card>
      </div>

      {/* Mood weather map */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#fdf4fa" accent="#f0b0d0" shadow="#e898c0">
          <CardLabel>🌦 emotional weather — last 3 weeks</CardLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 6 }}>
            {DAYS_SHORT.map((d, i) => (
              <div key={i} style={{ textAlign: "center", fontFamily: "'Press Start 2P', monospace", fontSize: 5, color: "#d898b8" }}>{d}</div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
            {moodHistory.map((m, i) => (
              <div key={i} title={MOOD_LABELS[m]} style={{ height: 22, background: MOOD_COLORS[m], cursor: "default" }} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
            {MOODS.map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 12, height: 12, background: MOOD_COLORS[i] }} />
                <span style={{ fontSize: 9, color: "#c080a0" }}>{m} {MOOD_LABELS[i]}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Life replay */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#fdf4f0" accent="#f0c0a8" shadow="#e0a080">
          <CardLabel color="#c06030">🎬 life replay — this week</CardLabel>
          <div style={{ background: "#fef8e0", border: "2px solid #d8c060", padding: 12, fontSize: 10, color: "#504010", lineHeight: 1.8, marginBottom: 10 }}>
            {[
              notes.length > 0 && notes[0].text,
              habits.filter(h => h.days.filter(Boolean).length >= 3).map(h => h.name).slice(0, 2).join(" · "),
              `feeling ${MOOD_LABELS[mood]} today`,
            ].filter(Boolean).join(" · ")}
          </div>
          <div style={{ fontSize: 9, color: "#b09060", marginBottom: 10, lineHeight: 1.5 }}>
            {notes.length} thoughts · {habits.filter(h => h.days.some(Boolean)).length} habits active · {moodStreak} day mood streak
          </div>
          <div style={{ fontSize: 9, color: "#c09050", fontStyle: "italic" }}>
            Full video replay coming in a future update ♡
          </div>
        </Card>
      </div>
    </div>
  )
}
