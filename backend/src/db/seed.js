import { pool } from "./pool.js"

async function run() {
  console.log("No seed data inserted. Database intentionally starts empty.")
  await pool.end()
}

run().catch(async (error) => {
  console.error("Seed failed", error)
  await pool.end()
  process.exit(1)
})
