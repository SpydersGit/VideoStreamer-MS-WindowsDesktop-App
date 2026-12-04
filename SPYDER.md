# VideoStreamer-MS-WindowsDesktop-App (StreamHub)

Windows desktop shell for StreamHub. Phase 1 = UI shell only (shows "StreamHub" centered on a dark screen).
No backend, video data, navigation, player, auth, installer or auto-update yet.

**Repository:** https://github.com/SpydersGit/VideoStreamer-MS-WindowsDesktop-App  
**Android app:** https://github.com/SpydersGit/VideoStreamer-Android-App

## Stack
- Electron 44 (template pins ^44.7.2; installed 44.12.1), React 19, TypeScript 5.9, Vite 8 via electron-vite 6
- Plain CSS in `src/renderer/src/main.css` (no Tailwind)

## Running
```bash
npm install        # postinstall runs install-electron (Electron 44 does not download its binary otherwise)
npm run dev
npm run typecheck
npm run build      # typecheck + electron-vite build -> out/
```
Headless check here: `npm run build && NODE_PATH=$(npm root -g) xvfb-run -a node scripts/smoke-electron.cjs`

## Structure
- `src/main/index.ts` - BrowserWindow 1280x800, bg #0b0b0f, contextIsolation on, nodeIntegration off, sandbox on
- `src/preload/index.ts` - exposes `window.streamhub.platform`
- `src/renderer/` - React app
- `_prototype/` - earlier Vite + React 18 web prototype (video grid + modal), kept for reference only
