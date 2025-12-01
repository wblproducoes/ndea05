const mysql = require('mysql2/promise')

let pool = null

function createPoolFromEnv() {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME } = process.env
  if (!DB_HOST || !DB_USER || !DB_NAME) return null
  return mysql.createPool({
    host: DB_HOST,
    port: DB_PORT ? Number(DB_PORT) : 3306,
    user: DB_USER,
    password: DB_PASS,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  })
}

function setPool(opts) {
  if (pool && pool.end) try { pool.end() } catch {}
  if (opts && opts.host && opts.user && opts.database) {
    pool = mysql.createPool({
      host: opts.host,
      port: opts.port ? Number(opts.port) : 3306,
      user: opts.user,
      password: opts.password,
      database: opts.database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    })
  } else {
    pool = createPoolFromEnv()
  }
  return pool
}

function getPool() {
  if (!pool) pool = createPoolFromEnv()
  return pool
}

pool = createPoolFromEnv()

module.exports = { pool, setPool, getPool }
