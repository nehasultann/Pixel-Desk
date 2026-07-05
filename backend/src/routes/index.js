import { Router } from "express"
import healthRoutes from "./health.routes.js"
import authRoutes from "./auth.routes.js"
import tasksRoutes from "./tasks.routes.js"

const router = Router()

router.use("/health", healthRoutes)
router.use("/auth", authRoutes)
router.use("/tasks", tasksRoutes)

export default router
