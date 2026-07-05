export function notFoundHandler(req, res) {
  res.status(404).json({ error: "Route not found" })
}

export function errorHandler(err, req, res, next) {
  req.log?.error({ err }, "Unhandled error")

  if (res.headersSent) {
    return next(err)
  }

  const status = err.statusCode ?? 500
  const message = status >= 500 ? "Internal server error" : err.message

  res.status(status).json({ error: message })
}
