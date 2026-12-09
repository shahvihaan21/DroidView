# Remote development from a phone

DroidView includes an optional GitHub Codespaces configuration for working when a local laptop is unavailable.

## What this provides

- A Linux development container with Node.js 22.
- Project dependencies and Linux libraries needed by Electron.
- A lightweight Openbox desktop displayed through noVNC in a browser.
- A private forwarded port for the remote desktop.
- The ability to run DroidView's Electron development build and interact with it remotely.

This is a development/testing environment, not a Windows emulator. Linux behaviour can differ from Windows, and Windows-specific behaviour and packaging still require Windows validation.

## Start a Codespace

1. Open the DroidView repository on GitHub.
2. Select the branch containing this configuration (currently `fix/workspace-hardening`).
3. Choose **Code → Codespaces → Create codespace on fix/workspace-hardening**.
4. Wait for the container setup to finish. The first setup installs Linux desktop packages and npm dependencies.
5. Open the forwarded port labelled **DroidView remote desktop (noVNC)**. Keep its visibility set to **Private**.
6. In noVNC, select **Connect**. The desktop should appear.

## Run DroidView

Open the Codespaces terminal and run:

```bash
bash .devcontainer/run-droidview.sh
```

The Electron development window should appear in the remote desktop. Use the noVNC browser tab to interact with it.

To run code checks instead:

```bash
npm run typecheck
npm test
npm run build
npm audit --audit-level=moderate
```

## Security and cost

- Keep the forwarded noVNC port **Private**. Do not change it to Public; the VNC server itself is configured without a VNC password and relies on the private Codespaces port boundary.
- The remote Electron development command disables Chromium's sandbox for this isolated container session only. Do not use that setting in production builds.
- Stop the Codespace when finished. Stopped Codespaces can still consume storage while they exist.
- GitHub Free personal accounts currently include a monthly Codespaces quota. Check the account's billing page before enabling paid overage or adding a payment method.

## Limitations

- This setup has not been validated on the user's account or phone until a Codespace is created and opened.
- noVNC touch and keyboard behaviour depends on the mobile browser and may feel less precise than a physical mouse and keyboard.
- This is a Linux GUI session. It does not verify Windows packaging, Windows-specific APIs, or actual Android hardware behaviour.
- The first container build may take several minutes.
