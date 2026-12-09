# Windows startup troubleshooting

## Current investigation

DroidView has been observed to create its Electron window and finish loading the renderer before the process/window exits. A `crashpad_client_win.cc:867 not connected` line by itself is not a root-cause diagnosis.

Electron 44.x has an open upstream report describing early renderer/process crashes on Windows 11 26H2 builds in the 26300.x family:
https://github.com/electron/electron/issues/54614

The report includes `STATUS_BREAKPOINT (0x80000003)` and V8/renderer startup failures. It is relevant to investigate, but it does not prove that every crashpad message or DroidView's observed exit has the same cause. Capture the actual process exit code and Windows Error Reporting details before attributing the failure.

## Safe diagnostic sequence

1. Run the app from PowerShell using `npm run dev`.
2. Record all DroidView lifecycle messages, including whether the application window closed, the renderer exited, or the Electron process terminated.
3. Record the Electron version from the startup diagnostic output and the Windows build from `winver`.
4. If the process exits, inspect Event Viewer → Windows Logs → Application for the matching Electron application error. Record exception code and faulting module.
5. If a crash dump is available, keep it private and inspect it before sharing; it may contain application data.

## Security guidance

- Do not permanently add `--no-sandbox` as a generic fix. It disables Chromium's sandbox and materially weakens isolation.
- Do not assume `--disable-gpu` fixes renderer crashes. The upstream 26H2 report says the renderer failure remained after that option.
- Do not turn off Windows security features or alter system policy as a troubleshooting shortcut.
- Prefer a supported Electron patch release or a minimal reproducible test over weakening the app's security boundary.

## Validation status

The Windows Playwright Electron smoke test currently fails because the Electron window and process exit during the test. TypeScript, unit tests, dependency audit and production builds have passed in the latest completed runs. Do not treat the application as verified until the Windows integration test passes and a local Windows launch remains open.
