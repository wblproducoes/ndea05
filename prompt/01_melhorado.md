# Painel de Administração em Node.js (Express) + MySQL/MariaDB

## Objetivo
Criação de um Painel de Administração moderno, seguro e responsivo utilizando Node.js, Express, MySQL/MariaDB, Bootstrap 5.3, JavaScript e Socket.IO, compatível com cPanel/Passenger.

## Tecnologias
- Node.js + Express
- MySQL/MariaDB (mysql2/promise)
- Bootstrap 5.3
- Socket.IO
- Express-session
- Helmet, CSRF, Sanitização
- Arquitetura MVC
- EJS ou HTML com layouts

## Funcionalidades
### Página de Login
- Validação (login 5–32 chars, senha 8–32)
- CSRF Token
- Rate limiting
- Rejeitar ataques XSS/SQLi
- Logo superior

### Dashboard
- Navbar com:
  - Logo (via URL fornecida)
  - Nome do usuário
  - Foto do perfil
  - Dropdown com: meus dados, alterar senha, alterar foto, sair
- Título e subtítulo
- Cards estatísticos
- Notificações em tempo real via Socket.IO
- Rodapé responsivo

## Segurança
- CSRF ativo
- Helmet
- Escapagem de HTML
- Queries preparadas
- Senhas com bcrypt

## Banco de Dados
Tabela `users` com:
- id, name, username, email, password_hash, avatar, role, status, timestamps

## Regras
- Dashboard acessível apenas autenticado
- Compatível com mobile
- Compatível com cPanel/Passenger
- Sanitização global
- Middleware de idle timeout
- Logs de sistema
- API REST opcional

## Estrutura de Pastas
/app
  /controllers
  /models
  /services
  /middlewares
  /routes
  /views
/public
  /css /js /img
/config
/database
.env
app.js
package.json

## Extras
- Dark mode
- ACL por níveis
- Logs em real time
- Páginas 404/500
