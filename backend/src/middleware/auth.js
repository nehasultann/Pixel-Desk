import jwt from "jsonwebtoken"
import { env } from "../config/env.js"

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing bearer token" })
  }

  const token = authHeader.slice("Bearer ".length)
  try {
    const payload = jwt.verify(token, env.jwtSecret)
    req.user = { id: payload.sub, email: payload.email }
    return next()
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" })
  }
}
