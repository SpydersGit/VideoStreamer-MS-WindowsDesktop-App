# VideoStreamer-MS-WindowsDesktop-App

StreamHub desktop shell — Phase 1 (UI shell only: no backend, video data, navigation or installer).

**Stack:** Electron 44 · React 19 · TypeScript · Vite 8 via electron-vite 6

## Repository

GitHub: https://github.com/SpydersGit/VideoStreamer-MS-WindowsDesktop-App

## Run on Windows

Requires Node.js 20.19+ or 22.12+ (Node 24 LTS recommended).

```powershell
npm install
npm run dev
```

`npm install` also downloads the Electron binary (the `postinstall` step runs `install-electron`).
`npm run dev` starts the Vite dev server and opens a 1280×800 window showing **StreamHub**.

## Scripts

| Script              | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Dev mode with hot reload (renderer loads from the Vite server)  |
| `npm run build`     | Typecheck, then build main, preload and renderer into `out/`    |
| `npm run typecheck` | `tsc --noEmit` for the main/preload and renderer projects       |
| `npm run preview`   | Run the built app from `out/` (renderer loads `index.html`)     |

## Layout

```
src/
  main/index.ts        Main process: BrowserWindow (contextIsolation on, nodeIntegration off, sandbox on)
  preload/index.ts     Preload: exposes window.streamhub via contextBridge
  renderer/            React 19 + TS frontend (index.html, src/App.tsx, src/main.css)
scripts/smoke-electron.cjs   Headless window check (Playwright _electron)
_prototype/            The earlier Vite + React 18 web prototype, kept for reference
```

## Smoke test (optional)

Launches the built app and checks the window title text is "StreamHub". Needs Playwright
(`npm i -g playwright`); on Linux without a display, wrap it in `xvfb-run -a`.

```bash
npm run build
NODE_PATH=$(npm root -g) node scripts/smoke-electron.cjs
```
