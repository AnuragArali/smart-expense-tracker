# ExpenseAI — Smart Expense Tracker

Full-stack personal finance tracker built with React, Vite, Tailwind CSS, Express, MongoDB, and Google Gemini AI.

## Features

- **Authentication & Profile**: JWT-based registration/login, profile updates, and avatar uploads.
- **Expenses & Income**: Full CRUD, search, category/date-range/sort filtering, and receipt OCR scanning (`tesseract.js` + Gemini).
- **Monthly Budgets & Notifications**: Monthly budget tracking, progress indicators, and automated budget alerts.
- **Analytics & Reports**: Interactive charts (`recharts`), Excel export, PDF export, and Gmail financial report emails.
- **AI Financial Assistant**: Persistent chat conversations and AI-generated spending insights powered by `@google/genai`.

## Project Structure

```text
├── client/                  # React + Vite frontend
├── server/                  # Express + MongoDB backend
├── .github/workflows/ci.yml # GitHub Actions CI workflow
├── docker-compose.yml       # Full-stack Docker setup (MongoDB + API + Nginx SPA)
└── Jenkinsfile              # Declarative Jenkins CI/CD pipeline
```

## Environment Variables

Copy the example environment files before running locally or via Docker:

- Backend: copy `server/.env.example` to `server/.env`
- Frontend (optional): copy `client/.env.example` to `client/.env`
- Docker Compose: copy `.env.example` to `.env`

### Server Variables (`server/.env`)

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Express API port | `5000` |
| `MONGO_URI` | MongoDB connection string | — |
| `JWT_SECRET` | Secret used to sign JWT tokens | — |
| `GEMINI_API_KEY` | Google Gemini API key | — |
| `GEMINI_MODEL` | Gemini model ID | `gemini-2.0-flash` |
| `EMAIL_USER` | Gmail address for email reports | — |
| `EMAIL_PASS` | Gmail app password | — |
| `CLIENT_URL` | Primary frontend origin for CORS | — |
| `CORS_ORIGINS` | Additional comma-separated CORS origins | — |

## Local Development

```bash
# Terminal 1: Backend
cd server
cp .env.example .env
npm ci
npm run dev

# Terminal 2: Frontend
cd client
npm ci
npm run dev
```

The Vite dev server runs on `http://localhost:5173` and proxies `/api` and `/uploads` requests to `http://localhost:5000`.

## Tests, Lint & Build

```bash
# Backend unit tests
cd server
npm test

# Frontend lint & production build
cd client
npm run lint
npm run build
```

## Deploy with Docker / Git / Jenkins

### 1. Docker Compose

```bash
cp .env.example .env
# Edit .env with your JWT_SECRET and GEMINI_API_KEY
docker compose up -d --build
```

Verify health:

```bash
curl http://localhost:5000/api/health
```

### 2. Deploy via Git

1. Commit and push to your remote repository (`main` or `master`):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push -u origin main
   ```
2. GitHub Actions (`.github/workflows/ci.yml`) automatically runs server tests, client ESLint, and client production build on every push and pull request.
3. For PaaS platforms connected to Git (e.g. Render, Railway, VPS):
   - **Backend service**: root directory `server`, build command `npm ci`, start command `npm start`, health check path `/api/health`.
   - **Frontend static site**: root directory `client`, build command `npm ci && npm run build`, publish directory `dist`, env `VITE_API_URL=https://<your-api-domain>/api`.

### 3. Deploy via Jenkins

1. Create a **Pipeline** (or **Multibranch Pipeline**) job in Jenkins pointing to this Git repository and `Jenkinsfile`.
2. Add Jenkins credentials (optional for Docker deployment stage):
   - `jwt-secret` (Secret text)
   - `gemini-api-key` (Secret text)
3. Ensure Node.js 22+ (and Docker with `docker compose` for container deployment) is installed on the Jenkins agent.
4. Trigger the build (or push to `main`/`master` via Git webhook). The pipeline runs:
   - Parallel dependency installation (`server` & `client`)
   - Client ESLint & server tests
   - Client Vite production build & artifact archiving (`client/dist/**`)
   - Docker Compose build, deployment, and `/api/health` verification
   ## Jenkins CI/CD Test

This project uses Jenkins for continuous integration and automated builds.

Last updated: Testing automatic GitHub integration.
