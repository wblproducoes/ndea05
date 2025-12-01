const express = require('express')
const router = express.Router()
const { requireAuth } = require('../middlewares/auth')
const { findById, updatePassword } = require('../models/user')
const bcrypt = require('bcrypt')

router.get('/api/me', requireAuth, async (req, res) => {
  const user = await findById(req.session.user.id)
  if (!user) return res.status(404).json({ error: 'not_found' })
  res.json({ id: user.id, name: user.name, username: user.username, email: user.email, role: user.role, avatar: user.avatar })
})

router.put('/api/me/password', requireAuth, async (req, res) => {
  const { password } = req.body
  if (!password || password.length < 8 || password.length > 32) return res.status(400).json({ error: 'invalid_password' })
  const hash = await bcrypt.hash(password, 12)
  await updatePassword(req.session.user.id, hash)
  res.json({ ok: true })
})

module.exports = router
