require('dotenv').config()
const { pool } = require('../config/db')
const { ensureUsersTable, ensureSessionsTable } = require('../app/services/schema')

async function run() {
  if (!pool) throw new Error('DB not configured')
  await ensureUsersTable(pool)
  await ensureSessionsTable(pool)
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })
