# CampusConnect

A centralized campus platform connecting students, clubs, faculty, and admins — built with React, Node/Express, and MongoDB.

## Features

- **Auth & role management** — student / club_admin / faculty / admin roles with JWT auth
- **Student profiles** — bio, skills, interests, achievements (styled as a campus ID badge)
- **Clubs** — create, join/leave, post club-only announcements
- **Events** — workshops/competitions/seminars, registration with capacity limits (styled as ticket stubs)
- **Announcements** — campus-wide notices with category, priority, and audience targeting (styled as a pinned notice board)
- **Discussions** — threads with replies and upvotes
- **Real-time notifications** — via Socket.io, triggered by announcements, event creation, and club posts
- **Analytics dashboard** — community breakdown by role, top clubs, event registrations (admin/faculty/club_admin only)

## Tech stack

- **Frontend:** React + Vite, Tailwind CSS, React Router, Axios, Socket.io client
- **Backend:** Node.js, Express, MongoDB + Mongoose, JWT + bcrypt, Socket.io

## Getting started

### 1. Backend

```bash
cd backend
cp .env.example .env
# edit .env: set MONGO_URI (MongoDB Atlas or local) and a JWT_SECRET
npm install
npm run seed     # optional: populates demo accounts + sample clubs/events
npm run dev       # starts on http://localhost:5000
```

Demo accounts created by `npm run seed` (password for all: `password123`):

| Role | Email |
|---|---|
| Admin | admin@campusconnect.edu |
| Faculty | faculty@campusconnect.edu |
| Club Admin | clubadmin@campusconnect.edu |
| Student | student@campusconnect.edu |

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev       # starts on http://localhost:5173
```

Open http://localhost:5173 — the login page has one-click buttons to fill in each demo account.

## Project structure

```
backend/
  config/db.js          MongoDB connection
  models/                User, Club, Event, Announcement, Discussion, Notification
  controllers/           Route handlers, one per resource
  routes/                Express routers, one per resource
  middleware/             JWT auth + role guard, error handler
  utils/notify.js        Creates + emits real-time notifications
  server.js               App entry, mounts routes & Socket.io
  seed.js                 Demo data

frontend/
  src/context/           Auth + notification React contexts
  src/services/api.js    Axios client with auth interceptor
  src/components/        Navbar, cards, protected route, notification bell
  src/pages/              One page per feature area
```

## Notes on deployment

- **Database:** MongoDB Atlas free tier works well — put the connection string in `MONGO_URI`.
- **Backend:** deploys cleanly to Render, Railway, or Fly.io. Set `CLIENT_URL` to your deployed frontend origin (used for CORS).
- **Frontend:** deploys cleanly to Vercel or Netlify. Set `VITE_API_URL` to your deployed backend's `/api` URL.
- Free-tier backends (e.g. Render) cold-start after inactivity — hit the root URL once before a live demo.
