# Qwino 1.2.0

This release refreshes Qwino with the lavender aperture identity and improves everyday browser feedback and safety.

## What changed

- Added the new multiresolution icon to the app window, packaged executable, installer, and toolbar.
- Added a focused new-tab page with DuckDuckGo search, quick links, and a subtle logo response to pointer movement.
- Moved the Qwino control beside the address field and added visible open and working states.
- Connected System theme to Windows appearance changes and applied the Windows accent color to active UI states.
- Added renderer `QwinoBus` events/state, tab right-click actions, and a contextual page menu with disabled actions where they do not apply.
- Added compact pinned tabs and protection against closing a pinned tab.
- Added transient success/failure states to the download indicator.
- Denied all website permission checks and requests, including camera, microphone, and location. The settings panel describes the impact.
- Added brief context from up to three other open web tabs to AI requests and made Stop interrupt action sequences as well as model requests.

## Limitations

Tab sleeping, floating selection actions, a dedicated find bar, cursor trail/action labels, persistent AI learning, task/calendar storage, and a password vault are not part of this build. Email and planning drafts are handled through the standard local Ollama chat. The installer is unsigned and can still be flagged by Windows reputation controls.

## Installer

`Qwino-1.2.0-Setup.exe` — Windows x64, per-user NSIS installer.
