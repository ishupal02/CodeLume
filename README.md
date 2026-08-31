# CodeLume

**One Coding Identity. Every Platform. One Progress.**

CodeLume is a unified coding-progress platform. The long-term vision is to bring
a developer's activity from multiple competitive programming and practice
platforms — LeetCode, CodeChef, GeeksforGeeks, HackerRank, and Codeforces —
into a single profile and dashboard, so progress across the whole coding
journey can be tracked in one place instead of five.

## Current Status

🚧 **Foundation stage.** This repository currently contains only the initial
project scaffolding: a React + Vite + Tailwind frontend and a Node.js +
Express backend, wired up to run locally.

Not yet implemented (intentionally):
- Authentication / login / signup
- Database (PostgreSQL is planned)
- Coding-platform APIs, scraping, or integrations
- Dashboard, streaks, achievements, XP, analytics
- Public profiles

These will be built in later steps.

## Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**Database (planned)**
- PostgreSQL

## Project Structure

```text
CodeLume/
├── client/                 # React + Vite + Tailwind frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── hooks/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/                 # Node.js + Express backend
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       │   └── platforms/  # placeholders for future integrations
│       │       ├── leetcode/
│       │       ├── codechef/
│       │       ├── geeksforgeeks/
│       │       ├── hackerrank/
│       │       └── codeforces/
│       ├── middleware/
│       ├── models/
│       ├── utils/
│       └── server.js
│
├── .gitignore
├── README.md
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### 1. Install dependencies

```bash
# Frontend
cd client
npm install

# Backend (in a separate terminal)
cd server
npm install
```

### 2. Run the frontend

```bash
cd client
npm run dev
```
Runs at http://localhost:5173

### 3. Run the backend

```bash
cd server
npm run dev
```
Runs at http://localhost:4000 — check http://localhost:4000/health

## Notes

The `server/src/services/platforms/*` folders are placeholders for future
per-platform integration logic (LeetCode, CodeChef, GeeksforGeeks,
HackerRank, Codeforces). They are intentionally empty at this stage.
