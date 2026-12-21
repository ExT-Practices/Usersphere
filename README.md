# UserSphere

UserSphere has a React/Vite frontend in `frontend/react` and an Express API in `backend`, backed by MySQL.

## Requirements

- Node.js 20+ and npm
- MySQL 8+

## Configure

Create the database tables by running `backend/database/schema.sql` with a MySQL client.

Copy `.env.example` to `.env` from the project root:

   ```powershell
   Copy-Item .env.example .env
   ```

Set `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, and `MYSQL_DATABASE`. Set `JWT_SECRET` to a unique random value of at least 32 characters. For example:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Run the frontend

From the project root, run:

```powershell
npm --prefix frontend/react run dev
```

Vite reads the root `.env`. `FRONTEND_URL` sets the exact frontend host and port; it will fail instead of silently switching ports if that port is occupied. `VITE_API_URL` sets the API origin used by the frontend. Keep both values aligned with the API's `FRONTEND_URL` and `PORT`.

## Run the backend

Open a second terminal at the project root and run:

```powershell
node backend/server.js
```

The API starts after connecting to MySQL and preparing the tables. Check it at `http://localhost:4000/api/health`.

## Optional configuration

- Owner registration is disabled until you set `OWNER_REGISTRATION_CODE` in `.env`. Keep this code private; regular registration creates user accounts only.
- Password reset email uses SMTP by default. To test locally without sending email, keep `SMTP_MODE=console` and `NODE_ENV=development`; reset links are printed in the API terminal. For real email, set `SMTP_MODE=smtp` and configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, and optionally `SMTP_FROM`. Gmail requires a Google App Password.
- Profile images are stored in `uploads/` by default. Set `UPLOAD_DIR` to use another directory. Do not commit uploaded files or secrets.

## Project layout

```text
backend/        Express API, validation, and MySQL schema
frontend/react/ React/Vite application
uploads/        Runtime profile-image storage
```

## Other commands

```sh
npm --prefix frontend/react run build
npm --prefix frontend/react run lint
```

The API includes registration, login, password reset, profile and image updates, notifications, support requests, account settings, and dashboard endpoints. All API routes are under `/api`; authenticated routes require `Authorization: Bearer <token>`.
