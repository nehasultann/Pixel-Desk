import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"
import { pool } from "./pool.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const sqlDir = path.resolve(__dirname, "../../sql")

async function run() {
  const client = await pool.connect()
  try {
    await client.query("BEGIN")
    await client.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,
        executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `)

    const files = (await fs.readdir(sqlDir)).filter((f) => f.endsWith(".sql")).sort()

    for (const file of files) {
      const exists = await client.query("SELECT 1 FROM migrations WHERE name = $1", [file])
      if (exists.rowCount > 0) {
        continue
      }

      const sql = await fs.readFile(path.join(sqlDir, file), "utf8")
      await client.query(sql)
      await client.query("INSERT INTO migrations (name) VALUES ($1)", [file])
      console.log(`Applied migration: ${file}`)
    }

    await client.query("COMMIT")
    console.log("Migrations complete")
  } catch (error) {
    await client.query("ROLLBACK")
    console.error("Migration failed", error)
    process.exitCode = 1
  } finally {
    client.release()
    await pool.end()
  }
}

run()
