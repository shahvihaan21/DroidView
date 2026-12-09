# DroidView

A focused Windows-first desktop preview tool for mobile web interfaces.

DroidView renders web projects in a configurable mobile-sized Chromium viewport. It is a virtual browser preview, not a full Android OS emulator.

## Current implementation

The initial implementation uses an independently authored Electron + React + TypeScript shell. It uses Electron's Chromium runtime and a separate `WebContentsView` for the untrusted preview page. Features include URL loading, device presets, custom viewport dimensions, DPR and touch emulation, rotation, refresh, Chromium DevTools, and basic console/navigation diagnostics.

## Requirements

- Windows 10/11 (initial target)
- Node.js 22 or newer
- npm

## Run

```bash
npm install
npm run dev
```

## Verify

```bash
npm run typecheck
npm test
npm run build
npm audit --audit-level=moderate
```

Start your own web development server, then enter its URL (for example `http://localhost:5173`). Existing project-side HMR remains responsible for live updates; DroidView does not replace your dev server.

## Workspace

See [docs/WORKSPACE.md](docs/WORKSPACE.md) for the folder layout and placement rules.

## Reuse decision

Responsively App was inspected as a mature Electron-based reference. Its repository root is AGPL-3.0, so DroidView does not copy or fork its implementation. DroidView uses Electron's public APIs in independently authored code, preserving its MIT licence for original code.

## Security

The app UI and previewed website run in separate renderer processes. The preview has no Node integration or preload bridge. Navigation is limited to HTTP/HTTPS, pop-ups are denied, and preview permissions are denied by default. The application UI has a restrictive Content Security Policy and a trusted-navigation check. This is a baseline, not a security certification.

## Limitations

A desktop Chromium viewport cannot reproduce every Android OEM browser, GPU pipeline, native API, sensor, font, keyboard, or OS behaviour. Validate important flows on physical devices.

## Licence

DroidView original code: MIT. Third-party dependencies retain their own licences. Responsively source code has not been copied.

## Remote development

To work from a phone or another device, see [Remote development with GitHub Codespaces](docs/REMOTE_DEVELOPMENT.md).
