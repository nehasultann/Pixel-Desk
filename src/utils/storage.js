// Simple localStorage helpers with JSON safety

export function save(key, value) {
  try {
    localStorage.setItem(`pixeldesk_${key}`, JSON.stringify(value))
  } catch (e) {
    console.warn("Could not save to localStorage:", e)
  }
}

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(`pixeldesk_${key}`)
    return raw !== null ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

export function clear(key) {
  localStorage.removeItem(`pixeldesk_${key}`)
}
