# PayPulse

SME payslip and cashflow audit tracker.

## Phase 1 status

This phase establishes the repository, Django project configuration, React/Vite application shell, shared design tokens, and local development instructions. Audit models, authentication flows, API endpoints, and financial calculations are intentionally scheduled for later phases.

## Stack

- Backend: Python, Django, Django REST Framework
- Frontend: React, Vite, Bootstrap 5
- Local database: SQLite
- Production database: PostgreSQL (configured through environment variables)

## Requirements

- Python 3.11+
- Node.js 20+
- npm

## Backend setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # Windows: copy .env.example .env
python manage.py check
python manage.py migrate
python manage.py runserver
```

The backend will be available at `http://127.0.0.1:8000/`.

## Frontend setup

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env             # Windows: copy .env.example .env
npm run dev
```

The frontend will be available at the URL printed by Vite (normally `http://localhost:5173/`).

## Phase 1 notes

- The frontend currently contains a designed application shell and illustrative dashboard content. It is not yet connected to live API data.
- The theme control switches between light and dark appearance.
- API requests are configured to use `VITE_API_BASE_URL`.
- Do not put secrets in frontend environment variables. Vite variables are public in the browser.

## Development phases

1. Project setup and architecture.
2. Audit models and authoritative financial calculation service.
3. API endpoints, authentication, and permissions.
4. Backend tests and realistic seed data.
5. Frontend design system and application shell.
6. Dashboard and record workflows connected to the API.
7. Reporting, responsive refinement, and accessibility.
8. Final verification, documentation, and deployment preparation.
