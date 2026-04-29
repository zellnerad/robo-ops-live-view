# Robo-ops Live View

Live operator console for the Billie indoor service robot fleet — built from a Claude Design handoff. Vite + React.

The primary screen is the **Cinema** layout: full-bleed live camera with LIDAR overlay, SLAM map, drive panel, telemetry HUD, and the Billie Boss agent sidebar (Agent / Flow / Arm / Log tabs).

## Develop

```bash
npm install
npm run dev
```

Open the local URL. Default tab is **Home** — click **Operator Console** in the top nav for the live robot view. Press `Ctrl+?` for the Tweaks panel (layout swap, accent color, LIDAR toggle, arm placement).

## Build

```bash
npm run build      # outputs dist/
npm run preview    # serves dist/ locally
```

For non-GitHub-Pages targets (Netlify, Vercel, local preview), pass `VITE_BASE=/`:

```bash
VITE_BASE=/ npm run build
```

## Deploy

This repo deploys to **GitHub Pages** automatically on every push to `main` via `.github/workflows/pages.yml`. Enable Pages in repo Settings → Pages → Source: "GitHub Actions".

## Project structure

```
src/
  main.jsx       — entry; mounts React + provides a mock window.claude.complete
  App.jsx        — root; layout switcher + Tweaks panel
  shared.jsx     — primitives (Icon, Panel, Chip, CameraView, MapView, AgentChat, …)
  liveview.jsx   — all five layouts (Cinema, Operator, Console, Flow-first, Agent+Flow)
  robotsapp.jsx  — fleet-wide robot registry tab
  inspections.jsx — customer reports / inspections tab
  tokens.css     — design tokens
  index.css      — global styles + tweaks-panel UI
public/assets/   — camera feed, SLAM map, robot top-down, arm, logos
```

## Hooking up the agent

`window.claude.complete` is mocked in `src/main.jsx`. Replace the mock with a call to your AI backend (Anthropic Claude API, OpenAI, etc.) for live agent responses.

## Provenance

The original prototype HTML/JSX from the design handoff lives in `project/`. The implementation in `src/` is the production-ready Vite port.
