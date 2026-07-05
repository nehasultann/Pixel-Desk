export function Toast({ msg, onClose }) {
  return (
    <div style={{
      position: "fixed",
      bottom: 24, right: 24,
      background: "linear-gradient(180deg, #fff4fb 0%, #fddfed 100%)",
      border: "3px solid #e0709a",
      padding: "12px 18px",
      zIndex: 9999,
      fontFamily: "'Press Start 2P', monospace",
      fontSize: 7,
      color: "#c0507a",
      boxShadow: "5px 5px 0 #dc8eb4",
      display: "flex", alignItems: "center", gap: 12,
      maxWidth: 320,
    }}>
      ♡ {msg}
      <span onClick={onClose} style={{ cursor: "pointer", color: "#e0709a", flexShrink: 0 }}>✕</span>
    </div>
  )
}
