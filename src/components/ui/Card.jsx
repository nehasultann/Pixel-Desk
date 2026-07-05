export function Card({ children, accent = "#f0b0d0", bg = "#fdf4fa", shadow = "#e898c0", style = {} }) {
  return (
    <div style={{
      background: bg,
      border: `3px solid ${accent}`,
      padding: 14,
      position: "relative",
      boxShadow: "4px 4px 0 rgba(232, 152, 192, 0.65)",
      ...style,
    }}>
      {children}
    </div>
  )
}

export function CardLabel({ children, color = "#c0547e" }) {
  return (
    <div style={{
      fontFamily: "'Press Start 2P', monospace",
      fontSize: 7,
      color,
      letterSpacing: 1,
      textTransform: "uppercase",
      marginBottom: 10,
      display: "flex",
      alignItems: "center",
      gap: 6,
    }}>
      {children}
    </div>
  )
}
