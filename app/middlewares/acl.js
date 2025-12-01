function requireRole(...roles) {
  return (req, res, next) => {
    const role = req.session?.user?.role
    if (role && roles.includes(role)) return next()
    res.status(403).send('Forbidden')
  }
}

module.exports = { requireRole }
