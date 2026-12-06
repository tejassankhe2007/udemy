# GrowthOS — AI-Powered Personal Growth Platform

GrowthOS is a modern SaaS-inspired personal growth dashboard built with **React**, **Vite**, and **Lucide Icons**, featuring a deep dark glassmorphism theme with purple and electric-blue gradients and automatic `localStorage` persistence.

## Features

- **Dashboard**: Live Growth Score (`0–100`), KPI summary cards, interactive 7-day SVG momentum chart, daily habit quick-check, active goals snapshot, contextual AI Mentor spotlight, and quick study-hour logging.
- **AI Mentors**: Five specialized mentors (**Nova** for Coding, **Atlas** for Fitness, **Elena** for Career, **Pulse** for Productivity, **Sage** for Personal Development) with persistent chat history, starter prompts, and one-click goal creation from coaching advice.
- **Goals**: Full CRUD goal management with search, category and status filters, priority badges, due dates, and interactive milestone checklists.
- **Learning Hub**: Track skill tracks, log study hours (`+30m` / `+1h`), toggle curriculum modules, and monitor completion rings.
- **Progress Tracker**: Add/remove daily habits, track 7-day consistency matrices and live streaks, and unlock 6 dynamic achievements automatically.
- **Profile & Settings**: Edit user profile & targets, toggle experience preferences, export JSON backups, or reset demo data safely.

## Tech Stack

- React 19 + Vite 8
- `lucide-react` for icons
- Custom CSS variables & glassmorphism design system (`src/index.css`)
- Browser `localStorage` persistence (`src/hooks/useLocalStorage.js`)

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start Vite development server
npm run lint     # Run ESLint checks
npm run build    # Build production bundle in dist/
npm run preview  # Preview production build locally
```
