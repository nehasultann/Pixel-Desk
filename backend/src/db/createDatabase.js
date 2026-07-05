import pg from "pg"
import { env } from "../config/env.js"

const { Client } = pg

function getAdminConnectionString() {
  if (process.env.DATABASE_ADMIN_URL) {
    return process.env.DATABASE_ADMIN_URL
  }

  const url = new URL(env.databaseUrl)
  url.pathname = "/postgres"
  return url.toString()
}

function getDatabaseName() {
  const pathname = new URL(env.databaseUrl).pathname
  const dbName = pathname.replace(/^\//, "")
  if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
    throw new Error("Database name must contain only letters, numbers, or underscore")
  }
  return dbName
}

async function run() {
  const adminClient = new Client({ connectionString: getAdminConnectionString() })
  const dbName = getDatabaseName()

  await adminClient.connect()
  try {
    const exists = await adminClient.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName])

    if (exists.rowCount > 0) {
      console.log(`Database already exists: ${dbName}`)
      return
    }

    await adminClient.query(`CREATE DATABASE ${dbName}`)
    console.log(`Created database: ${dbName}`)
  } finally {
    await adminClient.end()
  }
}

run().catch((error) => {
  console.error("Database bootstrap failed", error)
  process.exit(1)
})
