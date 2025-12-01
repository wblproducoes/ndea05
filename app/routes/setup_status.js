const express = require('express')
const router = express.Router()
const { getPool } = require('../../config/db')
const { countAdmins, existsUserId1 } = require('../models/user')
const { usersTableExists } = require('../services/schema')

router.get('/setup/status', async (req, res) => {
  const p = getPool()
  let hasPool = !!p
  let admins = 0
  let dbError = ''
  let tableExists = false
  let hasId1 = false
  try {
    if (p) {
      await p.query('SELECT 1')
      tableExists = await usersTableExists(p)
      hasId1 = tableExists ? (await existsUserId1()) : false
      admins = await countAdmins()
    } else {
      hasPool = false
      admins = -1
    }
  } catch (e) {
    admins = -1
    dbError = (e && e.message) ? e.message : ''
  }
  const prefix = process.env.DB_TABLE_PREFIX || ''
  const tokenSet = !!(process.env.SETUP_TOKEN && process.env.SETUP_TOKEN.length)
  res.render('setup_status', { hasPool, admins, prefix, tokenSet, logoUrl: res.locals.logoUrl, dbError, tableExists, hasId1 })
})

module.exports = router
