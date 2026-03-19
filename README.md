# Md Adnan Qaisar — Portfolio

Professional portfolio built with React + Tailwind CSS (frontend) and Node.js + Express + MongoDB (backend).

## Project Structure

```
portfolio-v2/
├── frontend/         ← Vite + React + Tailwind CSS
└── backend/          ← Node.js + Express + MongoDB
```

## Setup

### Backend
```bash
cd backend
npm install
# Fill in .env values:
# MONGO_URI=your_mongodb_connection_string
# EMAIL_USER=your_gmail
# EMAIL_PASS=your_gmail_app_password
# PORT=5000
npm run dev
```

### Frontend
```bash
cd frontend
npm install
# Fill in .env:
# VITE_BACKEND_URL=http://localhost:5000
npm run dev
```

## Photos
Your photos are already included in `frontend/public/images/`:
- `adnan-podium.jpg` → Hero section
- `adnan-suit.jpg`   → About section

## Deployment
- **Frontend** → Vercel (connect GitHub repo, set `VITE_BACKEND_URL` in environment variables)
- **Backend** → Render (set all `.env` variables in Render dashboard)
