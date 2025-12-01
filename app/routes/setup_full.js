const express = require('express')
const router = express.Router()
const mysql = require('mysql2/promise')
const { getPool, setPool } = require('../../config/db')
const { ensureUsersTable, ensureSessionsTable, usersTableExists } = require('../services/schema')
const { countAdmins, createAdmin, existsUserId1 } = require('../models/user')
const validator = require('validator')
const { hashPassword } = require('../services/auth')

router.get('/setup', async (req, res) => {
  const requireToken = process.env.REQUIRE_SETUP_TOKEN === '1'
  const token = process.env.SETUP_TOKEN || ''
  const tokenOk = requireToken ? (req.query.t === token) : true
  let admins = 0
  let allow = false
  const p = getPool()
  const hasPool = !!p
  try {
    if (p) {
      await p.query('SELECT 1')
      const existsUsers = await usersTableExists(p)
      if (!existsUsers) {
        allow = true
      } else {
        const id1 = await existsUserId1()
        admins = await countAdmins()
        allow = (!id1 && admins === 0)
      }
    } else {
      // Sem pool → permitir setup com seção de DB
      allow = true
    }
  } catch (e) {
    allow = true
  }
  if (!allow || !tokenOk) return res.status(200).render('setup_blocked', { logoUrl: res.locals.logoUrl, admins, tokenRequired: requireToken, tokenOk })
  const prefix = process.env.DB_TABLE_PREFIX || ''
  res.render('setup', { logoUrl: res.locals.logoUrl, hasPool, prefix, form: {}, errors: [] })
})

router.post('/setup', async (req, res) => {
  const requireToken = process.env.REQUIRE_SETUP_TOKEN === '1'
  const token = process.env.SETUP_TOKEN || ''
  const tokenOk = requireToken ? (req.body.t === token || req.query.t === token) : true
  const c = await countAdmins().catch(() => 0)
  if (c > 0) return res.status(200).render('setup_blocked', { logoUrl: res.locals.logoUrl, admins: c, tokenRequired: requireToken, tokenOk })
  if (!tokenOk) return res.status(200).render('setup_blocked', { logoUrl: res.locals.logoUrl, admins: c, tokenRequired: requireToken, tokenOk })
  const { name, username, email, password, confirm_password } = req.body
  const errors = []
  const form = { name: String(name || ''), username: String(username || ''), email: String(email || '') }
  if (!form.name.trim()) errors.push('Nome é obrigatório')
  if (form.username.length < 5 || form.username.length > 32) errors.push('Usuário deve ter entre 5 e 32 caracteres')
  if (!validator.isEmail(form.email || '')) errors.push('Email inválido')
  if (!password || password.length < 8 || password.length > 32) errors.push('Senha deve ter entre 8 e 32 caracteres')
  if (password !== confirm_password) errors.push('Confirmação de senha diferente')

  let activePool = getPool()
  if (!activePool) {
    const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME, DB_TABLE_PREFIX, SAVE_ENV } = req.body
    if (!DB_HOST || !DB_USER || !DB_NAME) return res.status(400).render('setup', { logoUrl: res.locals.logoUrl, hasPool: false, prefix: DB_TABLE_PREFIX || '', errors: ['Configuração de banco incompleta'], form })
    if (errors.length) return res.status(400).render('setup', { logoUrl: res.locals.logoUrl, hasPool: false, prefix: DB_TABLE_PREFIX || '', errors, form })
    if (DB_TABLE_PREFIX) {
      const sanitized = String(DB_TABLE_PREFIX).replace(/[^A-Za-z0-9_]/g, '')
      process.env.DB_TABLE_PREFIX = sanitized
    }
    activePool = mysql.createPool({ host: DB_HOST, port: DB_PORT ? Number(DB_PORT) : 3306, user: DB_USER, password: DB_PASS, database: DB_NAME, waitForConnections: true, connectionLimit: 10 })
    await ensureUsersTable(activePool)
    await ensureSessionsTable(activePool)
    setPool({ host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASS, database: DB_NAME })
  } else {
    if (errors.length) return res.status(400).render('setup', { logoUrl: res.locals.logoUrl, hasPool: true, prefix: process.env.DB_TABLE_PREFIX || '', errors, form })
    await ensureUsersTable(activePool)
    await ensureSessionsTable(activePool)
  }
  try {
    const password_hash = await hashPassword(password)
    await createAdmin({ name: form.name.trim(), username: form.username.trim(), email: form.email.trim(), password_hash })
  } catch (e) {
    const msg = (e && e.code === 'ER_DUP_ENTRY') ? 'Usuário ou email já cadastrado' : (e && e.message) ? e.message : 'Falha ao criar usuário'
    return res.status(400).render('setup', { logoUrl: res.locals.logoUrl, hasPool: true, prefix: process.env.DB_TABLE_PREFIX || '', errors: [msg], form })
  }
  res.redirect('/login')
})

module.exports = router
