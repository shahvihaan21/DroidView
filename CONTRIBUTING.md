# Contributing

DroidView is a browser-based mobile viewport preview tool.

Before contributing, read the product specification, architecture, roadmap, and decision log. Keep the stack intentionally small: HTML, CSS, browser JavaScript, and Node.js built-ins.

Engineering expectations:
- Inspect before modifying; avoid unnecessary dependencies.
- Keep the preview isolated from the application page.
- Validate external input and keep the local server bound to loopback by default.
- Add tests for important behaviour and keep documentation aligned with implementation.
- Never commit credentials, secrets, or local environment files.
- Do not report planned or untested work as complete.

The repository declares MIT in LICENSE. Third-party code retains its own licence and obligations; review before reuse.
