# Architecture Decision Log

## D-001 — Browser-first product
- Status: Accepted
- Decision: DroidView is a browser-based responsive viewport preview tool.
- Rationale: The user prefers opening the tool in an existing browser rather than maintaining a desktop wrapper.
- Consequence: No Electron, React, TypeScript, or desktop runtime.

## D-002 — Minimal stack
- Status: Accepted
- Decision: Use HTML, CSS, browser JavaScript, and Node.js built-in HTTP serving.
- Consequence: No third-party runtime dependencies or frontend build system.

## D-003 — One preview surface
- Status: Accepted
- Decision: Start with one iframe-based preview.
- Consequence: Simple interaction model; browser iframe restrictions apply.

## D-004 — Preview is untrusted
- Status: Accepted
- Decision: Keep the preview in a sandboxed iframe and do not proxy pages or rewrite target security headers.
- Consequence: Some websites may not embed, and sandbox restrictions may affect storage or APIs.

## D-005 — Browser-platform limits
- Status: Accepted
- Decision: Treat viewport presets as CSS dimensions, not full device emulation.
- Consequence: No programmatic DPR override, physical touch emulation, cross-origin console access, or Android OS simulation.

## D-006 — Project licence
- Status: Accepted
- Decision: The repository declares MIT. Third-party dependencies retain their own licences.
