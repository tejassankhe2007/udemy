# GrowthOS Workspace

This repository contains **GrowthOS**, an AI-powered personal growth platform built with React + Vite.

## Project Structure

```text
udemy/
├── .gitignore
├── README.md
└── growthos/              # React + Vite frontend application
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── layout/    # Sidebar, TopBar, MobileBottomNav
    │   │   ├── ui/        # GlassCard, ProgressRing
    │   │   └── views/     # Dashboard, AI Mentors, Goals, Learning, Progress, Profile
    │   ├── data/          # Initial state seeds and navigation config
    │   ├── hooks/         # useLocalStorage persistence hook
    │   ├── utils/         # Growth score, streaks, achievements, mentor replies
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## Quick Start

```bash
cd growthos
npm install
npm run dev
```

See [growthos/README.md](./growthos/README.md) for full documentation.
