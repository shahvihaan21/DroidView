# Product Specification

DroidView is a browser-based responsive viewport preview tool for developers.

## V1

- Run locally and open in an existing browser.
- Load HTTP/HTTPS development URLs.
- Set mobile viewport dimensions with presets and custom values.
- Rotate between portrait and landscape.
- Reload the preview.
- Show basic navigation/frame-load status.
- Keep the server dependency-free and bound to loopback by default.

## Not an emulator

A normal browser application cannot fully emulate Android, override its own DPR, force physical touch hardware, inspect cross-origin console output, or bypass target websites' iframe restrictions. These are explicit browser-platform boundaries.

## Future direction

If deeper device emulation becomes essential, evaluate a separately controlled browser automation service or remote browser instance. Do not reintroduce a desktop wrapper by default.
