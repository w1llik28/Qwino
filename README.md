# Qwino 1.2

Qwino is an Electron/Chromium desktop browser with DuckDuckGo search and an optional local Ollama assistant. This 1.2 build applies the new lavender aperture identity and adds a branded new-tab page, system accent-color support, tab pinning, page context menus, and clearer activity feedback.

## Release highlights

- New multiresolution Qwino icon for Windows packaging, the browser window, and app UI. The original source image is kept in `src/assets/jarvis-original.png`.
- New-tab page with a centered logo, search/address input, quick links, and a restrained pointer response.
- Qwino toolbar button now sits beside the address field and shows idle, open, and working states.
- System theme changes and Windows accent color are reflected in the browser UI; Light, Dark, and System remain available in Settings.
- Added a small `QwinoBus` event/state module for renderer state updates.
- Added contextual right-click menus for pages, links, images, text selection, and tabs; unsupported page actions are disabled.
- Pinned tabs stay compact and cannot be closed until unpinned from their tab menu.
- Downloads show progress, then a short success or failure mark.
- Camera, microphone, and location permission checks are denied automatically. The Settings panel explains that these web features will not work.
- AI context may include brief text from up to three other open web tabs. Stopping Qwino aborts both an Ollama request and an action sequence.

## Known gaps in this build

This is a functional 1.2 iteration, not every item in the extended design brief. It does not yet include sleeping/discardable tabs, floating selection toolbar, a visible in-page find bar, cursor trails/step labels over pages, customizable shortcut tiles, persistent AI learning, or dedicated task/calendar storage. Email writing and planning work as normal Ollama prompts; there is no separate workflow database. No password vault is implemented.

## Run

Run `release/Qwino-1.2.0-Setup.exe` and open **Qwino** from Start. Electron and Chromium are bundled; Node.js is not needed on the target PC. Ollama is optional and must be installed separately to use the local AI assistant.

## Build from source

Requires Node.js, npm, and network access to fetch Electron build artifacts.

### Windows 11

```powershell
npm install
npm run dist
```

The installer is written to `release/`. The project has no trusted code-signing certificate. The app executable now contains its app icon and metadata, but the installer itself remains unsigned, so Windows Smart App Control or reputation-based warnings may still appear.

### Linux

Build on a Linux host (cross-building Linux packages from Windows is not supported by this project). Install Node.js 20+ and npm, then run:

```bash
chmod +x build-linux.sh
./build-linux.sh
```

This creates x64 AppImage and Debian packages in `release/`. For Debian/Ubuntu, install the runtime libraries if needed: `libnss3`, `libatk1.0-0`, `libatk-bridge2.0-0`, `libcups2`, `libdrm2`, `libxkbcommon0`, `libXcomposite1`, `libXdamage1`, `libXfixes3`, `libXrandr2`, `libgbm1`, `libasound2`, and `libsecret-1-0`. Ollama remains separately installed. Encrypted local storage uses the desktop secret service when available; without it, Qwino falls back to local JSON for preferences and browsing history, so use a trusted Linux account and enable GNOME Keyring/KWallet for stronger at-rest protection.

## Project structure

- `src/main.cjs` — browser window, tabs, permission policy, contextual menus, downloads, Ollama requests, and IPC.
- `src/preload.cjs` — allowlisted API between the browser chrome and Electron main process.
- `src/newtab-preload.cjs` — restricted search-only bridge for the trusted local new-tab page; ordinary websites receive no preload API.
- `src/jarvis-bus.js` — renderer event/state bus.
- `src/index.html`, `src/app.js`, `src/style.css` — browser chrome and Qwino side panel.
- `src/newtab.html`, `src/newtab.js`, `src/newtab.css` — branded new-tab page.
- `src/assets/` — supplied source icon, UI PNG sizes, and Windows ICO.
- `build/icon.ico`, `build/icon.png`, `build/installer.nsh` — Windows/Linux package icons and Windows per-user browser registration.
- `build-linux.sh` — Linux AppImage and Debian package build entry point.

The repository's `qwino-1.2-source` branch is the complete buildable source snapshot. Generated installers and `node_modules` are intentionally excluded; `npm ci` restores pinned dependencies from `package-lock.json`.
