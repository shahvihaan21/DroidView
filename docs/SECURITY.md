# Security

- The server binds to 127.0.0.1 by default.
- Static file paths are resolved and checked to prevent traversal outside the public directory.
- Only GET and HEAD requests are served.
- Responses include a restrictive Content Security Policy and basic browser security headers.
- Preview URLs are restricted to HTTP and HTTPS; embedded credentials are rejected.
- The iframe is sandboxed without same-origin permission.
- DroidView does not proxy pages, strip frame restrictions, or expose a remote debugging port.

A previewed local website may itself be untrusted. Keep DroidView on loopback unless remote access is deliberately configured on a trusted network. This is a baseline security posture, not a security certification.
