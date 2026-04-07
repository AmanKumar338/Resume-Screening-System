# AI-Based Resume Screening System

## Structure
- `frontend/` → React + Vite dashboard
- `backend/` → Flask + NLP/ML API

## Local run

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Deployment
- Frontend: Vercel
- Backend: Render

Set `VITE_API_URL` in the frontend environment to your Render backend URL.
