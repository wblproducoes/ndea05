function requireAuth(req, res, next) {
  if (req.session && req.session.user) return next()
  res.redirect('/login')
}

function requireGuest(req, res, next) {
  if (req.session && req.session.user) return res.redirect('/dashboard')
  next()
}

function idleTimeout(minutes) {
  const ms = minutes * 60 * 1000
  return (req, res, next) => {
    const now = Date.now()
    if (req.session) {
      const last = req.session.lastActivity || now
      if (now - last > ms) {
        req.session.destroy(() => res.redirect('/login'))
        return
      }
      req.session.lastActivity = now
    }
    next()
  }
}

function noCache(req, res, next) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
  res.setHeader('Pragma', 'no-cache')
  res.setHeader('Expires', '0')
  res.setHeader('Surrogate-Control', 'no-store')
  next()
}

module.exports = { requireAuth, idleTimeout, requireGuest, noCache }
