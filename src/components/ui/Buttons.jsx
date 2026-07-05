import { useState } from "react"

export function PxBtn({ children, onClick, color = "#e0709a", border = "#c0507a", style = {}, disabled = false }) {
  const [hover, setHover] = useState(false)
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: 6,
        border: `3px solid ${border}`,
        background: hover ? "#c95d87" : color,
        color: "#fff",
        padding: "8px 12px",
        cursor: disabled ? "not-allowed" : "pointer",
        letterSpacing: 1,
        opacity: disabled ? 0.5 : 1,
        boxShadow: hover ? "1px 1px 0 #b64c74" : "3px 3px 0 #d88aaf",
        transform: hover ? "translate(1px, 1px)" : "translate(0, 0)",
        ...style,
      }}
    >
      {children}
    </button>
  )
}

export function GhostBtn({ children, onClick, color = "#c0547e", border = "#f0a8cc", style = {} }) {
  const [hover, setHover] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: 6,
        border: `3px solid ${border}`,
        background: hover ? "#fff0fa" : "rgba(255,255,255,0.3)",
        color,
        padding: "8px 12px",
        cursor: "pointer",
        letterSpacing: 1,
        boxShadow: hover ? "1px 1px 0 #dda5c2" : "3px 3px 0 #f0c8de",
        transform: hover ? "translate(1px, 1px)" : "translate(0, 0)",
        ...style,
      }}
    >
      {children}
    </button>
  )
}
