# Technology Decision

Status: selected for the first functional V1 implementation.

| Technology | Role | Decision |
|---|---|---|
| Electron | Desktop runtime and bundled Chromium | Adopt |
| React | Application controls and diagnostics UI | Adopt |
| TypeScript | Main/preload/renderer contracts | Adopt |
| Electron WebContentsView | Isolated mobile preview surface | Adopt |
| Electron debugger / CDP | Device metrics and touch emulation | Use narrowly |
| electron-vite | Main, preload and renderer build/dev integration | Adopt |
| Vitest | Unit tests | Adopt |
| Playwright | End-to-end tests | Defer; test-only |
| Tauri | Alternative shell | Reject for V1 due to system-webview variability |
| Responsively App source | Reuse candidate | Reference only; no source copied due to AGPL-3.0 |

## Version policy

Initial package ranges are declared in package.json. CI uses Node.js 22. A committed lockfile must be generated and reviewed on a developer machine before producing a distributable release. Do not publish a release from floating dependency ranges.

## Security constraints

- UI BrowserWindow: context isolation, Node integration off, sandbox on.
- Preview WebContentsView: context isolation, Node integration off, sandbox on, no preload.
- No arbitrary IPC exposure to preview content.
- HTTP/HTTPS navigation only.
- Deny preview pop-ups and permissions by default.
- Validate sender identity and supplied dimensions.
- Do not disable webSecurity.
- Keep CDP attached only to the preview webContents.