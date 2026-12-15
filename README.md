# Portfolio — Physics · Materials Science · Machine Learning

A personal portfolio site built with React + Vite + TypeScript + Tailwind CSS (frontend) and FastAPI + SQLite (backend).

---

## Project Structure

```
portfolio/
├── PLAN.md           — full design and implementation plan
├── README.md         — this file
├── frontend/         — React + Vite + TypeScript + Tailwind
└── backend/          — FastAPI + SQLite
```

---

## Running Locally

### Prerequisites

- Node.js ≥ 18
- Python ≥ 3.11
- npm or pnpm

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`

---

### Backend

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt

# First run: seed the database
python seed.py

# Start the server
uvicorn main:app --reload --port 8000
```

Runs on `http://localhost:8000`  
API docs available at `http://localhost:8000/docs`

#### Environment variables

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | SQLite file path | `sqlite:///./portfolio.db` |
| `ALLOWED_ORIGINS` | Comma-separated frontend URLs for CORS | `http://localhost:5173` |
| `SMTP_HOST` | (Optional) SMTP host for email | — |
| `SMTP_PORT` | (Optional) SMTP port | `587` |
| `SMTP_USER` | (Optional) SMTP username | — |
| `SMTP_PASS` | (Optional) SMTP password | — |
| `CONTACT_TO_EMAIL` | (Optional) Email address to forward contact messages to | — |

---

## Deployment

### Frontend — Vercel

1. Push repo to GitHub
2. Import repo in Vercel, set **Root Directory** to `frontend`
3. Vercel auto-detects Vite; no extra config needed beyond `vercel.json`
4. Set env var `VITE_API_URL` to your Render backend URL

### Backend — Render

1. In Render dashboard, create a **Web Service**, point to the `backend/` directory
2. Build command: `pip install -r requirements.txt && python seed.py`
3. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables from `.env.example` in Render's dashboard

> **Note:** Render's free tier has a ~50s cold start after 15 minutes of inactivity. The frontend handles this gracefully with a loading state on the contact form.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v3 (custom design tokens) |
| Animations | Framer Motion |
| 3D hero | @react-three/fiber + @react-three/drei |
| Charts | D3.js v7 |
| Equations | KaTeX |
| QR generation | qrcode |
| Backend framework | FastAPI |
| Database ORM | SQLModel |
| Database | SQLite |
| Server | Uvicorn |
