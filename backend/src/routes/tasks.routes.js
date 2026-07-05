import { Router } from "express"
import { z } from "zod"
import { query } from "../db/pool.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { requireAuth } from "../middleware/auth.js"

const router = Router()
router.use(requireAuth)

const taskSchema = z.object({
  title: z.string().min(1).max(180),
  description: z.string().max(1500).optional().default(""),
  status: z.enum(["todo", "doing", "done"]).optional().default("todo"),
  priority: z.enum(["low", "medium", "high"]).optional().default("medium"),
  dueDate: z.string().date().optional().nullable(),
})

const updateTaskSchema = taskSchema.partial()

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const result = await query(
      `SELECT id, title, description, status, priority, due_date, created_at, updated_at
       FROM tasks
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    )

    res.json(result.rows)
  })
)

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const parsed = taskSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message })
    }

    const { title, description, status, priority, dueDate } = parsed.data

    const result = await query(
      `INSERT INTO tasks (user_id, title, description, status, priority, due_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, title, description, status, priority, due_date, created_at, updated_at`,
      [req.user.id, title, description, status, priority, dueDate ?? null]
    )

    res.status(201).json(result.rows[0])
  })
)

router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    const parsed = updateTaskSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message })
    }

    const taskId = req.params.id
    const updates = parsed.data
    const fields = []
    const values = [req.user.id, taskId]
    let i = 3

    if (updates.title !== undefined) {
      fields.push(`title = $${i++}`)
      values.push(updates.title)
    }
    if (updates.description !== undefined) {
      fields.push(`description = $${i++}`)
      values.push(updates.description)
    }
    if (updates.status !== undefined) {
      fields.push(`status = $${i++}`)
      values.push(updates.status)
    }
    if (updates.priority !== undefined) {
      fields.push(`priority = $${i++}`)
      values.push(updates.priority)
    }
    if (updates.dueDate !== undefined) {
      fields.push(`due_date = $${i++}`)
      values.push(updates.dueDate)
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: "No valid fields to update" })
    }

    const result = await query(
      `UPDATE tasks
       SET ${fields.join(", ")}, updated_at = NOW()
       WHERE user_id = $1 AND id = $2
       RETURNING id, title, description, status, priority, due_date, created_at, updated_at`,
      values
    )

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" })
    }

    res.json(result.rows[0])
  })
)

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const result = await query(
      "DELETE FROM tasks WHERE user_id = $1 AND id = $2 RETURNING id",
      [req.user.id, req.params.id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" })
    }

    res.status(204).send()
  })
)

export default router
