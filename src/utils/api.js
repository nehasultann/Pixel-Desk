const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api"

async function request(path, { method = "GET", token, body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let message = "Request failed"
    try {
      const data = await res.json()
      message = data.error || message
    } catch {
      // no-op
    }
    throw new Error(message)
  }

  if (res.status === 204) return null
  return res.json()
}

export const api = {
  register(payload) {
    return request("/auth/register", { method: "POST", body: payload })
  },
  login(payload) {
    return request("/auth/login", { method: "POST", body: payload })
  },
  getTasks(token) {
    return request("/tasks", { token })
  },
  createTask(token, payload) {
    return request("/tasks", { method: "POST", token, body: payload })
  },
  updateTask(token, id, payload) {
    return request(`/tasks/${id}`, { method: "PATCH", token, body: payload })
  },
  deleteTask(token, id) {
    return request(`/tasks/${id}`, { method: "DELETE", token })
  },
}

export function normalizeTask(task) {
  return {
    id: task.id,
    text: task.title,
    priority: task.priority === "medium" ? "med" : task.priority,
    done: task.status === "done",
    due: task.due_date ?? "",
    createdAt: Date.parse(task.created_at ?? new Date().toISOString()),
  }
}

export function toTaskPayload(taskLike) {
  return {
    title: taskLike.text,
    description: "",
    status: taskLike.done ? "done" : "todo",
    priority: taskLike.priority === "med" ? "medium" : taskLike.priority,
    dueDate: taskLike.due || null,
  }
}
