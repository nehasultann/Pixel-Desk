import { PixelCat } from "./PixelCat.jsx"
import { PxBtn, GhostBtn } from "./ui/Buttons.jsx"

const NAV_ITEMS = [
  { id: "dashboard", label: "dashboard",    icon: "🏠" },
  { id: "calendar",  label: "calendar",     icon: "📅" },
  { id: "tasks",     label: "tasks",        icon: "✅" },
  { id: "kanban",    label: "kanban",       icon: "📋" },
  { id: "focus",     label: "focus",        icon: "⏱" },
  { id: "journal",   label: "journal",      icon: "📓" },
  { id: "habits",    label: "habits",       icon: "🌿" },
  { id: "goals",     label: "goals",        icon: "🎯" },
  { id: "budget",    label: "budget",       icon: "💰" },
  { id: "review",    label: "weekly review",icon: "📊" },
  { id: "pet",       label: "my pet",       icon: "🐱" },
  { id: "capsules",  label: "capsules",     icon: "💌" },
  { id: "world",     label: "pixel world",  icon: "🏡" },
  { id: "patterns",  label: "patterns",     icon: "✨" },
]

export function Sidebar({ page, setPage, pet, onFeed, onPet, showToast }) {
  const petMood = pet.joy < 30 ? "sad" : pet.energy < 25 ? "sleepy" : "happy"

  return (
    <div style={{
      width: 212,
      background: "linear-gradient(180deg, #fff6fc 0%, #f8deee 100%)",
      borderRight: "3px solid #efacd1",
      height: "100%",
      padding: "14px 10px",
      flexShrink: 0,
      display: "flex",
      flexDirection: "column",
      gap: 0,
      overflowX: "hidden",
      boxShadow: "3px 0 0 #ebb2d1",
    }}>
      {/* Pet preview card */}
      <div style={{
        textAlign: "center",
        marginBottom: 12,
        padding: "12px 8px",
        background: "#ffeef8",
        border: "3px solid #efacd1",
        boxShadow: "3px 3px 0 #ebb2d1",
      }}>
        <PixelCat size={76} mood={petMood} />
        <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: "#b84f78", marginTop: 6 }}>
          Mochi
        </div>
        <div style={{ fontSize: 11, color: "#b86285", marginTop: 3 }}>
          {petMood === "sad" ? "needs love 🥺" : petMood === "sleepy" ? "sleepy zzz" : "cozy & loved ♡"}
        </div>
        <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
          <PxBtn
            onClick={onFeed}
            style={{ flex: 1, fontSize: 5, padding: "5px 4px" }}
          >feed</PxBtn>
          <GhostBtn
            onClick={onPet}
            style={{ flex: 1, fontSize: 5, padding: "5px 4px" }}
          >pet</GhostBtn>
        </div>
      </div>

      {/* Stat bars */}
      <div style={{ padding: "0 4px", marginBottom: 12 }}>
        {[
          { label: "joy",    val: pet.joy,    color: "#e0709a" },
          { label: "hunger", val: pet.hunger, color: "#f0c060" },
          { label: "energy", val: pet.energy, color: "#90d898" },
        ].map(({ label, val, color }) => (
          <div key={label} style={{ marginBottom: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#a65f7f", marginBottom: 2 }}>
              <span>{label}</span><span>{val}%</span>
            </div>
            <div style={{ height: 8, background: "#ffd8ee", border: "2px solid #e99ac1" }}>
              <div style={{ height: "100%", width: `${val}%`, background: color, transition: "width .4s" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Nav */}
      <div style={{ display: "flex", flexDirection: "column", gap: 3, overflowY: "auto", paddingRight: 4, flex: 1 }}>
        {NAV_ITEMS.map((n) => (
          <div
            key={n.id}
            onClick={() => setPage(n.id)}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "9px 10px", cursor: "pointer",
              background: page === n.id ? "#ffeef8" : "rgba(255,255,255,0.25)",
              border: page === n.id ? "2px solid #efacd1" : "2px solid transparent",
              borderLeft: `4px solid ${page === n.id ? "#e0709a" : "#f3bfd9"}`,
              boxShadow: page === n.id ? "2px 2px 0 #ebb2d1" : "none",
            }}
          >
            <span style={{ fontSize: 14 }}>{n.icon}</span>
            <span style={{ fontSize: 11, color: page === n.id ? "#b84f78" : "#ab6a88", letterSpacing: 0.3 }}>{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
