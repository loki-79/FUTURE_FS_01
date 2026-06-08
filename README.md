# LeadCRM — FastAPI + React + MongoDB

## Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env         # edit with your MongoDB URI
python seed.py               # creates admin + sample leads
uvicorn main:app --reload    # runs on http://localhost:8000
```

API docs: http://localhost:8000/docs

## Frontend Setup

```bash
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:8000" > .env
npm start                    # runs on http://localhost:3000
```

## Login
- Email: admin@leadcrm.com
- Password: Admin@123

## Features
- JWT auth with protected routes
- Lead CRUD — create, view, edit, delete
- Status updates — New / Contacted / Qualified / Converted / Lost
- Notes per lead with delete
- Follow-up scheduling with toggle complete
- Dashboard with stats, charts, recent leads
- Search + filter by status/source
- Pagination

## Stack
- Backend: FastAPI, Motor (async MongoDB), Pydantic, JWT
- Frontend: React, React Router, Context API, CSS variables
- Database: MongoDB
