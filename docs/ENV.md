# Variáveis de Ambiente

- `NODE_ENV`: development | production
- `PORT`: porta do HTTP (Passenger define automaticamente em produção)
- `BASE_URL`: URL base pública
- `SITE_LOGO_URL`: URL da logo exibida na Navbar
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`: credenciais do MySQL/MariaDB
- `DB_TABLE_PREFIX`: prefixo para nomes de tabelas (ex.: `ndea_`)
- `SESSION_SECRET`: segredo de sessão
- `CSRF_COOKIE`: habilitar cookie para CSRF
- `LOGIN_RATE_MAX`, `LOGIN_RATE_WINDOW_MS`: limites do rate limiting
- `SETUP_TOKEN`: token opcional para proteger `/setup/admin`
- `FORCE_SETUP`: se `1`, permite `/setup` mesmo com admin existente (requer `SETUP_TOKEN` se definido)
