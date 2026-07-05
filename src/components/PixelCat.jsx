export function PixelCat({ size = 80, mood = "happy" }) {
  const eyeColor = mood === "sad" ? "#7070c0" : mood === "sleepy" ? "#a080c0" : "#9060c8"

  return (
    <svg
      width={size} height={size}
      viewBox="0 0 20 20"
      style={{ imageRendering: "pixelated", display: "block", margin: "0 auto" }}
    >
      {/* bow left */}
      <rect x="3" y="0" width="2" height="1" fill="#f090b8" />
      <rect x="4" y="0" width="1" height="2" fill="#e0709a" />
      <rect x="3" y="1" width="3" height="1" fill="#f090b8" />
      {/* bow right */}
      <rect x="12" y="0" width="2" height="1" fill="#f090b8" />
      <rect x="12" y="1" width="3" height="1" fill="#f090b8" />
      <rect x="13" y="0" width="1" height="2" fill="#e0709a" />
      {/* ears */}
      <rect x="2"  y="1" width="3" height="3" fill="#f5c8dc" />
      <rect x="3"  y="2" width="2" height="2" fill="#fde0ec" />
      <rect x="15" y="1" width="3" height="3" fill="#f5c8dc" />
      <rect x="15" y="2" width="2" height="2" fill="#fde0ec" />
      {/* head */}
      <rect x="3"  y="4" width="14" height="9" fill="#fde8f0" />
      <rect x="2"  y="5" width="2"  height="7" fill="#fde8f0" />
      <rect x="16" y="5" width="2"  height="7" fill="#fde8f0" />
      {/* eyes */}
      <rect x="5"  y="6" width="3" height="3" fill={eyeColor} />
      <rect x="5"  y="6" width="1" height="1" fill="#ffffff" />
      <rect x="12" y="6" width="3" height="3" fill={eyeColor} />
      <rect x="12" y="6" width="1" height="1" fill="#ffffff" />
      {/* sleepy eyelids */}
      {mood === "sleepy" && (
        <>
          <rect x="5"  y="6" width="3" height="1" fill="#fde8f0" />
          <rect x="12" y="6" width="3" height="1" fill="#fde8f0" />
        </>
      )}
      {/* nose */}
      <rect x="9" y="9" width="2" height="1" fill="#e0709a" />
      {/* blush */}
      <rect x="4"  y="8" width="3" height="1" fill="#f8a8c8" opacity="0.7" />
      <rect x="13" y="8" width="3" height="1" fill="#f8a8c8" opacity="0.7" />
      {/* mouth */}
      {mood === "sad" ? (
        <>
          <rect x="8"  y="11" width="1" height="1" fill="#e0709a" />
          <rect x="11" y="11" width="1" height="1" fill="#e0709a" />
          <rect x="9"  y="12" width="2" height="1" fill="#e0709a" />
        </>
      ) : (
        <>
          <rect x="8"  y="10" width="1" height="1" fill="#e0709a" />
          <rect x="11" y="10" width="1" height="1" fill="#e0709a" />
        </>
      )}
      {/* whiskers */}
      <rect x="0"  y="8" width="3" height="1" fill="#f0c0d8" />
      <rect x="17" y="8" width="3" height="1" fill="#f0c0d8" />
      {/* scarf */}
      <rect x="2" y="13" width="16" height="2" fill="#e0709a" />
      <rect x="8" y="12" width="4"  height="1" fill="#f090b8" />
      {/* body */}
      <rect x="3"  y="15" width="14" height="4" fill="#fde8f0" />
      <rect x="2"  y="16" width="2"  height="3" fill="#fde8f0" />
      <rect x="16" y="16" width="2"  height="3" fill="#fde8f0" />
      {/* paws */}
      <rect x="3"  y="19" width="4" height="1" fill="#f5c8dc" />
      <rect x="13" y="19" width="4" height="1" fill="#f5c8dc" />
      {/* tail */}
      <rect x="18" y="15" width="2" height="4" fill="#f5c8dc" />
      <rect x="17" y="18" width="1" height="1" fill="#f5c8dc" />
    </svg>
  )
}

export function MiniCat({ color = "#fde8f0", eyeColor = "#9060c8", accentColor = "#f5c8dc", size = 28 }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 12 12"
      style={{ imageRendering: "pixelated", display: "block" }}
    >
      <rect x="1" y="0" width="2" height="2" fill={accentColor} />
      <rect x="9" y="0" width="2" height="2" fill={accentColor} />
      <rect x="2" y="1" width="8" height="7" fill={color} />
      <rect x="3" y="3" width="2" height="2" fill={eyeColor} />
      <rect x="7" y="3" width="2" height="2" fill={eyeColor} />
      <rect x="5" y="6" width="2" height="1" fill="#e0709a" />
      <rect x="2" y="7" width="8" height="4" fill={color} />
      <rect x="2" y="11" width="3" height="1" fill={accentColor} />
      <rect x="7" y="11" width="3" height="1" fill={accentColor} />
    </svg>
  )
}
