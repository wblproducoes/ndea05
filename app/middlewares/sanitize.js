const xss = require('xss')

function sanitizeBody(req, res, next) {
  if (req.body && typeof req.body === 'object') {
    for (const k of Object.keys(req.body)) {
      const v = req.body[k]
      if (typeof v === 'string') req.body[k] = xss(v.trim())
    }
  }
  next()
}

module.exports = { sanitizeBody }
