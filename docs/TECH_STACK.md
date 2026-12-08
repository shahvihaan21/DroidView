# Technology Evaluation

**Status:** Candidates only. No final stack decision has been made.

| Candidate | Potential role | Questions |
|---|---|---|
| Electron | Desktop runtime and Chromium | Embedding APIs, security, lifecycle, bundle size |
| React | Application UI | Reuse candidate UI or build focused shell? |
| TypeScript | UI and IPC contracts | Type coverage and build complexity |
| CDP | Emulation and diagnostics | Commands, events, target lifecycle |
| Vite | Renderer development | Desktop integration and HMR |
| Playwright | Automated testing | Primarily test dependency; runtime need? |
| Tauri | Alternative shell | System webview fidelity vs Chromium requirement |

## Decision criteria
Chromium fidelity, reuse potential, enforceable security, maintainability, Windows experience, testability, licence compatibility, and total complexity.

## Preliminary hypothesis
Electron + React + TypeScript + CDP is plausible because it offers a Chromium-based desktop runtime and browser control. This is not approved yet. Tauri must be evaluated against consistent Chromium behaviour and CDP-level control. Playwright should remain test-only unless a concrete runtime requirement is identified.

## Reuse requirement
Inspect Responsively App's actual code, dependencies, maintenance, architecture, and licence before choosing. Its AGPL-3.0 licence must be reviewed for implications of copying, forking, modifying, and distributing. Public source does not mean unrestricted reuse.

## Required Phase 0 output
Selected stack/baselines; rejected alternatives and reasons; runtime/dev dependencies; licence and attribution implications; security consequences; migration and maintenance risks.
