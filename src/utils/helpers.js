export const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
]

export const DAYS_SHORT = ["M","T","W","T","F","S","S"]

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

export function getFirstDayOfMonth(year, month) {
  const d = new Date(year, month, 1).getDay()
  return d === 0 ? 6 : d - 1
}

export function toDateStr(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + "T12:00")
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
}

export function formatTs(ts) {
  return new Date(ts).toLocaleString("en-GB", {
    day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
  })
}

export const EVENT_COLORS = {
  personal: { bg: "#fce8f4", border: "#e0709a", text: "#a0407a" },
  work:     { bg: "#e8eefa", border: "#6090d8", text: "#204080" },
  habit:    { bg: "#e8faec", border: "#60b870", text: "#205030" },
  idea:     { bg: "#f4eafd", border: "#a070d0", text: "#6030a0" },
}

export const TAG_COLORS = {
  idea:    { border: "#e0709a", color: "#a0407a", bg: "#fce8f4" },
  work:    { border: "#6090d8", color: "#204080", bg: "#e8eefa" },
  dream:   { border: "#a070d0", color: "#6030a0", bg: "#f4eafd" },
  feeling: { border: "#60b870", color: "#205030", bg: "#e8faec" },
  random:  { border: "#d0a030", color: "#806010", bg: "#fdf6e0" },
}

export const MOODS = ["😴","🌧","😐","🌸","✨"]
export const MOOD_LABELS = ["tired","cloudy","okay","cozy","amazing"]
export const MOOD_COLORS = ["#f8e8f4","#f0b0d8","#e888c4","#d860b0","#c04090"]
