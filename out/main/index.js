"use strict";
const electron = require("electron");
const node_path = require("node:path");
const node_url = require("node:url");
function normalizePreviewUrl(input) {
  const raw = input.trim();
  if (!raw) throw new Error("Enter a URL to preview.");
  const hostWithPort = /^[^/:\s]+:\d+(?:[/?#]|$)/.test(raw);
  const hasScheme = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) && !hostWithPort;
  const candidate = hasScheme ? raw : `http://${raw}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error("That URL is not valid.");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only HTTP and HTTPS addresses are supported.");
  }
  if (!parsed.hostname || parsed.username || parsed.password) {
    throw new Error("Enter a valid address without embedded credentials.");
  }
  return parsed.toString();
}
function isValidDeviceProfile(value) {
  if (typeof value !== "object" || value === null) return false;
  const profile = value;
  return typeof profile.id === "string" && profile.id.length > 0 && profile.id.length <= 64 && typeof profile.name === "string" && profile.name.length > 0 && profile.name.length <= 80 && Number.isInteger(profile.width) && Number(profile.width) >= 240 && Number(profile.width) <= 1600 && Number.isInteger(profile.height) && Number(profile.height) >= 320 && Number(profile.height) <= 2400 && typeof profile.deviceScaleFactor === "number" && Number.isFinite(profile.deviceScaleFactor) && profile.deviceScaleFactor >= 0.5 && profile.deviceScaleFactor <= 5;
}
function isValidPreviewBounds(value) {
  if (typeof value !== "object" || value === null) return false;
  const bounds = value;
  return ["x", "y", "width", "height"].every(
    (key) => typeof bounds[key] === "number" && Number.isFinite(bounds[key])
  ) && Number(bounds.width) > 0 && Number(bounds.height) > 0;
}
let mainWindow = null;
let previewView = null;
let activeProfile = { id: "pixel-8", name: "Pixel 8", width: 412, height: 915, deviceScaleFactor: 2.625 };
let touchEnabled = true;
function reportStartupError(stage, error) {
  const detail = error instanceof Error ? error.stack ?? error.message : String(error);
  const message = `[DroidView] ${stage}: ${detail}`;
  console.error(message);
  if (electron.app.isReady()) electron.dialog.showErrorBox("DroidView startup error", message);
}
process.on("uncaughtExceptionMonitor", (error, origin) => {
  console.error(`[DroidView] Uncaught exception (${origin}):`, error);
});
const isTrustedUi = (event) => mainWindow !== null && event.sender === mainWindow.webContents && event.senderFrame === mainWindow.webContents.mainFrame;
function isTrustedAppUrl(candidate) {
  try {
    if (process.env.ELECTRON_RENDERER_URL) {
      const expected = new URL(process.env.ELECTRON_RENDERER_URL);
      const actual = new URL(candidate);
      return actual.origin === expected.origin && actual.pathname === expected.pathname;
    }
    return candidate.startsWith("file:") && node_url.fileURLToPath(candidate) === node_path.join(__dirname, "../renderer/index.html");
  } catch {
    return false;
  }
}
function sendStatus(status) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send("preview:status", status);
}
function sendDiagnostic(message) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send("preview:diagnostic", message);
}
async function applyEmulation() {
  if (!previewView || previewView.webContents.isDestroyed()) return;
  const debuggerApi = previewView.webContents.debugger;
  try {
    if (!debuggerApi.isAttached()) debuggerApi.attach("1.3");
    await debuggerApi.sendCommand("Emulation.setDeviceMetricsOverride", {
      width: activeProfile.width,
      height: activeProfile.height,
      deviceScaleFactor: activeProfile.deviceScaleFactor,
      mobile: true
    });
    await debuggerApi.sendCommand("Emulation.setTouchEmulationEnabled", {
      enabled: touchEnabled,
      maxTouchPoints: touchEnabled ? 5 : 1
    });
  } catch (error) {
    sendDiagnostic("Emulation warning: " + String(error));
    console.warn("[DroidView] Preview emulation warning:", error);
  }
}
function createWindow() {
  console.info("[DroidView] Creating application window", {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
    platform: process.platform,
    rendererUrl: process.env.ELECTRON_RENDERER_URL ?? null
  });
  mainWindow = new electron.BrowserWindow({
    width: 1440,
    height: 1e3,
    minWidth: 900,
    minHeight: 680,
    backgroundColor: "#0b0e14",
    title: "DroidView",
    webPreferences: {
      preload: node_path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  previewView = new electron.WebContentsView({
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });
  mainWindow.contentView.addChildView(previewView);
  previewView.setBounds({ x: 0, y: 0, width: activeProfile.width, height: activeProfile.height });
  previewView.setBackgroundColor("#ffffff");
  const previewContents = previewView.webContents;
  previewContents.setWindowOpenHandler(() => ({ action: "deny" }));
  const restrictPreviewNavigation = (event, url) => {
    try {
      normalizePreviewUrl(url);
    } catch {
      event.preventDefault();
    }
  };
  previewContents.on("will-navigate", restrictPreviewNavigation);
  previewContents.on("will-redirect", restrictPreviewNavigation);
  previewContents.on("did-start-loading", () => sendStatus("Loading preview…"));
  previewContents.on("did-stop-loading", () => sendStatus("Preview ready"));
  previewContents.on("did-fail-load", (_event, code, description, validatedURL, isMainFrame) => {
    if (isMainFrame && code !== -3) {
      sendStatus("Could not load page");
      sendDiagnostic("Navigation failed (" + code + "): " + description + " — " + validatedURL);
    }
  });
  previewContents.on("console-message", (event) => {
    const details = event;
    sendDiagnostic("Console " + details.level + ": " + details.message);
  });
  previewContents.on("render-process-gone", (_event, details) => {
    console.error("[DroidView] Preview renderer process exited:", details);
    sendStatus("Preview process stopped");
    sendDiagnostic("Preview renderer stopped: " + details.reason);
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!isTrustedAppUrl(url)) {
      console.error("[DroidView] Blocked application UI navigation:", url);
      event.preventDefault();
    }
  });
  mainWindow.webContents.on("will-redirect", (event, url) => {
    if (!isTrustedAppUrl(url)) {
      console.error("[DroidView] Blocked application UI redirect:", url);
      event.preventDefault();
    }
  });
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  mainWindow.webContents.on("did-finish-load", () => {
    console.info("[DroidView] Application UI finished loading:", mainWindow?.webContents.getURL());
  });
  mainWindow.webContents.on("did-fail-load", (_event, code, description, validatedURL, isMainFrame) => {
    if (isMainFrame && code !== -3) {
      console.error("[DroidView] Application UI failed to load:", { code, description, validatedURL });
      electron.dialog.showErrorBox("DroidView could not load its interface", `Error ${code}: ${description}

${validatedURL}`);
    }
  });
  mainWindow.webContents.on("render-process-gone", (_event, details) => {
    console.error("[DroidView] Application UI renderer exited unexpectedly:", details);
    electron.dialog.showErrorBox(
      "DroidView interface crashed",
      `The application interface renderer exited.
Reason: ${details.reason}
Exit code: ${details.exitCode}

Check the terminal output for additional diagnostics.`
    );
  });
  mainWindow.webContents.on("preload-error", (_event, preloadPath, error) => {
    console.error("[DroidView] Preload script failed:", preloadPath, error);
  });
  mainWindow.webContents.on("console-message", (event) => {
    const details = event;
    if (details.level === "warning" || details.level === "error") {
      console.error("[DroidView] UI console message:", {
        level: details.level,
        message: details.message,
        line: details.lineNumber,
        sourceId: details.sourceId
      });
    }
  });
  mainWindow.webContents.on("unresponsive", () => {
    console.error("[DroidView] Application UI became unresponsive.");
  });
  mainWindow.on("close", () => console.info("[DroidView] Application window close requested."));
  mainWindow.on("resize", () => mainWindow?.webContents.send("preview:request-bounds"));
  mainWindow.on("closed", () => {
    console.info("[DroidView] Application window closed.");
    try {
      previewView?.webContents.debugger.detach();
    } catch {
    }
    previewView = null;
    mainWindow = null;
  });
  const load = process.env.ELECTRON_RENDERER_URL ? mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL) : mainWindow.loadFile(node_path.join(__dirname, "../renderer/index.html"));
  void load.catch((error) => reportStartupError("Failed to load application UI", error));
}
electron.ipcMain.handle("preview:navigate", async (event, input) => {
  if (!isTrustedUi(event) || !previewView) return { ok: false, error: "Request rejected." };
  if (typeof input !== "string") return { ok: false, error: "Enter a valid URL." };
  try {
    const url = normalizePreviewUrl(input);
    sendStatus("Connecting…");
    await previewView.webContents.loadURL(url);
    await applyEmulation();
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load this address.";
    sendStatus("Navigation failed");
    sendDiagnostic(message);
    return { ok: false, error: message };
  }
});
electron.ipcMain.on("preview:refresh", (event) => {
  if (isTrustedUi(event)) previewView?.webContents.reload();
});
electron.ipcMain.on("preview:bounds", (event, bounds) => {
  if (!isTrustedUi(event) || !previewView || !mainWindow || !isValidPreviewBounds(bounds)) return;
  const content = mainWindow.getContentBounds();
  const width = Math.max(1, Math.min(Math.round(bounds.width), content.width));
  const height = Math.max(1, Math.min(Math.round(bounds.height), content.height));
  const x = Math.max(0, Math.min(Math.round(bounds.x), content.width - width));
  const y = Math.max(0, Math.min(Math.round(bounds.y), content.height - height));
  previewView.setBounds({ x, y, width, height });
  void applyEmulation();
});
electron.ipcMain.on("preview:device", (event, profile, touch) => {
  if (!isTrustedUi(event) || !previewView || !isValidDeviceProfile(profile) || typeof touch !== "boolean") return;
  activeProfile = profile;
  touchEnabled = touch;
  void applyEmulation();
});
electron.ipcMain.on("preview:devtools", (event) => {
  if (isTrustedUi(event) && previewView) previewView.webContents.openDevTools({ mode: "detach" });
});
electron.app.whenReady().then(() => {
  console.info("[DroidView] Electron app is ready.");
  electron.session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  createWindow();
  electron.app.on("activate", () => {
    if (electron.BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}).catch((error) => reportStartupError("Electron app initialization failed", error));
electron.app.on("window-all-closed", () => {
  console.info("[DroidView] All application windows closed.");
  if (process.platform !== "darwin") electron.app.quit();
});
electron.app.on("before-quit", () => {
  console.info("[DroidView] Application is quitting.");
  try {
    previewView?.webContents.debugger.detach();
  } catch {
  }
});
