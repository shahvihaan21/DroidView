# Workspace Structure

DroidView uses a deliberately small browser-first structure.

```text
.
├── .github/workflows/  # CI automation
├── docs/               # Architecture, product, security and decisions
├── public/
│   ├── index.html      # Application structure
│   ├── styles.css      # Application styling
│   └── app.js          # Browser-side behaviour
├── tests/
│   └── url.test.js     # URL validation tests
├── package.json
└── server.js           # Node.js static file server
```

## Placement rules

- Keep browser UI code in public.
- Keep the server dependency-free and limited to serving static application files.
- Keep preview pages isolated in a sandboxed iframe.
- Put architecture and operational documentation in docs.
- Put CI automation in .github/workflows.
- Do not commit generated output, dependency folders, local environment files, or build artifacts.
