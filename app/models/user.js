const { getPool } = require('../../config/db')
const { table } = require('../../config/tables')

async function findByUsername(username) {
  const pool = getPool()
  if (!pool) return null
  const [rows] = await pool.query(`SELECT * FROM ${table('users')} WHERE username = ? LIMIT 1`, [username])
  return rows[0] || null
}

async function findById(id) {
  const pool = getPool()
  if (!pool) return null
  const [rows] = await pool.query(`SELECT * FROM ${table('users')} WHERE id = ? LIMIT 1`, [id])
  return rows[0] || null
}

async function countAdmins() {
  const pool = getPool()
  if (!pool) return 0
  const [rows] = await pool.query(`SELECT COUNT(*) as c FROM ${table('users')} WHERE role='admin' AND status='active'`)
  return rows[0]?.c || 0
}

async function createAdmin({ name, username, email, password_hash, avatar }) {
  const pool = getPool()
  if (!pool) return null
  const [res] = await pool.query(
    `INSERT INTO ${table('users')} (name, username, email, password_hash, avatar, role, status) VALUES (?,?,?,?,?, 'admin', 'active')`,
    [name, username, email, password_hash, avatar || null]
  )
  return res.insertId
}

async function updatePassword(id, password_hash) {
  const pool = getPool()
  if (!pool) return false
  const [res] = await pool.query(`UPDATE ${table('users')} SET password_hash = ? WHERE id = ?`, [password_hash, id])
  return res.affectedRows > 0
}

async function updateAvatar(id, avatar) {
  const pool = getPool()
  if (!pool) return false
  const [res] = await pool.query(`UPDATE ${table('users')} SET avatar = ? WHERE id = ?`, [avatar, id])
  return res.affectedRows > 0
}

module.exports = { findByUsername, findById, countAdmins, createAdmin, updatePassword, updateAvatar }
async function existsUserId1() {
  const pool = getPool()
  if (!pool) return false
  const [rows] = await pool.query(`SELECT id FROM ${table('users')} WHERE id = 1 LIMIT 1`)
  return rows && rows.length > 0
}

module.exports.existsUserId1 = existsUserId1
