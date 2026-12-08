# Architecture Plan

**Status:** Proposed. Validate during Phase 0 before implementation.

## Goals
Reuse mature Chromium/browser technology; keep the application focused; isolate untrusted preview content; make emulation deterministic and testable; do not own or replace the developer's server.

## Logical components
- **Desktop host:** application lifecycle, windows, menus, settings, packaging.
- **Preview surface:** dedicated browser context/view for target page; considered untrusted.
- **Emulation controller:** viewport, device scale factor, orientation, supported touch emulation.
- **Navigation controller:** URL validation, redirects, external links, pop-up policy, load failures.
- **Diagnostics:** console events, page exceptions, navigation/resource failures.
- **Application UI:** URL controls, preview, profiles, settings, diagnostics.
- **Shared contracts:** validated messages and data structures.

## Candidate technology
Electron + React + TypeScript + Chrome DevTools Protocol (CDP) is a hypothesis, not a final decision. Research Responsively App before selecting build-vs-adapt.

## Trust boundaries
1. Privileged desktop host.
2. Narrow preload bridge exposing explicit capabilities.
3. Application UI.
4. Untrusted previewed website.

Preview content must not receive Node.js, filesystem, shell, unrestricted IPC, or application secrets. If Electron is selected, context isolation stays enabled, Node integration disabled for preview content, and sandboxing enabled where supported.

## Data flow
User submits URL/settings -> validated host navigation -> isolated preview loads -> emulation settings applied -> browser events normalized -> UI displays status/diagnostics. HMR is provided by the developer's existing server/page runtime.

## Network policy
Focus on explicit HTTP/HTTPS URLs and local development addresses. Do not add public tunnelling or silently expose local services to LAN. Treat redirects, pop-ups, and custom protocols as explicit policy decisions. Localhost pages may still reach other local services; review this risk.

## Testing
Unit tests for URL/profile/settings/message validation; integration tests for navigation and emulation; E2E tests using a local fixture; security tests for IPC, navigation, and isolation; manual checks for DPR, orientation, scrolling, touch, and HMR.

## Open questions
Reuse Responsively or build focused shell; browser embedding API; CDP lifecycle; Electron/runtime baseline; DevTools strategy; Playwright test-only role; Windows packaging/update strategy. Record decisions in DECISIONS.md.
