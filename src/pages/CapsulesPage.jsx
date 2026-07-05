import { useState } from "react"
import { Card, CardLabel } from "../components/ui/Card.jsx"
import { PxBtn, GhostBtn } from "../components/ui/Buttons.jsx"
import { PxInput, PxTextarea } from "../components/ui/Input.jsx"
import { Modal } from "../components/ui/Modal.jsx"

export function CapsulesPage({ capsules, setCapsules, showToast }) {
  const [showAdd, setShowAdd]         = useState(false)
  const [openedCapsule, setOpened]    = useState(null)
  const [text, setText]               = useState("")
  const [openDate, setOpenDate]       = useState("")

  const isReady = (cap) => !cap.opened && new Date(cap.openDate) <= new Date()

  const addCapsule = () => {
    if (!text.trim() || !openDate) { showToast("Please fill in all fields!"); return }
    setCapsules(cs => [...cs, {
      id: Date.now(), text: text.trim(), openDate,
      written: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      opened: false,
    }])
    setText(""); setOpenDate(""); setShowAdd(false); showToast("Capsule sealed! ♡")
  }

  const openCapsule = (cap) => {
    setCapsules(cs => cs.map(c => c.id === cap.id ? { ...c, opened: true } : c))
    setOpened(cap)
  }

  const deleteCapsule = (id) => { setCapsules(cs => cs.filter(c => c.id !== id)); showToast("Capsule removed") }

  return (
    <div style={{ maxWidth: 600 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 8, color: "#c0547e" }}>💌 time capsules</span>
        <PxBtn onClick={() => setShowAdd(true)} style={{ fontSize: 5 }}>+ seal a capsule</PxBtn>
      </div>

      {capsules.length === 0 && (
        <div style={{ textAlign: "center", fontSize: 11, color: "#c080a0", padding: 30 }}>
          No capsules yet — write something for future-you! ♡
        </div>
      )}

      {capsules.map(cap => {
        const ready   = isReady(cap)
        const bg      = cap.opened ? "#f0fdf6" : ready ? "#fffaf0" : "#fdf4fa"
        const accent  = cap.opened ? "#90c878" : ready ? "#e8d870" : "#f0b0d0"
        const shadow  = cap.opened ? "#60a050" : ready ? "#c0b050" : "#e898c0"
        return (
          <Card key={cap.id} bg={bg} accent={accent} shadow={shadow} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: "'Press Start 2P', monospace", fontSize: 6, marginBottom: 7,
                  color: cap.opened ? "#306020" : ready ? "#606010" : "#c0547e",
                }}>
                  {cap.opened ? "✉ opened" : ready ? "💛 ready to open!" : `🔒 sealed · opens ${cap.openDate}`}
                </div>

                {cap.opened ? (
                  <div style={{
                    fontSize: 11, color: "#304020", fontStyle: "italic", lineHeight: 1.7,
                    padding: "10px 12px", background: "#e8f8e0", borderLeft: "4px solid #70b870",
                  }}>"{cap.text}"</div>
                ) : (
                  <div style={{ fontSize: 11, color: "#80304e", fontStyle: "italic", lineHeight: 1.6 }}>
                    {ready ? `"${cap.text}"` : "sealed with love... 🔒"}
                  </div>
                )}

                <div style={{ fontSize: 8, color: "#c0a0b0", marginTop: 7 }}>written {cap.written}</div>
              </div>
              {!cap.opened && (
                <span onClick={() => deleteCapsule(cap.id)} style={{ cursor: "pointer", color: "#e0709a", fontSize: 16, marginLeft: 10 }}>✕</span>
              )}
            </div>

            {ready && !cap.opened && (
              <PxBtn
                onClick={() => openCapsule(cap)}
                style={{ fontSize: 5, marginTop: 10, background: "#90b870", borderColor: "#70a050" }}
              >open it ♡</PxBtn>
            )}
          </Card>
        )
      })}

      {/* Add capsule modal */}
      {showAdd && (
        <Modal title="seal a capsule 🔒" onClose={() => setShowAdd(false)}>
          <div style={{ fontSize: 9, color: "#c080a0", marginBottom: 10, lineHeight: 1.6 }}>
            Write something for future-you. It'll be sealed until the date you choose.
          </div>
          <PxTextarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="dear future me..."
            rows={5}
          />
          <label style={{ fontSize: 9, color: "#c080a0", display: "block", marginBottom: 5 }}>open on:</label>
          <PxInput type="date" value={openDate} onChange={e => setOpenDate(e.target.value)} />
          <div style={{ display: "flex", gap: 8 }}>
            <PxBtn onClick={addCapsule} style={{ flex: 1, fontSize: 5 }}>seal it 🔒</PxBtn>
            <GhostBtn onClick={() => setShowAdd(false)} style={{ flex: 1, fontSize: 5 }}>cancel</GhostBtn>
          </div>
        </Modal>
      )}

      {/* Opened capsule reveal modal */}
      {openedCapsule && (
        <Modal title="capsule opened ♡" onClose={() => setOpened(null)}>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>💌</div>
            <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: "#c0547e" }}>
              written {openedCapsule.written}
            </div>
          </div>
          <div style={{
            padding: "16px 18px", background: "#fce8f4", border: "3px solid #e0709a",
            fontSize: 12, color: "#80304e", fontStyle: "italic", lineHeight: 1.9, textAlign: "center",
          }}>
            "{openedCapsule.text}"
          </div>
          <div style={{ textAlign: "center", marginTop: 14 }}>
            <PxBtn onClick={() => setOpened(null)} style={{ fontSize: 5 }}>close ♡</PxBtn>
          </div>
        </Modal>
      )}
    </div>
  )
}
