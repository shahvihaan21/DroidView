# Roadmap

## Phase 1 — Browser foundation
- [x] Remove Electron main/preload/renderer architecture.
- [x] Replace the UI with HTML, CSS, and browser JavaScript.
- [x] Add a dependency-free Node.js static server.
- [x] Add basic URL validation and viewport controls.
- [ ] Verify local startup and preview in Chrome/Edge on Windows.
- [ ] Verify iframe behaviour against representative local development servers.

## Phase 2 — Useful preview workflow
- [ ] Improve handling and messaging for sites that block iframe embedding.
- [ ] Add viewport presets and persistent user preferences.
- [ ] Add keyboard shortcuts and preview history.
- [ ] Validate responsive layout at narrow browser window sizes.

## Phase 3 — Remote browser access
- [ ] Document Codespaces port forwarding.
- [ ] Validate access from a second device on a private network.
- [ ] Add explicit access controls before any public or shared hosting.

## Explicit limitations
A normal web page cannot override the host browser's DPR, force genuine touch hardware, inspect cross-origin console output, or bypass target-site iframe restrictions. DroidView is not an Android emulator.
