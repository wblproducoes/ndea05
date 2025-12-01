const express = require('express')
const router = express.Router()
const { countAdmins, createAdmin } = require('../models/user')
const { hashPassword } = require('../services/auth')

router.get('/setup/admin', async (req, res) => {
  const c = await countAdmins()
  const token = process.env.SETUP_TOKEN || ''
  const ok = c === 0 && (token ? req.query.t === token : true)
  if (!ok) return res.status(404).send('Not found')
  res.render('setup_admin')
})

router.post('/setup/admin', async (req, res) => {
  const c = await countAdmins()
  if (c > 0) return res.status(404).send('Not found')
  const { name, username, email, password, confirm_password } = req.body
  if (!name || !username || !email || !password || password !== confirm_password) return res.status(400).render('setup_admin')
  if (username.length < 5 || username.length > 32) return res.status(400).render('setup_admin')
  if (password.length < 8 || password.length > 32) return res.status(400).render('setup_admin')
  const password_hash = await hashPassword(password)
  await createAdmin({ name, username, email, password_hash })
  res.redirect('/login')
})

module.exports = router
