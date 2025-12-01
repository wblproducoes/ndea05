const { table } = require('../../config/tables')

async function ensureUsersTable(pool) {
  const sql = `CREATE TABLE IF NOT EXISTS ${table('users')} (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(32) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    avatar VARCHAR(255) NULL,
    role ENUM('admin','manager','user') NOT NULL DEFAULT 'user',
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )`
  await pool.query(sql)
}

async function ensureSessionsTable(pool) {
  const sql = `CREATE TABLE IF NOT EXISTS ${table('sessions')} (
    session_id VARCHAR(128) NOT NULL,
    expires INT(11) UNSIGNED NOT NULL,
    data TEXT,
    PRIMARY KEY (session_id)
  )`
  await pool.query(sql)
}

async function usersTableExists(pool) {
  const t = table('users')
  const like = t.replace(/_/g, '\\_')
  const [rows] = await pool.query(`SHOW TABLES LIKE ?`, [like])
  return rows && rows.length > 0
}

module.exports = { ensureUsersTable, ensureSessionsTable, usersTableExists }
