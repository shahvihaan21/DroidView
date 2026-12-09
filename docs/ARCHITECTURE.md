# Architecture

## Browser-only architecture

DroidView is a static HTML/CSS/JavaScript frontend served by a small Node.js HTTP server. The browser owns the application window and embeds the target website in an iframe.

```
Chrome / Edge / Firefox
  └── DroidView UI (HTML + CSS + JavaScript)
        └── iframe (target HTTP/HTTPS website)

Node.js
  └── serves the static DroidView files on 127.0.0.1:4173
```

There is no Electron main process, preload bridge, IPC layer, React renderer, or TypeScript build step.

## Preview boundary

The preview is sandboxed with scripts, forms, and pointer lock allowed, but without same-origin privileges. This reduces the ability of the preview to access the parent application. The browser remains responsible for enforcing same-origin policy, iframe sandboxing, and target-site framing restrictions.

DroidView deliberately does not proxy target pages or rewrite their security headers.

## Viewport model

The device presets set the iframe's CSS width and height. They are visual viewport dimensions only. Browser JavaScript cannot force the host browser's device pixel ratio or genuine touch capability from an ordinary web page.

## Development

Run `npm run dev`, then open `http://127.0.0.1:4173`. The server binds to loopback by default.
