const express = require('express')
const router = express.Router()
const { requireAuth, noCache } = require('../middlewares/auth')

router.get('/dashboard', requireAuth, noCache, (req, res) => {
  res.render('dashboard', { user: req.session.user })
})

module.exports = router
