# Qwino — interface layout

The interface keeps the 1.0 browser chrome and refines spacing within its right-hand assistant drawer. The drawer uses a bounded width, its own scrollable content area and a compact horizontal section bar, so resizing the window does not stretch chat messages or squeeze download controls. Transitions respect the operating system's reduced-motion preference.

Download rows show transfer state and progress. When the total size is unknown, an indeterminate sweep communicates activity until Chromium reports a byte total. Completed downloads remain clickable by filename and by the Open button.
