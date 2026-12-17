# Natively Dev Environment — Quick Guide & Agent Notes

## ⚡ How `npm run start` Works
Executing `npm run start` triggers `npm run app:dev`, which concurrently runs:
1. **Task 1 (`npm run dev`)**: Starts Vite Dev Server on `http://localhost:5180` (HMR enabled).
2. **Task 2 (`npm run electron:dev`)**: Waits for port 5180, compiles Electron main process, and launches the desktop app.

> ℹ️ **Note**: Running `npm run dev` alone only launches Vite in the browser. Always use `npm run start` to launch the full Electron desktop app.

---

## ⚠️ CRITICAL: Launching Dev App from AI Agents / Non-Interactive Processes

### The Issue
If an AI agent runs `npm run start` via a background task runner, Windows runs Electron inside a non-interactive process tree without desktop UI session access (`WinSta0\Default`).
- Electron processes WILL appear in Task Manager (`MainWindowHandle = 0`).
- **No window or system tray icon will show on screen.**

### The Fix (Agent Command)
Always spawn `npm run start` in a top-level interactive terminal:

```powershell
Stop-Process -Name "electron" -Force -ErrorAction SilentlyContinue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'D:\Learn\natively-cluely-ai-assistant'; npm run start" -WindowStyle Normal
```

---

## 📋 Key Rules & Troubleshooting

1. **Port 5180 Occupied (`EADDRINUSE`)**:
   - Vite requires strict port 5180. If an old dev process is holding port 5180, kill it:
     ```powershell
     Stop-Process -Name "node", "electron" -Force -ErrorAction SilentlyContinue
     ```

2. **Kill Lingering Electron Processes**:
   - If the app crashes, orphaned `electron.exe` processes may linger in Task Manager. Stop them via:
     ```powershell
     Stop-Process -Name "electron" -Force
     ```

3. **Clear Caches**:
   - If Vite HMR or build caching stalls:
     ```powershell
     npm run clean
     ```

---

## 📌 Local Project Modifications (Do Not Revert)

- **`electron/WindowHelper.ts`**: Windows immediate-show logic (`process.platform !== 'win32'` guard at ~L358), `ready-to-show` fallback timer and foreground window restoration guards.
- Removed since an earlier snapshot (verified 2026-12-18): the `prestart`/`preelectron:dev` hooks in package.json and `scripts/kill-stale-electron.js`. Orphaned `electron.exe` processes are no longer killed automatically — stop them manually (`Stop-Process -Name electron -Force`).
