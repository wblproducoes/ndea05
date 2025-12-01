const path = require('path')
const http = require('http')
const { Server } = require('socket.io')
const express = require('express')
const helmet = require('helmet')
const cookieParser = require('cookie-parser')
const morgan = require('morgan')
const { logger } = require('./config/logger')
const session = require('express-session')
const MySQLStore = require('express-mysql-session')(session)
const csrf = require('csurf')
const { pool } = require('./config/db')
const { table } = require('./config/tables')
const authMw = require('./app/middlewares/auth')
const authSvc = require('./app/services/auth')
require('dotenv').config()

const app = express()

app.set('views', path.join(__dirname, 'app', 'views'))
app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())
app.use(helmet())
app.use(require('./app/middlewares/sanitize').sanitizeBody)
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
const sessionOptions = {
  secret: process.env.SESSION_SECRET || 'dev_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: false }
}
if (pool) sessionOptions.store = new MySQLStore({ schema: { tableName: table('sessions'), columnNames: { session_id: 'session_id', expires: 'expires', data: 'data' } } }, pool)
app.use(session(sessionOptions))
app.use(authMw.idleTimeout(15))
app.use(csrf())
app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken()
  res.locals.logoUrl = process.env.SITE_LOGO_URL || '/img/logo.svg'
  next()
})

app.get('/', (req, res) => {
  res.redirect('/login')
})

const routes = require('./app/routes')
const rateLimit = require('express-rate-limit')
const loginLimiter = rateLimit({ windowMs: Number(process.env.LOGIN_RATE_WINDOW_MS || 60000), max: Number(process.env.LOGIN_RATE_MAX || 5) })
app.use('/login', loginLimiter)
app.use(routes)

const server = http.createServer(app)
const io = new Server(server)
io.on('connection', socket => {
  socket.emit('notify', { title: 'Bem-vindo', message: 'Conectado ao painel' })
})
const PORT = process.env.PORT || 3000
server.listen(PORT)
logger.info('Server started', { port: PORT })
module.exports = app

app.use((req, res) => {
  res.status(404).render('404')
})

app.use((err, req, res, next) => {
  res.status(500).render('500')
})
