import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxInput, PxSelect } from "../components/ui/Input.jsx"

const PRIORITIES = { high: { label: "high", border: "#e05060", color: "#a03040", bg: "#fde8ec" }, med: { label: "med", border: "#e0a030", color: "#805010", bg: "#fdf4e0" }, low: { label: "low", border: "#70b870", color: "#205030", bg: "#e8faec" } }

export function TasksPage({
  tasks,
  loading,
  authBusy,
  isAuthenticated,
  authUser,
  onLogin,
  onRegister,
  onLogout,
  onCreateTask,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
}) {
  const [newText, setNewText]       = useState("")
  const [newPri, setNewPri]         = useState("med")
  const [newDue, setNewDue]         = useState("")
  const [filter, setFilter]         = useState("open")
  const [sortBy, setSortBy]         = useState("priority")
  const [search, setSearch]         = useState("")
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPass, setLoginPass]   = useState("")
  const [regName, setRegName]       = useState("")
  const [regEmail, setRegEmail]     = useState("")
  const [regPass, setRegPass]       = useState("")
  const [submitting, setSubmitting] = useState(false)

  const addTask = async () => {
    if (!newText.trim()) return
    try {
      await onCreateTask({ text: newText.trim(), priority: newPri, due: newDue })
      setNewText("")
      setNewDue("")
    } catch {
      // Error toast is shown by parent.
    }
  }

  const toggle = async (task) => {
    try {
      await onToggleTask(task)
    } catch {
      // Error toast is shown by parent.
    }
  }

  const remove = async (id) => {
    try {
      await onDeleteTask(id)
    } catch {
      // Error toast is shown by parent.
    }
  }

  const submitLogin = async () => {
    setSubmitting(true)
    try {
      await onLogin({ email: loginEmail.trim(), password: loginPass })
      setLoginPass("")
    } catch {
      // Error toast is shown by parent.
    } finally {
      setSubmitting(false)
    }
  }

  const submitRegister = async () => {
    setSubmitting(true)
    try {
      await onRegister({ name: regName.trim(), email: regEmail.trim(), password: regPass })
      setRegPass("")
    } catch {
      // Error toast is shown by parent.
    } finally {
      setSubmitting(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div style={{ maxWidth: 760, display: "grid", gap: 12 }}>
        <Card>
          <CardLabel>🔐 task cloud sync</CardLabel>
          <div style={{ fontSize: 12, color: "#8b4e68", lineHeight: 1.5 }}>
            Sign in to use PostgreSQL-backed tasks. No local dummy tasks are used.
          </div>
        </Card>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
          <Card>
            <CardLabel>login</CardLabel>
            <PxInput value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="email" />
            <PxInput type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="password" />
            <PxBtn onClick={submitLogin} disabled={submitting || authBusy} style={{ fontSize: 5 }}>
              {submitting || authBusy ? "please wait..." : "sign in"}
            </PxBtn>
          </Card>

          <Card>
            <CardLabel>register</CardLabel>
            <PxInput value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="name" />
            <PxInput value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="email" />
            <PxInput type="password" value={regPass} onChange={(e) => setRegPass(e.target.value)} placeholder="password (min 8 chars)" />
            <PxBtn onClick={submitRegister} disabled={submitting || authBusy} style={{ fontSize: 5 }}>
              {submitting || authBusy ? "please wait..." : "create account"}
            </PxBtn>
          </Card>
        </div>
      </div>
    )
  }

  const priOrder = { high: 0, med: 1, low: 2 }
  let visible = tasks
    .filter(t => filter === "all" ? true : filter === "done" ? t.done : !t.done)
    .filter(t => search ? t.text.toLowerCase().includes(search.toLowerCase()) : true)
    .sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1
      if (sortBy === "priority") return priOrder[a.priority] - priOrder[b.priority]
      if (sortBy === "due") return (a.due || "9999") < (b.due || "9999") ? -1 : 1
      return b.createdAt - a.createdAt
    })

  const done = tasks.filter(t => t.done).length
  const total = tasks.length
  const overdue = tasks.filter(t => !t.done && t.due && new Date(t.due) < new Date()).length

  return (
    <div style={{ maxWidth: 720 }}>
      {/* Stats row */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {[
          { label: `${total - done} remaining`, c: "#e0709a", bg: "#fce8f4" },
          { label: `${done} completed`, c: "#60b870", bg: "#e8faec" },
          { label: `${overdue} overdue`, c: overdue > 0 ? "#e05060" : "#c0a0b0", bg: overdue > 0 ? "#fde8ec" : "#f5f0f5" },
          { label: `${tasks.filter(t => t.priority === "high" && !t.done).length} high priority`, c: "#e05060", bg: "#fde8ec" },
        ].map(p => (
          <div key={p.label} style={{ fontSize: 9, padding: "5px 10px", border: `2px solid ${p.c}`, color: p.c, background: p.bg }}>{p.label}</div>
        ))}
      </div>

      {/* Add task */}
      <Card>
        <CardLabel>✅ add task</CardLabel>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
          <PxInput value={newText} onChange={e => setNewText(e.target.value)} placeholder="what needs doing?" style={{ flex: 1, minWidth: 200, marginBottom: 0 }} onKeyDown={e => e.key === "Enter" && addTask()} />
          <PxSelect value={newPri} onChange={e => setNewPri(e.target.value)} style={{ width: 90, marginBottom: 0 }}>
            <option value="high">🔴 high</option>
            <option value="med">🟡 med</option>
            <option value="low">🟢 low</option>
          </PxSelect>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <PxInput type="date" value={newDue} onChange={e => setNewDue(e.target.value)} style={{ width: 150, marginBottom: 0 }} />
          <PxBtn onClick={addTask} style={{ fontSize: 5 }}>+ add task</PxBtn>
          <GhostBtn onClick={onLogout} style={{ fontSize: 5, marginLeft: "auto" }}>logout {authUser?.email ?? ""}</GhostBtn>
        </div>
      </Card>

      {/* Filters + sort */}
      <div style={{ margin: "10px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <PxInput value={search} onChange={e => setSearch(e.target.value)} placeholder="search tasks..." style={{ width: 180, marginBottom: 0 }} />
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {["open", "done", "all"].map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ fontSize: 8, padding: "4px 9px", border: `2px solid ${filter === f ? "#e0709a" : "#f0b0d0"}`, background: filter === f ? "#e0709a" : "transparent", color: filter === f ? "#fff" : "#c080a0", cursor: "pointer" }}>{f}</div>
          ))}
        </div>
        <PxSelect value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ marginBottom: 0, width: 130 }}>
          <option value="priority">sort: priority</option>
          <option value="due">sort: due date</option>
          <option value="newest">sort: newest</option>
        </PxSelect>
      </div>

      {/* Task list */}
      <Card>
        {loading && <div style={{ fontSize: 11, color: "#9e6780", marginBottom: 8 }}>loading tasks...</div>}
        {visible.length === 0 && (
          <div style={{ textAlign: "center", fontSize: 11, color: "#c080a0", padding: 20 }}>
            {tasks.length === 0 ? "No tasks yet — add one above! ♡" : "No tasks match these filters"}
          </div>
        )}
        {visible.map(t => {
          const p = PRIORITIES[t.priority]
          const isOverdue = t.due && !t.done && new Date(t.due) < new Date()
          return (
            <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 0", borderBottom: "2px solid #fce0f0" }}>
              <div onClick={() => toggle(t)} style={{ width: 20, height: 20, border: `3px solid ${t.done ? "#60b870" : "#e0709a"}`, background: t.done ? "#60b870" : "#fce8f4", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, color: "#fff", fontSize: 12 }}>{t.done ? "✓" : ""}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#80304e", textDecoration: t.done ? "line-through" : "none", opacity: t.done ? 0.5 : 1 }}>{t.text}</div>
                <div style={{ display: "flex", gap: 5, marginTop: 3, flexWrap: "wrap" }}>
                  {t.due && <span style={{ fontSize: 8, color: isOverdue ? "#e05060" : "#c080a0" }}>{isOverdue ? "⚠ overdue: " : "due: "}{t.due}</span>}
                </div>
              </div>
              <span style={{ fontSize: 7, padding: "2px 6px", border: `2px solid ${p.border}`, color: p.color, background: p.bg, flexShrink: 0 }}>{p.label}</span>
              <span onClick={() => remove(t.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 16, flexShrink: 0 }}>✕</span>
            </div>
          )
        })}
        {done > 0 && (
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
            <GhostBtn onClick={async () => { try { await onClearCompleted() } catch {} }} style={{ fontSize: 5 }}>clear {done} completed</GhostBtn>
          </div>
        )}
      </Card>

      {/* AI suggestion */}
      {tasks.filter(t => !t.done && t.priority === "high").length > 0 && (
        <div style={{ marginTop: 10 }}>
          <Card bg="#f8f0fd" accent="#ddb8f0" shadow="#c898e0">
            <CardLabel color="#8050c0">⚡ smart suggestion</CardLabel>
            <div style={{ fontSize: 10, color: "#6040a0", lineHeight: 1.7 }}>
              Your energy peaks in the morning. Schedule your <strong>{tasks.filter(t => !t.done && t.priority === "high")[0]?.text}</strong> before noon — that's when you focus best based on your patterns.
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
