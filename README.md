# VacationApp

A full-stack vacation management system built for the John Bryce Full Stack course.

**GitHub:** https://github.com/DoronPrigal/vacations_project3.git

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript + Vite |
| Backend | Node.js + Express + TypeScript |
| Database | MySQL 8.4 |
| Auth | JWT + bcrypt |
| AI | OpenAI API |

---

## Features

- Browse vacation packages with filters (All / Liked / Active / Not Started)
- Pagination (9 vacations per page)
- Like/Unlike vacations (regular users)
- Admin dashboard: Add, Edit, Delete vacations
- Reports page with bar chart and CSV export
- AI travel recommendations (OpenAI)
- MCP chat — ask questions about the database

---

## Running with Docker

### Prerequisites
- Docker Desktop installed and running

### 1. Create a `.env` file in the root folder:
```
OPENAI_API_KEY=your_openai_api_key_here
LLM_BASE_URL=https://api.openai.com/v1
LLM_MODEL=gpt-4.1-mini
```

### 2. Start all services:
```bash
docker compose up -d --build
```

### 3. Open in browser:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **phpMyAdmin:** http://localhost:8080

### Default admin account:
- Email: `admin@vacation.com`
- Password: `admin1234`

### Stop all services:
```bash
docker compose down
```

---

## Running Locally (without Docker)

### Prerequisites
- Node.js 20+
- MySQL 8 running on port 3306

### Backend
```bash
cd Backend
npm install
# Edit .env with your DB credentials
npx tsc
node dist/seed.js   # seed the database (first time only)
node dist/index.js
```

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

---

## Project Structure

```
Doron_Prigal/
├── Database/       — SQL init script + docker-compose for DB only
├── Backend/        — Node.js + Express + TypeScript API
└── Frontend/       — React + TypeScript SPA
```

---

## Developer

**Name:** Doron Prigal  
**Course:** Full Stack Development — John Bryce  
**Year:** 2026
