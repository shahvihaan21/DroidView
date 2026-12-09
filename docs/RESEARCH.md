# Research and Architecture

## Product direction

DroidView has moved from a Windows desktop application to a browser-based responsive viewport preview tool. The user prefers opening the product in Chrome/Edge rather than installing or maintaining a desktop wrapper.

## Current architecture

- HTML5 page structure.
- CSS layout and styling.
- Browser JavaScript for URL validation, controls, and iframe lifecycle.
- Node.js built-in HTTP server for local static files.
- Node.js built-in test runner.

No Electron, React, TypeScript, Vite, electron-vite, or third-party runtime dependencies are used.

## Why the architecture changed

Electron introduced a separate desktop runtime and Chromium installation lifecycle. The browser-first product direction removes that layer and uses the browser already installed on the user's machine.

## Browser limitations and trade-offs

A normal web page cannot programmatically override its host browser's device pixel ratio or touch hardware, access DevTools for a cross-origin iframe, read cross-origin console messages, or bypass X-Frame-Options / CSP frame-ancestors restrictions. Sandboxed iframe behaviour may also affect cookies, storage, and APIs. The UI must describe these limitations rather than pretending to provide full Android emulation.

## Security approach

Serve only the static app files, bind to loopback by default, restrict URL schemes to HTTP/HTTPS, use a sandboxed iframe, and do not proxy target websites or strip their security headers. Remote access must remain private unless deliberate access controls are implemented.
