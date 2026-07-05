import { useState, useEffect, useCallback } from "react"

import { Topbar }   from "./components/Topbar.jsx"
import { Sidebar }  from "./components/Sidebar.jsx"
import { Toast }    from "./components/ui/Toast.jsx"
import { AddEventModal, AddAlertModal } from "./components/Modals.jsx"
import { CommandPalette }  from "./components/CommandPalette.jsx"
import { UniversalSearch } from "./components/UniversalSearch.jsx"

import { Dashboard }       from "./pages/Dashboard.jsx"
import { CalendarPage }    from "./pages/CalendarPage.jsx"
import { JournalPage }     from "./pages/JournalPage.jsx"
import { HabitsPage }      from "./pages/HabitsPage.jsx"
import { PetPage }         from "./pages/PetPage.jsx"
import { CapsulesPage }    from "./pages/CapsulesPage.jsx"
import { WorldPage }       from "./pages/WorldPage.jsx"
import { PatternsPage }    from "./pages/PatternsPage.jsx"
import { TasksPage }       from "./pages/TasksPage.jsx"
import { KanbanPage }      from "./pages/KanbanPage.jsx"
import { FocusPage }       from "./pages/FocusPage.jsx"
import { BudgetPage }      from "./pages/BudgetPage.jsx"
import { GoalsPage }       from "./pages/GoalsPage.jsx"
import { WeeklyReviewPage }from "./pages/WeeklyReviewPage.jsx"

import { save, load, clear }  from "./utils/storage.js"
import { api, normalizeTask, toTaskPayload } from "./utils/api.js"
import { MOODS, MOOD_LABELS } from "./utils/helpers.js"
import {
  INIT_EVENTS, INIT_HABITS, INIT_NOTES, INIT_CAPSULES, INIT_ALERTS,
  INIT_PET, INIT_MOOD, INIT_MOOD_STREAK,
  INIT_TASKS, INIT_SESSIONS, INIT_EXPENSES, INIT_GOALS, INIT_KANBAN,
} from "./utils/initialData.js"

const today    = new Date()
const todayStr = today.toISOString().slice(0, 10)
const MOOD_HISTORY = []

export default function App() {
  const [page, setPage] = useState("dashboard")

  // ── Core state ────────────────────────────────────────────────────────────
  const [selectedDate, setSelectedDate] = useState(todayStr)
  const [events,   setEvents]   = useState(() => load("events",   INIT_EVENTS))
  const [habits,   setHabits]   = useState(() => load("habits",   INIT_HABITS))
  const [notes,    setNotes]    = useState(() => load("notes",    INIT_NOTES))
  const [capsules, setCapsules] = useState(() => load("capsules", INIT_CAPSULES))
  const [alerts,   setAlerts]   = useState(() => load("alerts",   INIT_ALERTS))
  const [mood,     setMoodRaw]  = useState(() => load("mood",     INIT_MOOD))
  const [moodStreak, setMoodStreak] = useState(() => load("moodStreak", INIT_MOOD_STREAK))
  const [pet,      setPet]      = useState(() => load("pet",      INIT_PET))

  // ── New feature state ─────────────────────────────────────────────────────
  const [tasks,    setTasks]    = useState(() => [])
  const [sessions, setSessions] = useState(() => load("sessions", INIT_SESSIONS))
  const [expenses, setExpenses] = useState(() => load("expenses", INIT_EXPENSES))
  const [goals,    setGoals]    = useState(() => load("goals",    INIT_GOALS))
  const [kanban,   setKanban]   = useState(() => load("kanban",   INIT_KANBAN))

  // ── Backend auth/task state ──────────────────────────────────────────────
  const [authToken, setAuthToken] = useState(() => load("authToken", ""))
  const [authUser, setAuthUser] = useState(() => load("authUser", null))
  const [authBusy, setAuthBusy] = useState(false)
  const [tasksLoading, setTasksLoading] = useState(false)

  // ── UI state ──────────────────────────────────────────────────────────────
  const [showAddEvent,  setShowAddEvent]  = useState(false)
  const [showAddAlert,  setShowAddAlert]  = useState(false)
  const [showCmdPalette,setShowCmdPalette]= useState(false)
  const [showSearch,    setShowSearch]    = useState(false)
  const [newEvent,  setNewEvent]  = useState({ title:"", date:todayStr, time:"09:00", type:"personal", duration:"" })
  const [newAlert,  setNewAlert]  = useState({ text:"", time:"", color:"#e0709a" })
  const [toast,     setToast]     = useState(null)

  // ── Persist all state ─────────────────────────────────────────────────────
  useEffect(() => { save("events",    events)    }, [events])
  useEffect(() => { save("habits",    habits)    }, [habits])
  useEffect(() => { save("notes",     notes)     }, [notes])
  useEffect(() => { save("mood",      mood)      }, [mood])
  useEffect(() => { save("moodStreak",moodStreak)}, [moodStreak])
  useEffect(() => { save("pet",       pet)       }, [pet])
  useEffect(() => { save("capsules",  capsules)  }, [capsules])
  useEffect(() => { save("alerts",    alerts)    }, [alerts])
  useEffect(() => { save("sessions",  sessions)  }, [sessions])
  useEffect(() => { save("expenses",  expenses)  }, [expenses])
  useEffect(() => { save("goals",     goals)     }, [goals])
  useEffect(() => { save("kanban",    kanban)    }, [kanban])
  useEffect(() => { save("authToken", authToken) }, [authToken])
  useEffect(() => { save("authUser",  authUser)  }, [authUser])

  useEffect(() => {
    // Ensure old local mock tasks do not shadow backend data.
    clear("tasks")
  }, [])

  useEffect(() => {
    if (!authToken) {
      setTasks([])
      return
    }

    let active = true
    setTasksLoading(true)
    api.getTasks(authToken)
      .then((rows) => {
        if (!active) return
        setTasks(rows.map(normalizeTask))
      })
      .catch((err) => {
        if (!active) return
        showToast(`Task sync failed: ${err.message}`)
      })
      .finally(() => {
        if (!active) return
        setTasksLoading(false)
      })

    return () => { active = false }
  }, [authToken])

  // ── Keyboard shortcuts ────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      const meta = e.metaKey || e.ctrlKey
      if (meta && e.key === "k") { e.preventDefault(); setShowCmdPalette(p => !p) }
      if (meta && e.key === "j") { e.preventDefault(); setPage("journal") }
      if (meta && e.key === "t") { e.preventDefault(); setPage("tasks") }
      if (meta && e.key === "f") { e.preventDefault(); setPage("focus") }
      if (meta && e.key === "e") { e.preventDefault(); setShowAddEvent(true) }
      if (meta && e.key === "g") { e.preventDefault(); setPage("goals") }
      if (meta && e.key === "b") { e.preventDefault(); setPage("budget") }
      if (meta && e.key === "r") { e.preventDefault(); setPage("review") }
      if (meta && e.key === "/") { e.preventDefault(); setShowSearch(p => !p) }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  // ── Toast helper ──────────────────────────────────────────────────────────
  const showToast = useCallback((msg) => {
    setToast(msg); setTimeout(() => setToast(null), 2600)
  }, [])

  const handleLogin = useCallback(async ({ email, password }) => {
    setAuthBusy(true)
    try {
      const result = await api.login({ email, password })
      setAuthToken(result.token)
      setAuthUser(result.user)
      showToast("Signed in")
      setPage("tasks")
    } catch (err) {
      showToast(`Login failed: ${err.message}`)
      throw err
    } finally {
      setAuthBusy(false)
    }
  }, [showToast])

  const handleRegister = useCallback(async ({ name, email, password }) => {
    setAuthBusy(true)
    try {
      const result = await api.register({ name, email, password })
      setAuthToken(result.token)
      setAuthUser(result.user)
      showToast("Account created")
      setPage("tasks")
    } catch (err) {
      showToast(`Signup failed: ${err.message}`)
      throw err
    } finally {
      setAuthBusy(false)
    }
  }, [showToast])

  const handleLogout = useCallback(() => {
    setAuthToken("")
    setAuthUser(null)
    setTasks([])
    clear("authToken")
    clear("authUser")
    showToast("Signed out")
  }, [showToast])

  const createTask = useCallback(async ({ text, priority, due }) => {
    try {
      const created = await api.createTask(authToken, toTaskPayload({ text, priority, due, done: false }))
      setTasks((prev) => [normalizeTask(created), ...prev])
      showToast("Task added")
    } catch (err) {
      showToast(`Failed to add task: ${err.message}`)
      throw err
    }
  }, [authToken, showToast])

  const toggleTask = useCallback(async (task) => {
    try {
      const updated = await api.updateTask(authToken, task.id, { status: task.done ? "todo" : "done" })
      setTasks((prev) => prev.map((t) => t.id === task.id ? normalizeTask(updated) : t))
    } catch (err) {
      showToast(`Failed to update task: ${err.message}`)
      throw err
    }
  }, [authToken, showToast])

  const deleteTask = useCallback(async (id) => {
    try {
      await api.deleteTask(authToken, id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
      showToast("Task removed")
    } catch (err) {
      showToast(`Failed to remove task: ${err.message}`)
      throw err
    }
  }, [authToken, showToast])

  const clearCompletedTasks = useCallback(async () => {
    try {
      const completed = tasks.filter((t) => t.done)
      for (const t of completed) {
        await api.deleteTask(authToken, t.id)
      }
      setTasks((prev) => prev.filter((t) => !t.done))
      showToast("Cleared completed tasks")
    } catch (err) {
      showToast(`Failed to clear completed tasks: ${err.message}`)
      throw err
    }
  }, [authToken, tasks, showToast])

  // ── Handlers ──────────────────────────────────────────────────────────────
  const setMood = (val) => { setMoodRaw(val); setMoodStreak(s => s + 1); showToast(`Mood: ${MOOD_LABELS[val]}! ♡`) }
  const feedPet = () => { setPet(p => ({ ...p, hunger: Math.max(0,p.hunger-25), joy: Math.min(100,p.joy+10) })); showToast("Mochi says yum! ♡") }
  const petPet  = () => { setPet(p => ({ ...p, joy: Math.min(100,p.joy+15) })); showToast("Purr purr... ♡") }

  const snoozeAlert  = (id) => { setAlerts(as => as.map(a => a.id===id?{...a,snoozed:true}:a)); setTimeout(()=>setAlerts(as=>as.map(a=>a.id===id?{...a,snoozed:false}:a)),5000); showToast("Snoozed 5 min 💤") }
  const dismissAlert = (id) => { setAlerts(as => as.filter(a => a.id !== id)); showToast("Dismissed!") }
  const addAlert = () => {
    if (!newAlert.text.trim()) return
    setAlerts(as => [...as, { ...newAlert, id: Date.now(), snoozed: false }])
    setNewAlert({ text:"", time:"", color:"#e0709a" }); setShowAddAlert(false); showToast("Reminder set!")
  }
  const addEvent = () => {
    if (!newEvent.title.trim()) return
    setEvents(ev => [...ev, { ...newEvent, id: Date.now() }])
    setShowAddEvent(false); setNewEvent({ title:"", date:selectedDate, time:"09:00", type:"personal", duration:"" }); showToast("Event added!")
  }

  const handlePaletteAction = (action) => {
    if (action === "addEvent")   setShowAddEvent(true)
    if (action === "addTask")    setPage("tasks")
    if (action === "addCapsule") setPage("capsules")
    if (action === "addAlert")   setShowAddAlert(true)
  }

  // ── Shared props bundles ──────────────────────────────────────────────────
  const common = { showToast, setPage }

  useEffect(() => { document.title = `PixelDesk ♡ — ${page}` }, [page])

  return (
    <div className="pixel-shell" style={{ display:"flex", flexDirection:"column", height:"100vh", overflow:"hidden" }}>
      <Topbar mood={mood} moodStreak={moodStreak} onAddReminder={() => setShowAddAlert(true)}
        onOpenSearch={() => setShowSearch(true)} onOpenPalette={() => setShowCmdPalette(true)} />

      <div style={{ display:"flex", flex:1, overflow:"hidden", position: "relative", zIndex: 1 }}>
        <Sidebar page={page} setPage={setPage} pet={pet} onFeed={feedPet} onPet={petPet} showToast={showToast} />

        <div className="pixel-main-panel" style={{ flex:1, overflowY:"auto", padding:16 }}>
          {page==="dashboard"  && <Dashboard events={events} habits={habits} notes={notes} mood={mood} setMood={setMood} alerts={alerts} snoozeAlert={snoozeAlert} dismissAlert={dismissAlert} todayStr={todayStr} tasks={tasks} goals={goals} {...common} setShowAddEvent={setShowAddEvent} setShowAddAlert={setShowAddAlert} />}
          {page==="calendar"   && <CalendarPage events={events} setEvents={setEvents} selectedDate={selectedDate} setSelectedDate={setSelectedDate} setShowAddEvent={setShowAddEvent} setNewEvent={setNewEvent} {...common} />}
          {page==="tasks"      && (
            <TasksPage
              tasks={tasks}
              loading={tasksLoading}
              authBusy={authBusy}
              isAuthenticated={Boolean(authToken)}
              authUser={authUser}
              onLogin={handleLogin}
              onRegister={handleRegister}
              onLogout={handleLogout}
              onCreateTask={createTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onClearCompleted={clearCompletedTasks}
              {...common}
            />
          )}
          {page==="kanban"     && <KanbanPage kanban={kanban} setKanban={setKanban} {...common} />}
          {page==="focus"      && <FocusPage tasks={tasks} sessions={sessions} setSessions={setSessions} {...common} />}
          {page==="journal"    && <JournalPage notes={notes} setNotes={setNotes} {...common} />}
          {page==="habits"     && <HabitsPage habits={habits} setHabits={setHabits} {...common} />}
          {page==="goals"      && <GoalsPage goals={goals} setGoals={setGoals} {...common} />}
          {page==="budget"     && <BudgetPage expenses={expenses} setExpenses={setExpenses} mood={mood} {...common} />}
          {page==="review"     && <WeeklyReviewPage habits={habits} notes={notes} tasks={tasks} sessions={sessions} expenses={expenses} goals={goals} mood={mood} moodStreak={moodStreak} {...common} />}
          {page==="pet"        && <PetPage pet={pet} setPet={setPet} {...common} />}
          {page==="capsules"   && <CapsulesPage capsules={capsules} setCapsules={setCapsules} {...common} />}
          {page==="world"      && <WorldPage {...common} />}
          {page==="patterns"   && <PatternsPage habits={habits} notes={notes} mood={mood} moodStreak={moodStreak} moodHistory={MOOD_HISTORY} />}
        </div>
      </div>

      {/* Global overlays */}
      {showAddEvent  && <AddEventModal newEvent={newEvent} setNewEvent={setNewEvent} onAdd={addEvent} onClose={() => setShowAddEvent(false)} />}
      {showAddAlert  && <AddAlertModal newAlert={newAlert} setNewAlert={setNewAlert} onAdd={addAlert} onClose={() => setShowAddAlert(false)} />}
      {showCmdPalette && <CommandPalette open={showCmdPalette} onClose={() => setShowCmdPalette(false)} setPage={setPage} onAction={handlePaletteAction} />}
      {showSearch    && <UniversalSearch open={showSearch} onClose={() => setShowSearch(false)} events={events} tasks={tasks} notes={notes} habits={habits} goals={goals} capsules={capsules} expenses={expenses} sessions={sessions} setPage={setPage} />}
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
