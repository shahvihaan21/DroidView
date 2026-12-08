# Security Requirements

## Objective
DroidView loads developer-controlled and potentially hostile web content inside a desktop application. A malicious page must not inherit the desktop application's privileges.

## Assets
User files and OS capabilities; app settings; localhost development services; developer credentials in browser sessions/URLs; application process and debugging interfaces.

## Threats
Malicious preview URL, compromised page/dependency, hostile redirect/pop-up, malformed IPC, exposed debugging interface, unsafe URL/protocol handling.

## Mandatory controls
If Electron is selected:
- Context isolation enabled.
- Node integration disabled for preview content.
- Sandbox enabled where supported and compatible.
- Minimal explicit preload bridge.
- Validate every IPC input in privileged process.
- Never expose generic IPC, filesystem, shell, or process APIs to preview content.
- Restrictive CSP for app UI.
- Separate app UI origin from preview content.
- Explicit navigation, redirect, pop-up, and external-link policy.
- Deny unnecessary permissions (camera, microphone, geolocation, notifications, USB).
- Keep Electron/Chromium dependencies patched.

## Debugging
Do not expose remote debugging ports to LAN. Prefer process-scoped internal debugging. Do not let page content issue debugging commands. Avoid logging credentials or sensitive URL query strings.

## Local network
Support explicit localhost/loopback development URLs, but do not add public tunnels or silently bind services to all interfaces. Validate protocols and redirects. A local page may make requests to other reachable local services; do not assume localhost preview is inherently safe.

## Data minimization
No accounts/cloud sync in V1. Store only useful non-sensitive preferences. Do not persist credentials/page content by default. Minimize logs and provide settings reset.

## Verification checklist
- [ ] Preview cannot access Node APIs.
- [ ] Preview cannot invoke arbitrary IPC.
- [ ] IPC is schema-validated.
- [ ] Unsupported URL schemes blocked.
- [ ] Pop-ups/external links follow explicit policy.
- [ ] Unnecessary permissions denied.
- [ ] Debug interface not network-exposed.
- [ ] Secrets excluded from commits/logs.
- [ ] Dependencies and packaging reviewed.
- [ ] Limitations documented.

This is a target checklist, not evidence that controls have already been implemented. Never claim secure or vulnerability-free without implementation review and testing.
