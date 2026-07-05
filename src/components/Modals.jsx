import { Modal } from "./ui/Modal.jsx"
import { PxBtn, GhostBtn } from "./ui/Buttons.jsx"
import { PxInput, PxSelect } from "./ui/Input.jsx"
import { EVENT_COLORS } from "../utils/helpers.js"

// ─── ADD EVENT ────────────────────────────────────────────────────────────────
export function AddEventModal({ newEvent, setNewEvent, onAdd, onClose }) {
  return (
    <Modal title="add event 📅" onClose={onClose}>
      <PxInput
        value={newEvent.title}
        onChange={e => setNewEvent(v => ({ ...v, title: e.target.value }))}
        placeholder="event name"
        onKeyDown={e => e.key === "Enter" && onAdd()}
      />
      <PxInput
        type="date"
        value={newEvent.date}
        onChange={e => setNewEvent(v => ({ ...v, date: e.target.value }))}
      />
      <PxInput
        type="time"
        value={newEvent.time}
        onChange={e => setNewEvent(v => ({ ...v, time: e.target.value }))}
      />
      <PxSelect
        value={newEvent.type}
        onChange={e => setNewEvent(v => ({ ...v, type: e.target.value }))}
      >
        {Object.keys(EVENT_COLORS).map(k => <option key={k} value={k}>{k}</option>)}
      </PxSelect>
      <PxInput
        value={newEvent.duration}
        onChange={e => setNewEvent(v => ({ ...v, duration: e.target.value }))}
        placeholder="duration (e.g. 1 hr) — optional"
      />
      <div style={{ display: "flex", gap: 8 }}>
        <PxBtn onClick={onAdd} style={{ flex: 1, fontSize: 5 }}>add event</PxBtn>
        <GhostBtn onClick={onClose} style={{ flex: 1, fontSize: 5 }}>cancel</GhostBtn>
      </div>
    </Modal>
  )
}

// ─── ADD ALERT ────────────────────────────────────────────────────────────────
const ALERT_COLORS = ["#e0709a", "#6090d8", "#e0c060", "#70c880", "#a070d0", "#f09060"]

export function AddAlertModal({ newAlert, setNewAlert, onAdd, onClose }) {
  return (
    <Modal title="add reminder 🔔" onClose={onClose}>
      <PxInput
        value={newAlert.text}
        onChange={e => setNewAlert(v => ({ ...v, text: e.target.value }))}
        placeholder="reminder text"
        onKeyDown={e => e.key === "Enter" && onAdd()}
      />
      <PxInput
        value={newAlert.time}
        onChange={e => setNewAlert(v => ({ ...v, time: e.target.value }))}
        placeholder="time (e.g. 9:00am)"
      />
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 6 }}>colour:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ALERT_COLORS.map(c => (
            <div
              key={c}
              onClick={() => setNewAlert(v => ({ ...v, color: c }))}
              style={{
                width: 26, height: 26, background: c, cursor: "pointer",
                border: newAlert.color === c ? "3px solid #fff" : "3px solid transparent",
                boxShadow: newAlert.color === c ? `0 0 0 3px ${c}` : "none",
              }}
            />
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <PxBtn onClick={onAdd} style={{ flex: 1, fontSize: 5 }}>set reminder</PxBtn>
        <GhostBtn onClick={onClose} style={{ flex: 1, fontSize: 5 }}>cancel</GhostBtn>
      </div>
    </Modal>
  )
}
