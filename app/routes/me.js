const express = require('express')
const router = express.Router()
const { requireAuth, noCache } = require('../middlewares/auth')
const { updatePassword, updateAvatar, findById } = require('../models/user')
const bcrypt = require('bcrypt')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(process.cwd(), 'public', 'uploads', 'avatars')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    const name = String(req.session.user.id) + '_' + Date.now() + ext
    cb(null, name)
  }
})
const upload = multer({ storage })

router.get('/me', requireAuth, noCache, async (req, res) => {
  const user = await findById(req.session.user.id)
  res.render('profile', { user })
})

router.post('/me', requireAuth, noCache, async (req, res) => {
  res.redirect('/me')
})

router.post('/me/password', requireAuth, noCache, async (req, res) => {
  const { password } = req.body
  if (!password || password.length < 8 || password.length > 32) return res.redirect('/me')
  const hash = await bcrypt.hash(password, 12)
  await updatePassword(req.session.user.id, hash)
  res.redirect('/me')
})

router.post('/me/avatar', requireAuth, noCache, upload.single('avatar'), async (req, res) => {
  if (!req.file) return res.redirect('/me')
  await updateAvatar(req.session.user.id, '/uploads/avatars/' + req.file.filename)
  res.redirect('/me')
})

module.exports = router
