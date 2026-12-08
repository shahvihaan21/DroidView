# Roadmap

A phase is complete only when its exit criteria are demonstrated and documented.

## Phase 0 — Research and architecture
- [x] Inspect Responsively App architecture, source layout, maintenance and licence.
- [x] Identify AGPL-3.0 implications; avoid source copying pending licence review.
- [x] Select Electron + React + TypeScript + WebContentsView + electron-vite.
- [x] Define trust boundaries and initial navigation policy.
**Exit:** initial architecture documented. Further licence review is required before any upstream code reuse.

## Phase 1 — Repository/application foundation
- [x] Add desktop shell, renderer and preload bridge.
- [x] Add unit tests and Windows CI.
- [ ] Verify clean Windows startup and CI success.
**Exit:** reproducible install, app starts, checks pass.

## Phase 2 — First useful preview
- [x] URL validation and HTTP/HTTPS navigation.
- [x] Localhost/loopback support.
- [x] Loading/error states and refresh.
- [x] Basic mobile viewport rendering and resizing.
**Exit:** local development page previews reliably in a real Windows run.

## Phase 3 — Emulation
- [x] Curated profiles and custom dimensions.
- [x] DPR and orientation.
- [x] Touch emulation toggle.
**Exit:** profile changes produce expected browser emulation; verify manually and with E2E tests.

## Phase 4 — Diagnostics
- [x] Console messages and navigation failures.
- [x] DevTools access.
- [ ] Capture uncaught page exceptions and resource failures.
**Exit:** common browser problems are visible and actionable.

## Phase 5 — Hardening and release
- [ ] Threat-model review and security tests.
- [ ] E2E tests with local fixtures.
- [ ] Committed dependency lockfile and dependency audit.
- [ ] Windows packaging and installation docs.
- [ ] Release checklist and limitations.
**Exit:** reproducible Windows build with no known unresolved critical security defects.

## Later, not V1 commitments
Multi-device previews, screenshot comparison, browser extension, physical-device pairing, native Android execution and cloud services. Do not let these delay the first useful release.