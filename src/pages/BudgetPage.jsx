import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxInput, PxSelect } from "../components/ui/Input.jsx"

const CATS = [
  { id: "food",      label: "food",        color: "#e0709a", budget: 5000 },
  { id: "transport", label: "transport",   color: "#6090d8", budget: 2000 },
  { id: "fun",       label: "fun",         color: "#a070d0", budget: 3000 },
  { id: "subs",      label: "subscriptions", color: "#f0c060", budget: 1500 },
  { id: "shopping",  label: "shopping",    color: "#70c880", budget: 4000 },
  { id: "other",     label: "other",       color: "#c0a080", budget: 2000 },
]

export function BudgetPage({ expenses, setExpenses, mood, showToast }) {
  const [name, setName]     = useState("")
  const [amount, setAmount] = useState("")
  const [cat, setCat]       = useState("food")
  const [filterCat, setFilterCat] = useState("all")
  const [budgets, setBudgets] = useState(CATS.reduce((a, c) => ({ ...a, [c.id]: c.budget }), {}))
  const [editBudget, setEditBudget] = useState(null)

  const MOOD_LABELS = { "😴": "tired", "🌧": "cloudy", "😐": "okay", "🌸": "cozy", "✨": "amazing" }
  const MOODS = ["😴", "🌧", "😐", "🌸", "✨"]
  const currentMoodEmoji = MOODS[mood] || "😐"

  const addExpense = () => {
    if (!name.trim() || !amount || isNaN(parseFloat(amount))) return
    setExpenses(es => [{ id: Date.now(), name: name.trim(), amount: parseFloat(amount), cat, mood: currentMoodEmoji, ts: Date.now() }, ...es])
    setName(""); setAmount(""); showToast(`₹${amount} logged!`)
  }

  const deleteExpense = (id) => { setExpenses(es => es.filter(e => e.id !== id)); showToast("Removed") }

  const spentByCat = CATS.reduce((acc, c) => {
    acc[c.id] = expenses.filter(e => e.cat === c.id).reduce((s, e) => s + e.amount, 0)
    return acc
  }, {})

  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0)
  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0)

  // Mood correlation
  const moodSpend = {}
  expenses.forEach(e => {
    if (!moodSpend[e.mood]) moodSpend[e.mood] = { total: 0, count: 0 }
    moodSpend[e.mood].total += e.amount
    moodSpend[e.mood].count++
  })
  const topMoodSpend = Object.entries(moodSpend).sort((a, b) => b[1].total - a[1].total)[0]

  const visible = expenses.filter(e => filterCat === "all" || e.cat === filterCat)

  // Export CSV
  const exportCSV = () => {
    const rows = [["name", "amount", "category", "mood", "date"]]
    expenses.forEach(e => rows.push([e.name, e.amount, e.cat, e.mood, new Date(e.ts).toLocaleDateString()]))
    const csv = rows.map(r => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a"); a.href = url; a.download = "pixeldesk-expenses.csv"; a.click()
    showToast("CSV exported!")
  }

  return (
    <div style={{ maxWidth: 720 }}>
      {/* Summary pills */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        <div style={{ fontSize: 9, padding: "5px 10px", border: "2px solid #e0709a", color: "#a0407a", background: "#fce8f4" }}>spent: ₹{totalSpent.toLocaleString()}</div>
        <div style={{ fontSize: 9, padding: "5px 10px", border: `2px solid ${totalSpent > totalBudget ? "#e05060" : "#60b870"}`, color: totalSpent > totalBudget ? "#a03040" : "#205030", background: totalSpent > totalBudget ? "#fde8ec" : "#e8faec" }}>budget: ₹{totalBudget.toLocaleString()}</div>
        <div style={{ fontSize: 9, padding: "5px 10px", border: `2px solid ${totalSpent > totalBudget ? "#e05060" : "#6090d8"}`, color: totalSpent > totalBudget ? "#e05060" : "#204080", background: "#e8eefa" }}>{totalSpent > totalBudget ? `over by ₹${(totalSpent - totalBudget).toLocaleString()}` : `₹${(totalBudget - totalSpent).toLocaleString()} remaining`}</div>
        <div style={{ fontSize: 9, padding: "5px 10px", border: "2px solid #a070d0", color: "#6030a0", background: "#f4eafd" }}>{expenses.length} transactions</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        {/* Add expense */}
        <Card>
          <CardLabel>💰 log expense</CardLabel>
          <PxInput value={name} onChange={e => setName(e.target.value)} placeholder="what did you spend on?" onKeyDown={e => e.key === "Enter" && addExpense()} />
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            <PxInput value={amount} onChange={e => setAmount(e.target.value)} placeholder="₹ amount" type="number" style={{ flex: 1, marginBottom: 0 }} />
            <PxSelect value={cat} onChange={e => setCat(e.target.value)} style={{ marginBottom: 0 }}>
              {CATS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </PxSelect>
          </div>
          <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 8 }}>logging with mood: {currentMoodEmoji} {MOOD_LABELS[currentMoodEmoji]}</div>
          <PxBtn onClick={addExpense} style={{ width: "100%", fontSize: 5 }}>add expense</PxBtn>
        </Card>

        {/* Mood insight */}
        <Card bg="#f8f0fd" accent="#ddb8f0" shadow="#c898e0">
          <CardLabel color="#8050c0">🧠 mood × money insight</CardLabel>
          {topMoodSpend ? (
            <>
              <div style={{ fontSize: 10, color: "#6040a0", lineHeight: 1.7, marginBottom: 8 }}>
                You spend the most when you're feeling <strong>{topMoodSpend[0]}</strong> — ₹{Math.round(topMoodSpend[1].total / topMoodSpend[1].count).toLocaleString()} on average per transaction in that state.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {Object.entries(moodSpend).map(([emoji, data]) => (
                  <div key={emoji} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 14, flexShrink: 0 }}>{emoji}</span>
                    <div style={{ flex: 1, height: 8, background: "#fce8f4", border: "2px solid #f0b0d0" }}>
                      <div style={{ height: "100%", width: `${Math.min(100, Math.round(data.total / (topMoodSpend[1].total || 1) * 100))}%`, background: "#e0709a" }} />
                    </div>
                    <span style={{ fontSize: 9, color: "#c080a0", minWidth: 60, textAlign: "right" }}>₹{data.total.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ fontSize: 10, color: "#b090d0" }}>Log a few expenses to see your mood spending patterns ♡</div>
          )}
        </Card>
      </div>

      {/* Budget bars */}
      <Card bg="#fdfaf0" accent="#e8d898" shadow="#d0c070">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <CardLabel color="#907020">📊 budget breakdown</CardLabel>
          <GhostBtn onClick={exportCSV} style={{ fontSize: 5 }}>export CSV</GhostBtn>
        </div>
        {CATS.map(c => {
          const spent = spentByCat[c.id] || 0
          const budget = budgets[c.id]
          const pct = Math.min(100, Math.round(spent / budget * 100))
          const over = spent > budget
          return (
            <div key={c.id} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#80304e", marginBottom: 3 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 8, height: 8, background: c.color, display: "inline-block" }} />
                  {c.label}
                </span>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ color: over ? "#e05060" : "#80304e" }}>₹{spent.toLocaleString()}</span>
                  <span style={{ color: "#c0a0b0" }}>/ ₹{budget.toLocaleString()}</span>
                  {editBudget === c.id ? (
                    <input type="number" defaultValue={budget} style={{ width: 70, fontSize: 9, border: "2px solid #f0b0d0", padding: "1px 4px", background: "#fff8fc", color: "#80304e" }}
                      onBlur={e => { setBudgets(b => ({ ...b, [c.id]: parseFloat(e.target.value) || budget })); setEditBudget(null); showToast("Budget updated!") }}
                      autoFocus />
                  ) : (
                    <span onClick={() => setEditBudget(c.id)} style={{ cursor: "pointer", color: "#c0a0b0", fontSize: 8 }}>✎</span>
                  )}
                </div>
              </div>
              <div style={{ height: 11, background: "#fce8f4", border: "2px solid #f0b0d0" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: over ? "#e05060" : c.color, transition: "width .4s" }} />
              </div>
            </div>
          )
        })}
      </Card>

      {/* Transaction list */}
      <div style={{ marginTop: 12 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <CardLabel>🧾 transactions ({visible.length})</CardLabel>
            <div style={{ display: "flex", gap: 4 }}>
              {["all", ...CATS.map(c => c.id)].map(f => (
                <div key={f} onClick={() => setFilterCat(f)} style={{ fontSize: 7, padding: "3px 7px", border: "2px solid #f0b0d0", background: filterCat === f ? "#fce8f4" : "transparent", color: filterCat === f ? "#c0547e" : "#c080a0", cursor: "pointer" }}>{f}</div>
              ))}
            </div>
          </div>
          {visible.length === 0 && <div style={{ fontSize: 10, color: "#c080a0", padding: 14, textAlign: "center" }}>No expenses yet — log one above! ♡</div>}
          {visible.map(e => {
            const catInfo = CATS.find(c => c.id === e.cat)
            return (
              <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "2px solid #fce0f0" }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>{e.mood}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: "#80304e" }}>{e.name}</div>
                  <div style={{ fontSize: 8, color: "#c080a0", marginTop: 1 }}>{catInfo?.label} · {new Date(e.ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>
                </div>
                <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 9, color: "#80304e" }}>₹{e.amount.toLocaleString()}</div>
                <span onClick={() => deleteExpense(e.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 14 }}>✕</span>
              </div>
            )
          })}
        </Card>
      </div>
    </div>
  )
}
