# Lumora - Action-Based Food Sharing Platform

Lumora is now action-first: any authenticated user can perform all core actions:
- Donate food
- Claim food
- Volunteer for delivery
- Track personal impact

No role selection is required.

## Tech Stack
- Backend: Node.js + Express + MySQL
- Frontend: React + React Router + Vite

## Backend API (Action-Based)

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/auth/impact-summary`

### Donations
- `POST /api/donations` -> create food donation
- `GET /api/donations` -> list available food
- `GET /api/donations/me` -> list my donations

### Claims
- `POST /api/claims` -> claim food (`{ donationId }`)
- `GET /api/claims/me` -> my claimed food

### Volunteer
- `GET /api/volunteer/open` -> open delivery tasks
- `POST /api/volunteer` -> accept delivery task (`{ donationId }`)
- `PATCH /api/volunteer/:id` -> update task status (`accepted|picked_up|delivered`)
- `GET /api/volunteer/me` -> my volunteer tasks

## Database Tables
- `users`
- `donations`
- `claims`
- `volunteer_tasks`

## Frontend Routes
- `/app/home`
- `/app/donate`
- `/app/receive`
- `/app/volunteer`
- `/app/impact`

## Run

### Backend
```bash
cd backend
npm install
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Demo Accounts
Password for all: `password123`
- `action@lumora.app`
- `noah@lumora.app`
- `ava@lumora.app`

## Demo Flow (Single User)
1. Login as `action@lumora.app`
2. Go to **Donate Food** and create donation
3. Go to **Receive Food** and claim an available donation
4. Go to **Volunteer** and accept then deliver a task
5. Go to **Impact** to see totals update
