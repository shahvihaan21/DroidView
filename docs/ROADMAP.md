# Roadmap

A phase is complete only when its exit criteria are demonstrated and documented.

## Phase 0 — Research and architecture (current)
- [ ] Inspect Responsively App architecture, source, maintenance, tests, and licence.
- [ ] Verify AGPL-3.0 obligations and distribution implications.
- [ ] Evaluate Electron, Chromium embedding, CDP, Vite, Playwright, and Tauri.
- [ ] Compare fork/adapt, dependency integration, and focused build.
- [ ] Document reuse, trust boundaries, risks, and selected architecture.
**Exit:** evidence-based architecture recommendation; licensing blocker resolved; V1 scope agreed.

## Phase 1 — Repository/application foundation
- [ ] Finalize runtime, package manager, and versions.
- [ ] Add desktop shell and renderer entry points.
- [ ] Add lint, format, type-check, tests, and CI.
- [ ] Verify clean Windows startup.
**Exit:** reproducible setup, minimal app starts, checks pass.

## Phase 2 — First useful preview
- [ ] URL validation and navigation.
- [ ] Localhost/loopback support.
- [ ] Loading/error states, refresh, navigation.
- [ ] Basic viewport rendering/resizing.
**Exit:** local development page previews reliably.

## Phase 3 — Emulation
- [ ] Curated profiles and custom dimensions.
- [ ] DPR and orientation.
- [ ] Supported touch emulation.
**Exit:** profile changes produce expected browser emulation.

## Phase 4 — Diagnostics
- [ ] Console and uncaught page errors.
- [ ] Navigation/resource failures.
- [ ] DevTools access.
**Exit:** common browser problems are visible and actionable.

## Phase 5 — Hardening and release
- [ ] Threat-model review and security tests.
- [ ] Regression/E2E tests and performance checks.
- [ ] Windows packaging and installation docs.
- [ ] Release checklist and limitations.
**Exit:** reproducible Windows build with no known unresolved critical security defects.

## Later, not V1 commitments
Multi-device previews, screenshot comparison, additional platforms, advanced debugging conveniences. Do not let these delay the first useful release.
