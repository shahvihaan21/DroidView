# Workspace Structure

DroidView keeps runtime code, shared contracts, tests, documentation and automation separate.

```text
.
├── .github/
│   └── workflows/       # CI automation
├── assets/              # Project-owned images and static assets
├── docs/                # Architecture, product, security and decisions
├── scripts/             # Maintainer and release utilities
├── src/
│   ├── main/            # Electron main process and privileged operations
│   ├── preload/         # Narrow, typed renderer bridge
│   ├── renderer/
│   │   ├── index.html   # Desktop UI document and CSP
│   │   └── src/         # React interface and styles
│   └── shared/          # Types, URL and IPC payload validation
├── tests/
│   ├── unit/            # Fast isolated tests
│   ├── integration/     # Main/preload/renderer boundary tests
│   └── e2e/             # Packaged or launched application tests
├── package.json
└── tsconfig.json
```

## Placement rules

- Keep Electron-only APIs in `src/main` or `src/preload`.
- Keep renderer components free of Node.js and direct Electron imports.
- Put types and pure validation shared by processes in `src/shared`.
- Keep tests grouped by test level and mirror the source concern where practical.
- Put design and operational documentation in `docs`; do not use the repository root as a notes dump.
- Put release automation in `.github/workflows` and reusable scripts in `scripts`.
- Do not commit generated output, dependency folders, local environment files, or build artifacts.

Empty placeholder files are intentionally not used to simulate populated folders. A folder should appear when it contains real project content.
