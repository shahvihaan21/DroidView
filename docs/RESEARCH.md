# Research and Reuse Investigation

## Objective
Decide whether DroidView should adapt an existing app, integrate selected components, or build a focused desktop preview tool using established libraries. Base conclusions on source inspection, not feature descriptions alone.

## Primary candidate: Responsively App
https://github.com/responsively-org/responsively-app

Starting hypothesis: a responsive web design desktop app with an Electron/React-oriented architecture. Its AGPL-3.0 licence is a material consideration; verify the current repository licence and obligations before reuse.

### Inspection checklist
- [ ] README, docs, package manifest, dependency versions.
- [ ] Electron main process and lifecycle.
- [ ] Renderer/UI organization.
- [ ] Browser embedding and Chromium lifecycle.
- [ ] Device profile definitions and emulation mechanism.
- [ ] Reload/synchronization implementation.
- [ ] DevTools/debugging integration.
- [ ] Security settings, preload, and IPC.
- [ ] Tests and CI.
- [ ] Recent commits, issues, releases, maintenance activity.
- [ ] Licence and third-party notices.
- [ ] Reusable components, code, patterns, and obligations.

## Other research
- Electron: supported embedding APIs, security configuration, lifecycle, Windows packaging.
- CDP: device metrics, touch emulation, console/runtime events, navigation and target lifecycle.
- Playwright: E2E suitability and whether runtime use is needed.
- Vite: renderer integration; do not recreate project-side HMR.
- Tauri: compare system-webview model against consistent Chromium/CDP needs.

## Compare three approaches
1. Fork/adapt Responsively App.
2. Focused Electron app using maintained dependencies.
3. Hybrid reuse of compatible components/patterns.

For each assess effort, maintenance, emulation control, security, licence obligations, customization, Windows packaging, and viability.

## Deliverable
Document evidence, source paths, licence text, technical references, assumptions, and recommendation. Do not begin major implementation until this report supports the decision.
