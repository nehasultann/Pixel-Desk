export const inputStyle = {
  width: "100%",
  background: "#fff7fd",
  border: "3px solid #efacd1",
  fontSize: 24,
  color: "#7c3252",
  padding: "8px 10px",
  fontFamily: "VT323, monospace",
  outline: "none",
  marginBottom: 9,
  display: "block",
  boxShadow: "2px 2px 0 #ebb2d1",
}

export function PxInput({ style = {}, ...props }) {
  return (
    <input
      style={{ ...inputStyle, ...style }}
      {...props}
    />
  )
}

export function PxTextarea({ style = {}, ...props }) {
  return (
    <textarea
      style={{ ...inputStyle, resize: "none", lineHeight: 1.6, ...style }}
      {...props}
    />
  )
}

export function PxSelect({ children, style = {}, ...props }) {
  return (
    <select
      style={{ ...inputStyle, cursor: "pointer", ...style }}
      {...props}
    >
      {children}
    </select>
  )
}
