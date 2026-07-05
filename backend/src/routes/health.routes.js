import { Router } from "express"
import { asyncHandler } from "../utils/asyncHandler.js"
import { query } from "../db/pool.js"

const router = Router()

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const db = await query("SELECT NOW() AS now")
    res.json({
      status: "ok",
      service: "pixeldesk-backend",
      time: db.rows[0].now,
    })
  })
)

export default router
