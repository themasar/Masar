# Masar (مسار) — Frontend

Masar is an Egyptian edtech platform for Computer Science and IT students. It helps students choose the right specialization track (AI, Backend, Frontend, Mobile, Software Testing) through a personality/thinking-style assessment, then generates a personalized learning roadmap built from curated external content.

This repository contains the **React frontend** for Masar.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Animations:** Framer Motion
- **Auth & Data:** Supabase
- **Assessment Engine:** FastAPI microservice (Track Determination + Learning Style scoring), currently hosted on Hugging Face Spaces

## Project Structure

```
masar-app/
├── src/
│   ├── components/           # Reusable UI components
│   │   └── QuestionsFlow/    # Track Determination assessment flow
│   ├── pages/                # Route-level pages (Home, Assessment, Login, Admin)
│   ├── hooks/                # Custom hooks (useAssessment, useInView)
│   ├── services/             # API/data service layer
│   ├── lib/                  # External client configs (Supabase)
│   ├── data/                 # Static config (Questions.json, tracks.js)
│   └── assets/
├── public/
├── package.json
└── vite.config.js
```

## Architecture

### Current (Prototype phase)

The frontend currently talks directly to two separate services: Supabase for authentication and data storage, and the FastAPI Track & Style Engine for the assessment logic, hosted on Hugging Face Spaces. This setup was chosen for rapid, low-cost validation during early prototyping — the FastAPI service was originally hosted on Railway, and moved to Hugging Face Spaces (free tier) once the Railway trial ended.

```
React (masar-app) → Supabase (auth + data)
                  → FastAPI Track & Style Engine (Hugging Face Spaces)
```

### Target (Production architecture)

In the target architecture, the frontend will talk to a single entry point — an ASP.NET Core Web API acting as a proxy layer. Depending on the request type, the backend will route it either to the FastAPI Track & Style Engine (for Track Determination / Learning Style Assessment) or to Azure SQL Database (for Roadmap and other persistent data).

```
                    React (Presentation)
                            |
                            v
              ASP.NET Core Web API (Logic — proxy layer)
                    /                    \
                   v                      v
   FastAPI Track & Style Engine      Azure SQL Database
      (reads JSON/config)              (persistent data)
```

Migration from current → target involves: (1) scaffolding the .NET Backend as the proxy layer, (2) migrating auth and persistent data from Supabase to Azure SQL, and (3) formally hosting the FastAPI service on Azure Container Apps instead of Hugging Face Spaces.

> **Known technical debt:** The Hugging Face Spaces URL for the FastAPI service is currently hardcoded directly in the frontend code instead of being pulled from an environment variable.

## Getting Started

### Prerequisites

- Node.js (18+) and npm — required to install dependencies and run the Vite dev server/build
- Python 3.x — only needed if you plan to run the FastAPI service locally

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with:

```
VITE_SUPABASE_URL=<your-supabase-project-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

### Available Scripts

```bash
npm run dev       # Start the Vite dev server
npm run build     # Build for production
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Assessment Engine (FastAPI)

The Track Determination and Learning Style scoring logic runs as a separate FastAPI microservice, currently hosted on Hugging Face Spaces. It is not part of this repository.
