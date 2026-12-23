# StockFlow

StockFlow is a full-stack inventory management application.

## Repository structure

- `frontend/` — React, TypeScript, Vite and Tailwind CSS application.
- `backend/` — Node.js, Express and MongoDB API.

## Requirements

- Node.js 20+
- MongoDB (local instance or MongoDB Atlas)

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Set MONGODB_URI and other values in .env
npm run dev
```

API health check: http://localhost:5000/api/health

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite runs at http://localhost:5173. API requests can use the `/api` prefix; the Vite development server proxies them to the backend.

## Environment variables

Never commit your real `.env` file. Use `backend/.env.example` as the template.
