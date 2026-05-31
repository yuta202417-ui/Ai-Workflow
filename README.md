# Agentflow_AI

AI operations automation platform built phase by phase from `specs.md`.

## Phase 1

Phase 1 provides:

- Express API with security middleware and Socket.IO initialization
- MongoDB connection with an explicit in-memory development fallback
- Registration, login, JWT sessions, and `/api/auth/me`
- Next.js Pages Router client with Zustand session persistence
- Authentication-aware landing page, login, register, protected dashboard, and AppShell

## Run locally

1. Copy `server/.env.example` to `server/.env`.
2. Copy `client/.env.local.example` to `client/.env.local`.
3. Run `npm run install:all`.
4. Run `npm run dev:server`.
5. In a second terminal, run `npm run dev:client`.
6. Open `http://localhost:3000`.

`MONGODB_URI` may be left blank during Phase 1 development. The server will clearly report that it is using temporary in-memory storage. Accounts created in memory mode disappear when the server restarts.

## Completed phases

Phases 2 through 6 add visual workflow CRUD, AI prompt generation with deterministic fallback, multi-agent execution, encrypted integration credentials, optional BullMQ Redis queues, Socket.IO timelines, and persisted notifications. Leave `REDIS_URL` blank to use the in-memory queue during local development.
