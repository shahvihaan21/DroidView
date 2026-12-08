# Research and Reuse Investigation

Status: initial research complete; DroidView uses an independent focused shell.

## Responsively App findings (9 December 2026)

Repository: https://github.com/responsively-org/responsively-app

- The public repository root licence is AGPL-3.0. Its desktop package manifest includes a MIT metadata field, but that does not override the repository root licence. Treat upstream source as AGPL-3.0 unless maintainers provide authoritative clarification.
- The current README describes an Electron-based modified browser with synchronized interactions, customizable layouts, shared inspection, 30+ device profiles, screenshots and hot reload.
- GitHub metadata showed a push on 7 December 2026 and repository metadata updated on 8 December 2026 at the time of inspection.
- The desktop package uses Electron, React, TypeScript, webpack, Vitest and Playwright. Main-process modules cover browser synchronization, webview security, permissions, DevTools, screenshots, storage and navigation validation.
- The source tree is substantial and includes a mature desktop application, browser extension and MCP integration. A wholesale fork would bring a large maintenance surface beyond DroidView V1.

Sources:
- https://github.com/responsively-org/responsively-app
- https://github.com/responsively-org/responsively-app/blob/main/LICENSE
- https://github.com/responsively-org/responsively-app/blob/main/desktop-app/package.json
- https://github.com/responsively-org/responsively-app/blob/main/desktop-app/src/main/main.ts

## Licence decision

Do not copy, fork or adapt Responsively source files into DroidView under its current MIT project licence without a deliberate licence review. The package manifest's MIT metadata is not sufficient evidence to disregard the root AGPL-3.0 licence. DroidView instead uses independently authored code and Electron public APIs. Reconsider source reuse only after legal review and a documented licence decision.

## Technology decision

| Technology | Decision | Reason |
|---|---|---|
| Electron | Adopt | Bundles Chromium for consistent Windows rendering. |
| React | Adopt | UI for controls, profiles and diagnostics. |
| TypeScript | Adopt | Contracts across main/preload/renderer boundaries. |
| Electron WebContentsView | Adopt | Dedicated Chromium surface separate from privileged UI. |
| CDP via Electron debugger | Use narrowly | Device metrics and touch emulation; high privilege and version-sensitive. |
| electron-vite | Adopt | Main, preload and renderer build/dev integration. |
| Vitest | Adopt | Unit tests. |
| Playwright | Defer | Useful for future E2E tests; not required at runtime. |
| Tauri | Reject for V1 | System webview differences conflict with consistent Chromium target. |
| Responsively fork | Reject for now | AGPL-3.0 and larger scope/maintenance surface. |

## Architecture selected

Main process owns the window, preview WebContentsView, URL validation, navigation policy, permissions and CDP commands. Preload exposes a narrow typed bridge to the local application UI only. Previewed pages run in a separate sandboxed renderer with no Node integration and no preload bridge. Existing developer-server HMR remains owned by the user's project.

## Known risks

- CDP is high privilege and can change across Chromium versions; keep commands minimal and covered by integration tests.
- Virtual viewport/touch emulation is not a complete Android device emulator.
- A localhost page can itself make requests to other local services; developer pages are not automatically trustworthy.
- Initial CI validates typechecking, URL validation and packaging. Runtime interaction, Windows launch, navigation isolation and emulation still require E2E/manual verification.