export function Modal({ title, onClose, children, width = 400 }) {
  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(246, 197, 226, 0.58)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 8000,
        padding: 16,
      }}
    >
      <div style={{
        background: "linear-gradient(180deg, #fff8fd 0%, #fbe9f5 100%)",
        border: "3px solid #efacd1",
        padding: 22,
        width: "100%",
        maxWidth: width,
        position: "relative",
        boxShadow: "6px 6px 0 #dd90b7",
        maxHeight: "90vh",
        overflowY: "auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 8, color: "#b84f78" }}>
            {title}
          </span>
          <button
            onClick={onClose}
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 8,
              color: "#cf6794",
              background: "#ffeef8",
              border: "2px solid #efacd1",
              padding: "4px 6px",
              cursor: "pointer",
            }}
          >✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
