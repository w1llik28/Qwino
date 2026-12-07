# Qwino — project notes

## Runtime

Electron's main process owns the application window and Chromium `WebContentsView` tabs. The renderer draws the browser chrome and communicates with the main process only through the narrow API in `src/preload.cjs`. Page contents run in separate web contents; they do not receive Node.js access.

## Downloads

The main process listens to Electron's `will-download` event and keeps current-session download records. Each record includes its identifier, filename, save path, state and byte counts. The renderer receives updates over the `download:changed` event. Completed items are listed newest first and can be opened through the `downloads:open` IPC handler, which checks that the file still exists and reports errors from Windows.

## Release scope

Version 1.1 is based on the source recovered from the provided 1.0 installer. It is a maintenance release: side-panel layout polish, clearer download progress and the completed-download open fix. It does not add profiles, private browsing, permission management or new browser shortcuts.
