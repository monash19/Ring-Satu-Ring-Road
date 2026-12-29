# RING SATU — Independent Edition V0.2

A browser-based, independently implemented chauffeur / official-journey driving simulator prototype. This project uses original interface code and procedural prototype geometry; it is not affiliated with or endorsed by the reference game's creator.

## What's included in V0.2

- React + Vite + TypeScript application.
- Three.js / React Three Fiber 3D driving scene carried forward from the V0.1 prototype.
- Expanded interactive launcher with Home, Destination, Passenger, Vehicle, Ambience, Settings, Leaderboard, and Help panels.
- Destination selection with route length and estimated trip duration.
- Fictional passenger profiles and dialogue snippets.
- Vehicle selection, paint swatches, and editable simulated registration plate.
- Time-of-day and weather selectors (UI state in this version; full environment effects are future work).
- Start trip, pause, return to menu, and driver / third-person camera toggle.
- Existing Vercel API endpoints for health and sample missions.
- Responsive layout for desktop and mobile.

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

1. Create a new GitHub repository that you own, or use your existing independent project repository.
2. Upload the contents of this folder to the repository root.
3. Import the repository at https://vercel.com/new.
4. Framework preset: Vite.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Deploy.

The `api/` folder contains Vercel Functions. The `@vercel/node` package is included for API TypeScript types.

## Controls

- W / Arrow Up: accelerate
- S / Arrow Down: brake / reverse
- A / Arrow Left: steer left
- D / Arrow Right: steer right
- C: switch driver / third-person camera
- H: horn (reserved for a later audio implementation)
- Pause button: pause the simulation

## Prototype limitations

- The 3D vehicle and environment remain procedural prototype geometry; this is not yet a photorealistic vehicle asset.
- The current vehicle controller is a lightweight kinematic prototype, not a complete wheel/suspension simulation.
- Weather and time selectors currently configure menu state only; lighting, rain particles, and wet-road materials are planned for a later iteration.
- Vehicle paint and plate selection are currently represented in the setup UI; applying them to detailed 3D assets is planned for the next iteration.
- Leaderboard entries are demo data, not online player records.
- Mission routes are illustrative and do not use real road navigation.
- No account system or cloud database is included. Local progress persistence is planned separately.

Use fictional people, places, institutions, and vehicle markings. Avoid using real official seals, protected vehicle models, or assets without appropriate rights.
