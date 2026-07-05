import express from "express"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import pinoHttp from "pino-http"
import pino from "pino"
import routes from "./routes/index.js"
import { env } from "./config/env.js"
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js"

const logger = pino({
  level: env.nodeEnv === "development" ? "debug" : "info",
})

export const app = express()

app.use(pinoHttp({ logger }))
app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      const isDevLocalhost = env.nodeEnv === "development" && origin?.startsWith("http://localhost:")
      if (!origin || isDevLocalhost || env.frontendOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error("CORS origin denied"))
    },
    credentials: true,
  })
)
app.use(express.json({ limit: "1mb" }))
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
)

app.get("/", (req, res) => {
  res.json({
    name: "pixeldesk-backend",
    version: "1.0.0",
    docs: "Use /api/health, /api/auth, /api/tasks",
  })
})

app.use("/api", routes)
app.use(notFoundHandler)
app.use(errorHandler)
