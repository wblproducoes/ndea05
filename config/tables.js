function sanitizePrefix(p) {
  return String(p || '').replace(/[^A-Za-z0-9_]/g, '')
}

function table(name) {
  const prefix = sanitizePrefix(process.env.DB_TABLE_PREFIX || '')
  return `${prefix}${name}`
}

module.exports = { table }
