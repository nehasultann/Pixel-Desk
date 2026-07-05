import { useState } from "react"
import { MiniCat } from "../components/PixelCat.jsx"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn } from "../components/ui/Buttons.jsx"
import { PxInput } from "../components/ui/Input.jsx"

const FRIENDS = [
  { name: "you",  color: "#fde8f0", eye: "#9060c8", accent: "#f5c8dc", status: "happy & cozy ♡" },
  { name: "Kiwi", color: "#e0f0fc", eye: "#4060d0", accent: "#b0c8e8", status: "sleepy... 💤"    },
  { name: "Boba", color: "#f0e8fc", eye: "#8050c0", accent: "#d0b8f0", status: "grumpy 😤"       },
  { name: "Miso", color: "#fdf4e0", eye: "#c07030", accent: "#f0d8a0", status: "excited! ✨"      },
]

const INIT_LETTERS = [
  { from: "Kiwi", msg: "I left you a pixel strawberry cake by your door! Hope you're having a soft day ♡", ts: "2hr ago",   color: "#e0f0fc", eye: "#4060d0", accent: "#b0c8e8" },
  { from: "Boba", msg: "Can we meet in the pixel garden later? I found a butterfly 🦋",                    ts: "yesterday", color: "#f0e8fc", eye: "#8050c0", accent: "#d0b8f0" },
  { from: "Miso", msg: "You inspired me to start journaling!! thank you so much ✨",                       ts: "2d ago",    color: "#fdf4e0", eye: "#c07030", accent: "#f0d8a0" },
]

export function WorldPage({ showToast }) {
  const [msg, setMsg]         = useState("")
  const [letters, setLetters] = useState(INIT_LETTERS)
  const [to, setTo]           = useState("Kiwi")

  const sendLetter = () => {
    if (!msg.trim()) return
    showToast(`Letter sent to ${to}! ♡`)
    setMsg("")
  }

  return (
    <div style={{ maxWidth: 620 }}>
      {/* World scene */}
      <Card bg="#e8f8e0" accent="#98d898" shadow="#70c070">
        <CardLabel color="#309060">🏡 pixel world</CardLabel>

        <div style={{
          background: "#d0eec8", border: "3px solid #90c890",
          padding: "20px 20px 0", marginBottom: 14,
        }}>
          {/* Pets */}
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end", paddingBottom: 8 }}>
            {FRIENDS.map(f => (
              <div key={f.name} style={{ textAlign: "center" }}>
                <MiniCat color={f.color} eyeColor={f.eye} accentColor={f.accent} size={32} />
                <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 5, color: "#309060", marginTop: 4 }}>{f.name}</div>
                <div style={{ fontSize: 8, color: "#508050", marginTop: 2, maxWidth: 64 }}>{f.status}</div>
              </div>
            ))}
          </div>
          {/* Ground */}
          <div style={{ height: 10, background: "#80b870", borderTop: "3px solid #508050" }} />
          {/* Trees / decoration */}
          <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0 4px" }}>
            {["🌸","🌳","🏠","🌻","🍄"].map((e, i) => (
              <span key={i} style={{ fontSize: 20 }}>{e}</span>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 10, color: "#309060", lineHeight: 1.7, marginBottom: 12 }}>
          ♡ Kiwi left you a pixel cake! Boba needs a visit — they've been looking a little down.
        </div>

        {/* Send message */}
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          <select value={to} onChange={e => setTo(e.target.value)} style={{
            background: "#fff8fc", border: "3px solid #f0b0d0", fontSize: 10,
            color: "#80304e", padding: "7px 8px", fontFamily: "sans-serif", outline: "none",
          }}>
            {FRIENDS.filter(f => f.name !== "you").map(f => <option key={f.name}>{f.name}</option>)}
          </select>
          <PxInput
            value={msg}
            onChange={e => setMsg(e.target.value)}
            placeholder="send a pixel letter..."
            style={{ flex: 1, marginBottom: 0 }}
            onKeyDown={e => e.key === "Enter" && sendLetter()}
          />
          <PxBtn
            onClick={sendLetter}
            style={{ fontSize: 5, background: "#60b870", borderColor: "#409050", whiteSpace: "nowrap" }}
          >send ♡</PxBtn>
        </div>
      </Card>

      {/* Inbox */}
      <div style={{ marginTop: 12 }}>
        <Card>
          <CardLabel>📬 pixel letters ({letters.length})</CardLabel>
          {letters.map((l, i) => (
            <div key={i} style={{ padding: "10px 0", borderBottom: "2px solid #fce0f0", display: "flex", gap: 10 }}>
              <MiniCat color={l.color} eyeColor={l.eye} accentColor={l.accent} size={30} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: "#c0547e" }}>{l.from}</div>
                <div style={{ fontSize: 10, color: "#80304e", marginTop: 5, lineHeight: 1.6 }}>{l.msg}</div>
                <div style={{ fontSize: 8, color: "#c0a0b0", marginTop: 4 }}>{l.ts}</div>
              </div>
              <span onClick={() => setLetters(ls => ls.filter((_, j) => j !== i))}
                style={{ cursor: "pointer", color: "#e0709a", fontSize: 16, flexShrink: 0 }}>✕</span>
            </div>
          ))}
          {letters.length === 0 && (
            <div style={{ fontSize: 10, color: "#c080a0", textAlign: "center", padding: 14 }}>No letters yet — send one to a friend!</div>
          )}
        </Card>
      </div>
    </div>
  )
}
