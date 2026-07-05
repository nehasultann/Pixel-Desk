import { Router } from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { z } from "zod"
import { query } from "../db/pool.js"
import { env } from "../config/env.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = Router()

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
})

function signToken(user) {
  return jwt.sign({ email: user.email }, env.jwtSecret, {
    subject: user.id,
    expiresIn: env.jwtExpiresIn,
  })
}

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const parsed = registerSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message })
    }

    const { name, email, password } = parsed.data

    const existing = await query("SELECT id FROM users WHERE email = $1", [email.toLowerCase()])
    if (existing.rowCount > 0) {
      return res.status(409).json({ error: "Email already in use" })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const result = await query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name, email.toLowerCase(), passwordHash]
    )

    const user = result.rows[0]
    const token = signToken(user)

    return res.status(201).json({ token, user })
  })
)

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0].message })
    }

    const { email, password } = parsed.data
    const result = await query(
      "SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1",
      [email.toLowerCase()]
    )

    if (result.rowCount === 0) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const user = result.rows[0]
    const valid = await bcrypt.compare(password, user.password_hash)
    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const token = signToken(user)

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        created_at: user.created_at,
      },
    })
  })
)

export default router
