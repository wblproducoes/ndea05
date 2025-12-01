const express = require('express')
const router = express.Router()
router.use(require('./auth'))
router.use(require('./dashboard'))
router.use(require('./me'))
router.use(require('./setup'))
router.use(require('./setup_full'))
router.use(require('./setup_status'))
router.use(require('./api'))

module.exports = router
