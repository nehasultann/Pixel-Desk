import { MOODS, MOOD_LABELS } from "../utils/helpers.js"

export function Topbar({ mood, moodStreak, onAddReminder, onOpenSearch, onOpenPalette }) {
  const today = new Date()
  const dateLabel = today.toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long"
  })

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "linear-gradient(180deg, #fff8fd 0%, #fce8f4 100%)",
      borderBottom: "3px solid #efacd1",
      padding: "10px 18px",
      position: "sticky", top: 0, zIndex: 100,
      height: 57,
      boxShadow: "0 3px 0 #ebb2d1",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="20" height="20" viewBox="0 0 10 10" style={{ imageRendering: "pixelated" }}>
          <rect x="1" y="1" width="3" height="2" fill="#e0709a" />
          <rect x="6" y="1" width="3" height="2" fill="#e0709a" />
          <rect x="0" y="3" width="10" height="4" fill="#e0709a" />
          <rect x="1" y="7" width="8" height="2" fill="#e0709a" />
          <rect x="2" y="9" width="6" height="1" fill="#e0709a" />
        </svg>
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 10, color: "#b84f78" }}>
          PixelDesk
        </span>
      </div>

      {/* Date */}
      <div style={{ fontSize: 12, color: "#a25879", letterSpacing: 0.5 }}>{dateLabel}</div>

      {/* Right side */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 18 }} title={MOOD_LABELS[mood]}>{MOODS[mood]}</span>
        <div style={{
          background: "#ffeef9", border: "3px solid #efacd1",
          padding: "5px 10px",
          fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: "#b84f78",
          boxShadow: "2px 2px 0 #ebb2d1",
        }}>
          streak: {moodStreak}d
        </div>
        <div className="pixel-icon-btn" onClick={onOpenSearch} title="Search everything (⌘/)">🔍</div>
        <div className="pixel-icon-btn" onClick={onOpenPalette} title="Command palette (⌘K)">⌨</div>
        <div className="pixel-icon-btn" onClick={onAddReminder} title="Add reminder">🔔</div>
      </div>
    </div>
  )
}
