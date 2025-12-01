const bcrypt = require('bcrypt')
const { findByUsername } = require('../models/user')

async function verifyCredentials(username, password) {
  const user = await findByUsername(username)
  if (!user) return null
  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) return null
  return { id: user.id, name: user.name, username: user.username, email: user.email, role: user.role, avatar: user.avatar }
}

async function hashPassword(password) {
  const saltRounds = 12
  return bcrypt.hash(password, saltRounds)
}

module.exports = { verifyCredentials, hashPassword }
