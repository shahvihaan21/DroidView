# Architecture Decision Log

Status labels: **Proposed**, **Accepted**, **Rejected**, **Superseded**.

## D-001 — Product definition
- Status: Accepted
- Decision: DroidView previews web interfaces in a virtual Android-style viewport using browser technology.
- Consequence: It is not a full Android emulator and does not run native Android apps.

## D-002 — Windows-first V1
- Status: Accepted
- Decision: Prioritize Windows desktop release.
- Consequence: Cross-platform packaging is not a V1 requirement.

## D-003 — One preview instance
- Status: Accepted
- Decision: Start with one primary preview surface.
- Consequence: Lower UI, lifecycle, and debugging complexity.

## D-004 — Reuse before rebuilding
- Status: Accepted
- Decision: Inspect Responsively App and established libraries before implementing preview infrastructure.
- Consequence: No major implementation until Phase 0 research supports the architecture.

## D-005 — Candidate stack
- Status: Proposed
- Candidates: Electron, React, TypeScript, CDP, Vite, Playwright.
- Next action: Validate APIs, maintenance, security, and licensing.

## D-006 — Third-party licence review
- Status: Accepted
- Decision: Review licence and obligations before adopting third-party code.
- Note: Responsively App is identified as AGPL-3.0 candidate; verify current licence and seek appropriate legal guidance for distribution decisions.

## D-007 — Preview is untrusted
- Status: Accepted
- Decision: Isolate preview content from desktop privileges.
- Consequence: Narrow preload bridge, validated IPC, restrictive navigation policy.

## D-008 — Project licence
- Status: Accepted
- Decision: The repository currently contains an MIT LICENSE. This does not relicense third-party components; each dependency/source retains its own terms.

## Template
### D-XXX — Title
- Status:
- Context:
- Decision:
- Alternatives:
- Consequences:
- Evidence:
- Date:
