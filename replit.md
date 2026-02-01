# Ideathon Event Site (HackGold)

## Overview
A React-based landing page for the HackGold hackathon event. This is a frontend-only Vite + React + TypeScript project with Tailwind CSS for styling.

## Project Structure
```
ideathon event site/
├── client/           # Frontend source code
│   ├── src/          # React components and pages
│   ├── public/       # Static assets
│   └── index.html    # HTML entry point
├── package.json      # Dependencies and scripts
├── vite.config.ts    # Vite configuration
├── tailwind.config.ts # Tailwind CSS configuration
└── tsconfig.json     # TypeScript configuration
```

## Tech Stack
- **Framework:** React 18
- **Build Tool:** Vite 7
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI, shadcn/ui
- **Routing:** Wouter

## Development
- Run `npm run dev` in the `ideathon event site` directory
- Development server runs on port 5000
- Uses `0.0.0.0` as host to allow Replit proxy access

## Build & Deploy
- Build command: `npm run build`
- Output directory: `dist/`
- Deployment target: Static site

## Recent Changes
- Feb 2026: Configured for Replit environment (port 5000, allowed hosts)
