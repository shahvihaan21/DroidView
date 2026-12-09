# Technology Decision

Status: selected for V1; Electron remains the desktop runtime.

| Technology | Role | Decision |
|---|---|---|
| Electron | Desktop runtime and bundled Chromium | Adopt |
| React | Application controls and diagnostics UI | Adopt |
| TypeScript | Main/preload/renderer contracts | Adopt |
| Electron WebContentsView | Isolated mobile preview surface | Adopt |
| Electron debugger / CDP | Device metrics and touch emulation | Use narrowly |
| electron-vite | Main, preload and renderer build/dev integration | Adopt |
| Vitest | Unit tests | Adopt |
| Playwright | Windows Electron startup and preview integration smoke tests | Adopt; test-only |
| Tauri | Alternative shell | Not selected for V1; no migration planned |

## Version policy

Electron is pinned to a tested major/minor release in package.json. Other runtime and development dependencies are declared there. CI uses Node.js 22 and runs dependency audit, typecheck, unit tests and production build on Windows and Ubuntu. The Electron integration suite runs on Windows, the primary target platform.

A committed lockfile must be generated and reviewed before producing a distributable release. Do not publish a release from an unreviewed dependency resolution. Do not publish a release from floating dependency ranges.

## Why Electron remains selected

DroidView already uses React, TypeScript, Vite and Electron. Keeping the current stack avoids a risky rewrite and preserves its bundled Chromium runtime, established JavaScript ecosystem and existing integration points. Tauri would introduce Rust and system-WebView differences without solving the current startup issue by itself.

## Security constraints

- UI BrowserWindow: context isolation, Node integration off, sandbox on.
- Preview WebContentsView: context isolation, Node integration off, sandbox on, no preload.
- No arbitrary IPC exposure to preview content.
- HTTP/HTTPS navigation only.
- Deny preview pop-ups and permissions by default.
- Validate sender identity and supplied dimensions.
- Do not disable webSecurity.
- Keep CDP attached only to the preview webContents.
