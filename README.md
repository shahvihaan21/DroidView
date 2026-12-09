# DroidView

A lightweight, browser-based mobile viewport preview tool for web developers.

DroidView runs as a local web application in Chrome, Edge, Firefox, or another modern browser. It does not use Electron, React, TypeScript, or a desktop wrapper.

## Requirements

- Node.js 20 or newer
- A modern browser

## Run locally

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:4173** in your browser. Start your own development server (for example, Vite at `http://localhost:5173`) and enter its URL into DroidView.

To stop the server, press `Ctrl+C` in the terminal.

## Features

- Mobile-sized iframe viewport
- Pixel 8, Galaxy S24, and iPhone 15 starting dimensions
- Custom width and height
- Portrait/landscape rotation
- Preview reload
- Navigation and frame-load status
- No third-party runtime dependencies

## Browser limitations

DroidView is a responsive viewport tool, not an Android emulator. A regular browser page cannot programmatically override the browser's device pixel ratio, force genuine touch hardware, open DevTools for a cross-origin iframe, or read another origin's console messages. The selected dimensions control the iframe's CSS viewport only.

Some websites send `X-Frame-Options` or `Content-Security-Policy: frame-ancestors` headers that prohibit embedding. DroidView does not bypass those browser security controls. Use a local development server or a target site that explicitly permits iframe embedding.

## Network access

By default the server binds only to `127.0.0.1`. To make it reachable from another device on a trusted network, set `HOST=0.0.0.0` and configure the port/firewall deliberately. Do not expose it to an untrusted network.

## Project layout

- `server.js` — dependency-free local static server
- `public/index.html` — page structure
- `public/styles.css` — layout and styling
- `public/app.js` — browser-side application logic
- `tests/url.test.js` — URL validation tests

## Verify

```bash
npm run check
```

## Licence

MIT.
