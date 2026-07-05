import { pool } from "./pool.js"

async function run() {
  await pool.query("TRUNCATE TABLE tasks, users CASCADE")
  console.log("Database cleared: users and tasks are empty")
  await pool.end()
}

run().catch(async (error) => {
  console.error("Reset failed", error)
  await pool.end()
  process.exit(1)
})
