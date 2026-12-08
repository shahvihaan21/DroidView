# DroidView

A lightweight desktop workspace for previewing responsive mobile web interfaces.

> DroidView renders web pages in a configurable Android-style viewport using browser technology. It is not a full Android emulator and does not run Android or native Android applications.

## Status
**Phase 0 — Research and architecture.** No functional application is implemented yet. The technology stack and reuse strategy remain subject to research.

## Intended V1
- Load a developer's existing local HTTP/HTTPS development URL.
- Preview in one mobile viewport.
- Configure width, height, device pixel ratio, orientation, and device profiles.
- Support mouse interaction, scrolling, and browser-supported touch emulation.
- Preserve the development server's existing HMR/live-reload behaviour.
- Surface console messages, JavaScript errors, and navigation failures.
- Provide access to Chromium debugging tools where appropriate.

## Principles
1. Reuse maintained technology before rebuilding.
2. Keep V1 focused on one useful preview.
3. Treat previewed web content as untrusted.
4. Be honest about browser-emulation limitations.
5. Claim completion only after testing.

## Project documents
See [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/ROADMAP.md](docs/ROADMAP.md), [docs/TECH_STACK.md](docs/TECH_STACK.md), [docs/SECURITY.md](docs/SECURITY.md), [docs/RESEARCH.md](docs/RESEARCH.md), and [docs/DECISIONS.md](docs/DECISIONS.md).

Implementation setup will be documented after Phase 0 selects the architecture. Electron, React, TypeScript, CDP, Vite, and Playwright are candidates, not finalized decisions.
