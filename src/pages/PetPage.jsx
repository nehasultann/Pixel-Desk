import { PixelCat } from "../components/PixelCat.jsx"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn } from "../components/ui/Buttons.jsx"

export function PetPage({ pet, setPet, showToast }) {
  const petMood = pet.joy < 30 ? "sad" : pet.energy < 25 ? "sleepy" : "happy"

  const feed = () => {
    setPet(p => ({ ...p, hunger: Math.max(0, p.hunger - 25), joy: Math.min(100, p.joy + 15) }))
    showToast("Yum! Mochi is fed ♡")
  }
  const petAction = () => {
    setPet(p => ({ ...p, joy: Math.min(100, p.joy + 20) }))
    showToast("Purr purr... ♡")
  }
  const play = () => {
    setPet(p => ({ ...p, energy: Math.min(100, p.energy + 30), joy: Math.min(100, p.joy + 10) }))
    showToast("Mochi played! ♡")
  }
  const rest = () => {
    setPet(p => ({ ...p, energy: Math.min(100, p.energy + 40), hunger: Math.min(100, p.hunger + 10) }))
    showToast("Mochi had a nap... ♡")
  }

  const moodMsg = {
    sad:    "Mochi is sad... pet them or feed them! Every habit you complete makes Mochi happier.",
    sleepy: "Mochi is tired! Let them rest, or play to restore energy.",
    happy:  "Mochi is thriving! Keep completing habits and Mochi stays happy. They mirror your real patterns.",
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <Card>
        <CardLabel>🐱 mochi — your companion</CardLabel>

        {/* Scene */}
        <div style={{
          background: "#fce0ee", border: "3px solid #f0a8cc",
          padding: "24px 24px 16px", textAlign: "center", marginBottom: 16,
        }}>
          <PixelCat size={120} mood={petMood} />
          <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 9, color: "#c0547e", marginTop: 12 }}>Mochi</div>
          <div style={{ fontSize: 12, color: "#e080a8", marginTop: 5 }}>
            {petMood === "sad" ? "sad... needs some love 🥺"
              : petMood === "sleepy" ? "zzzz... so sleepy 😴"
              : "happy and cozy ♡"}
          </div>
        </div>

        {/* Stat bars */}
        {[
          ["joy",    pet.joy,    "#e0709a"],
          ["hunger", pet.hunger, "#f0c060"],
          ["energy", pet.energy, "#90d898"],
        ].map(([lbl, val, col]) => (
          <div key={lbl} style={{ marginBottom: 13 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#c080a0", marginBottom: 4 }}>
              <span>{lbl}</span><span>{val}%</span>
            </div>
            <div style={{ height: 14, background: "#fcd0e8", border: "3px solid #f0a0c8" }}>
              <div style={{ height: "100%", width: `${val}%`, background: col, transition: "width .4s" }} />
            </div>
          </div>
        ))}

        {/* Action buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>
          <PxBtn onClick={feed}      style={{ fontSize: 6 }}>🍪 feed</PxBtn>
          <PxBtn onClick={petAction} style={{ fontSize: 6, background: "#d090e0", borderColor: "#b070c0" }}>🤗 pet</PxBtn>
          <PxBtn onClick={play}      style={{ fontSize: 6, background: "#70c880", borderColor: "#50a860" }}>🎀 play</PxBtn>
          <PxBtn onClick={rest}      style={{ fontSize: 6, background: "#90a8e0", borderColor: "#7080c0" }}>💤 rest</PxBtn>
        </div>

        {/* Mood message */}
        <div style={{
          marginTop: 16, background: "#f8f0fd", border: "3px solid #ddb8f0",
          padding: 11, fontSize: 10, color: "#6040a0", lineHeight: 1.7,
        }}>
          {moodMsg[petMood]}
        </div>
      </Card>

      {/* Pet info */}
      <div style={{ marginTop: 12 }}>
        <Card bg="#fff8fc" accent="#f0c8dc" shadow="#e0a8c0">
          <CardLabel>✨ about mochi</CardLabel>
          <div style={{ fontSize: 10, color: "#80304e", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 8 }}>Mochi is your personal pixel companion who mirrors your real life patterns.</p>
            <p style={{ marginBottom: 8 }}>🌸 Complete habits → Mochi gets happier</p>
            <p style={{ marginBottom: 8 }}>💭 Log thoughts → Mochi feels heard</p>
            <p style={{ marginBottom: 8 }}>😴 Skip habits → Mochi gets sad</p>
            <p>The more you use PixelDesk, the more Mochi reflects you ♡</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
