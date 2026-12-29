# RING SATU — Official Chauffeur & Motorcade Simulator

Prototype browser game V0.1. This project is an original fictional driving simulation concept.

## Included in V0.1
- React + Vite + TypeScript frontend
- Three.js / React Three Fiber 3D scene
- Basic executive sedan prototype
- Driver and third-person camera toggle
- Chauffeur and Escort role selection
- Keyboard driving controls
- HUD, menu, pause overlay
- Vercel serverless API: `/api/health` and `/api/missions`
- Local state for the current session

## Requirements
- Node.js 20+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repository at https://vercel.com/new.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

The `api/` directory contains Vercel Functions. Install the Vercel Node type definitions before typechecking the API locally if desired:
```bash
npm install -D @vercel/node
```

## Controls
- W / Arrow Up: accelerate
- S / Arrow Down: brake / reverse
- A / Arrow Left: steer left
- D / Arrow Right: steer right
- C: switch driver / third-person camera
- H: horn (reserved for next iteration)
- Esc: pause (pause button is available in the UI)

## Important prototype notes
This is an early playable foundation, not a finished photorealistic simulator. The vehicle and environment currently use procedural geometry. The current driving controller is a lightweight kinematic prototype; it should be upgraded to a wheel/suspension-based vehicle model and robust collision handling before adding complex convoy AI. Mission API data is static and no database/authentication is included. Progress is not yet persisted between sessions.

Use fictional characters, locations, and institutions. This project is not affiliated with any government agency or real public official.
