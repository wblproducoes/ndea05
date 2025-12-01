const express = require('express')
const router = express.Router()
const authSvc = require('../services/auth')
const { requireGuest } = require('../middlewares/auth')

router.get('/login', requireGuest, (req, res) => {
  res.render('login')
})

router.post('/login', requireGuest, async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) return res.status(400).render('login')
  const user = await authSvc.verifyCredentials(username, password)
  if (!user) return res.status(401).render('login')
  req.session.user = user
  res.redirect('/dashboard')
})

router.get('/logout', (req, res) => {
  if (req.session) req.session.destroy(() => res.redirect('/login'))
  else res.redirect('/login')
})

module.exports = router
