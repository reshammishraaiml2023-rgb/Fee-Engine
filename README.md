# FitMind AI — Personal AI Nutrition & Fitness Coach

A modern SaaS web application built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Recharts**, **Framer Motion**, and **Lucide React**.

## Features
- **Landing Page**: Command-search hero with suggestion chips, dashboard preview, workflow comparison cards, feature grid, 3-step guide, illustrative pricing table, and footer.
- **Dashboard Overview**: Daily calories, protein, carbs, fats, today's workout & meal summary, weekly progress chart, and recent AI recommendations.
- **AI Fitness Coach**: ChatGPT-style interface with conversation history sidebar, suggested prompts, auto-resizing input, typing indicator, structured response cards/tables, and SSE streaming client prepared for FastAPI.
- **Nutrition Planner & Food Library**: Breakfast, Lunch, Evening Snacks, and Dinner meal cards with macro tracking and searchable food catalog.
- **Workout Planner**: 7-day calendar with sets, reps, rest times, duration, and Beginner/Intermediate/Advanced filters.
- **Progress Tracker**: Recharts analytics for weight history, calorie intake, protein adherence, and workout consistency.
- **Profile & Onboarding**: Validated form with metric units, dietary preferences, allergies, and training availability.

## Setup & Run Instructions

```bash
# 1. Install dependencies
npm install

# 2. Configure the frontend
# Copy .env.example to .env, then set VITE_API_BASE_URL.
# Keep VITE_USE_MOCK_API=false to use the live backend.

# 3. Start the frontend
npm run dev

# 4. Type-check & build for production
npm run build
```

## Backend Integration
The frontend reads `VITE_API_BASE_URL` (default `http://localhost:8000`) and sends login, registration, and AI Coach requests to the FastAPI backend. Set `VITE_USE_MOCK_API=true` only when you want the local demo experience.

The backend loads environment variables from the project-root `.env` and then `backend/.env` (the root file takes precedence). Put `GEMINI_API_KEY` in either file; it is read only by Python and is not exposed to browser code.

```powershell
# In a second terminal, from the project root:
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
python -m uvicorn app.main:app --app-dir backend --reload
```

The backend creates its local SQLite database on startup and seeds a demo account: `aarav.sharma@example.com` / `fitmind123`. You can also register a new account. Start the frontend with `npm run dev` in another terminal.

## Vercel Deployment

This repository includes a FastAPI entry point for Vercel under `api/index.py`.

In Vercel Project Settings, set these Environment Variables:

```text
VITE_API_BASE_URL=same-origin
GEMINI_API_KEY=<your-new-Gemini-api-key>
JWT_SECRET_KEY=<a-long-random-secret>
CORS_ORIGINS=<your-vercel-app-origin>
```

Redeploy after changing environment variables. Do not paste or commit the Gemini API key in source code.

For persistent accounts and data, also set `DATABASE_URL` to a PostgreSQL connection string. For example:

```text
DATABASE_URL=postgresql://username:password@host/database
```
