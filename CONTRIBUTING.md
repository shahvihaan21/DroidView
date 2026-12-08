# Contributing

DroidView is in **Phase 0: research and architecture**. The priority is validating product scope, reuse candidates, licensing, and security—not implementing features prematurely.

Before contributing, read the product specification, architecture, roadmap, and decision log. For dependencies or reused code, record source, version, licence, and rationale. For substantial changes, document the problem, alternatives, security/licensing implications, and tests.

Engineering expectations:
- Inspect before modifying; avoid unnecessary dependencies and duplicated infrastructure.
- Isolate privileged desktop capabilities from previewed pages; validate IPC and external inputs.
- Add tests for important behaviour and keep docs aligned with implementation.
- Never commit credentials, secrets, or local environment files.
- Do not report planned or untested work as complete.

The repository currently declares MIT in LICENSE. Third-party code retains its own licence and obligations; review before reuse.
