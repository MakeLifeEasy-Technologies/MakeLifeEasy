# MakeLifeEasy Local Run Guide

This guide runs the web frontend, FastAPI backend, and PostgreSQL database locally on macOS.

## Prerequisites

- Node.js 20.9+ and npm
- Python 3.12+
- Docker Desktop (running) or a local PostgreSQL 16 server

## 1. Prepare the environment

Open a terminal at the repository root (`MakeLifeEasy/`) and create your local environment file:

```bash
cp .env.example .env
```

The example settings are for local development only. Do not commit `.env` or use its placeholder credentials in production.

## 2. Start PostgreSQL

### Option A: Docker Desktop

With Docker Desktop running, from the repository root:

```bash
docker compose up -d db
```

This starts the local PostgreSQL database using the development credentials in `docker-compose.yml`.

### Option B: PostgreSQL desktop/server app

**pgAdmin 4 is a database client/management tool; registering a server in pgAdmin does not install or start PostgreSQL itself.** Start an actual PostgreSQL server first (for example, install and launch Postgres.app, initialize its data directory, and start the server). A running server must listen on `localhost:5432` before pgAdmin or this API can connect.

In pgAdmin, register/connect to that running server using its configured host, port, and login. The MakeLifeEasy `.env` expects a database named `makelifeeasy`, a login named `makelifeeasy`, and the local-only password `makelifeeasy`. If your PostgreSQL app initialized a different administrator login, connect with that administrator first, then create the project role and database in pgAdmin's Query Tool:

```sql
CREATE ROLE makelifeeasy WITH LOGIN PASSWORD 'makelifeeasy';
CREATE DATABASE makelifeeasy OWNER makelifeeasy;
```

If pgAdmin reports “connection refused” at `localhost:5432`, the PostgreSQL server process is not running at that address/port yet; changing the database password will not fix that. Start the server app and verify its listening port first. If port `5432` is occupied/configured differently, update `DATABASE_URL` in `.env` to match the actual port.

## 3. Start the frontend

Open a terminal at the repository root:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 4. Start the backend

Open a **second terminal** at the repository root, then run:

```bash
cd backend
source .venv/bin/activate
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

The `.venv` virtual environment is included in this development workspace setup. If it is missing, create and install it first:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
```

If you have just created the environment, continue with the migration and `uvicorn` commands above.

## Local endpoints

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:8000](http://localhost:8000)
- Interactive API documentation: [http://localhost:8000/docs](http://localhost:8000/docs)
- API health check: [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)

## Stop services

- Stop the frontend and backend with `Ctrl+C` in their respective terminals.
- Stop the local database from the repository root:

```bash
docker compose down
```

This keeps the database volume. To also erase the local database data, run `docker compose down -v` (this permanently deletes the local database volume).

## Current functionality note

The homepage and category/image interactions are a frontend preview. Account registration, persistent votes, patron billing, seller checkout, and admin review screens are not implemented yet. The backend currently provides its initial API foundation and health endpoint.
