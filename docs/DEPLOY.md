# Deploy em cPanel (Passenger)

- Criar App Node.js no cPanel e apontar para `app.js`.
- Definir variáveis `.env` no ambiente do app (DB, SESSION_SECRET, SITE_LOGO_URL).
- Instalar dependências via interface (Run `npm install`).
- Subir diretório `public/` e garantir permissões de escrita em `public/uploads/avatars/`.
- Opcional: definir `SETUP_TOKEN` e acessar `/setup/admin?t=SEU_TOKEN` para criar o primeiro admin.
- Reiniciar a aplicação pelo botão `Restart App`.

## Assets Locais do Bootstrap
- Certifique-se de que os arquivos existam em:
  - `public/vendor/bootstrap/css/bootstrap.min.css`
  - `public/vendor/bootstrap/js/bootstrap.bundle.min.js`
- Se usar npm: instale `bootstrap@5.3.3` e copie de `node_modules/bootstrap/dist` para `public/vendor/bootstrap`.
- As views já apontam para `/vendor/bootstrap/...`, não é necessário alterar o servidor.
