# Semantix Lab

This project now includes:

- React + Vite frontend
- Express backend API
- JWT-based authentication endpoints

## 1) Environment Setup

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Required environment variables:

- `PORT` backend port (default `5000`)
- `JWT_SECRET` strong random secret for token signing
- `FRONTEND_URL` frontend origin (default `http://localhost:5173`)

## 2) Install Dependencies

```bash
npm install
```

## 3) Run Full Stack App

```bash
npm run dev
```

This starts:

- Frontend on `http://localhost:5173`
- Backend on `http://localhost:5000`

## 4) Auth API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (requires `Authorization: Bearer <token>`)

## 5) Quick Test User Creation

Since the UI currently has only login, create a user once using register endpoint.

Example:

```bash
curl -X POST http://localhost:5000/api/auth/register \
	-H "Content-Type: application/json" \
	-d '{"name":"Admin User","email":"admin@semantix.com","password":"admin123"}'
```

Then login from the app using:

- Email: `admin@semantix.com`
- Password: `admin123`

## 6) Notes

- Frontend calls backend routes through Vite proxy (`/api` -> `http://localhost:5000`).
- Passwords are hashed using `bcryptjs`.
- Login token is stored in browser `sessionStorage`.
- User data is currently stored in-memory in the backend process (not persisted across server restarts).
