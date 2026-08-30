# Kivora AI

Kivora AI is a modern SaaS-style experience builder that helps turn a simple product idea into an interactive, personalized marketing experience powered by generative AI.

## Features

- Premium landing page and conversion-focused product story
- Mock login and registration experience
- Dashboard overview with project metrics and recent activity
- Project management and creation flow for AI experience drafts
- Mock AI generation and regeneration workflow
- Interactive project preview and analytics dashboard
- Responsive UI for desktop, tablet, and mobile screens

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

## Project Structure

- `src/components` — reusable UI and section components
- `src/layouts` — public and dashboard application layouts
- `src/pages` — route-based screens for the app
- `src/services` — mock service abstractions ready for API integration
- `src/hooks` — custom hooks for app state
- `src/types` — TypeScript interfaces and shared types
- `src/utils` — constants and mock data

## Installation

```bash
npm install
```

## Run the app

```bash
npm run dev
```

## Environment variables

Create a `.env` file from the example:

```bash
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api
```

## Current status

Frontend currently uses mock services. Backend integration will be added later using Node.js + Express.

