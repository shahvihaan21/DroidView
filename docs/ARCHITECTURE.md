# Architecture

Status: initial implementation selected; hardening and integration verification remain in progress.

## Components

- Desktop host (Electron main): lifecycle, BrowserWindow, WebContentsView, URL/navigation policy, permissions and CDP commands.
- Application UI (React renderer): address bar, device controls, viewport stage, status and diagnostics.
- Preload bridge: narrow typed API for the application UI only.
- Preview surface: separate sandboxed WebContentsView loading the developer target page.
- Shared contracts: device profiles, bounds and URL validation.

## Trust boundaries

1. Main process is privileged and owns navigation/emulation.
2. Application UI has no direct Node.js access and receives only explicitly exposed bridge methods.
3. Previewed website is untrusted and runs in its own WebContentsView with no preload bridge, no Node integration and sandboxing enabled.

Preview content must never call privileged IPC directly. IPC handlers validate that the sender is the application UI webContents.

## Preview lifecycle

1. User submits an HTTP/HTTPS URL.
2. Main process normalizes and validates the URL.
3. Preview WebContentsView loads the target.
4. UI reports the visible viewport rectangle; main process applies validated bounds.
5. Main process applies device metrics and optional touch emulation through the preview debugger session.
6. Console and navigation failures are forwarded to the UI as diagnostics.

## Emulation

V1 supports viewport width/height, device scale factor, mobile metrics and touch emulation. This is Chromium emulation, not a full Android OS or OEM device runtime. Rotation swaps viewport dimensions.

## Navigation and permissions

Only HTTP and HTTPS addresses are accepted. Preview pop-ups are denied. Permissions are denied by default. File, JavaScript and custom-protocol navigation is blocked. Redirects remain subject to the HTTP/HTTPS check.

## HMR

The developer's existing server and page runtime remain responsible for HMR/live reload. DroidView does not watch source files or inject a second live-reload server.

## Testing

Unit tests cover URL normalization and protocol rejection. CI performs TypeScript checks, unit tests and a production bundle. Next: local fixture E2E for navigation, bounds, metrics, touch, diagnostics and IPC sender validation.