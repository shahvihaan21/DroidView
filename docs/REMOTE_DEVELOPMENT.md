# Remote development from a browser

DroidView itself is now a browser-based application. It can run inside a GitHub Codespace and be opened through a forwarded browser port.

## Start a Codespace

1. Open the DroidView repository on GitHub.
2. Select the browser-only branch.
3. Choose Code → Codespaces → Create codespace.
4. Wait for the Node.js container to finish creating.
5. In the Codespaces terminal, run:

    HOST=0.0.0.0 npm run dev

6. Open the forwarded port 4173 in the browser. Keep its visibility private.

## Preview a development site

Start the website you want to test in a second terminal. Bind that development server to 0.0.0.0 if it must be reachable through the Codespace network, then enter its forwarded/local address in DroidView.

## Security

- Keep forwarded ports private unless there is a deliberate reason to share them.
- Do not expose the development server or preview target to an untrusted network.
- A preview page may access other network resources available to the Codespace. Treat unknown preview content as untrusted.
- Codespaces port forwarding and embedded-site frame policies can affect whether a target page loads.

This is a browser-accessible development workflow, not a remote Linux desktop or Android emulator.
