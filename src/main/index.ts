import { app, BrowserWindow, WebContentsView, ipcMain, session } from 'electron';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizePreviewUrl } from '../shared/url';
import { isValidDeviceProfile, isValidPreviewBounds } from '../shared/validation';
import type { DeviceProfile } from '../shared/types';

let mainWindow: BrowserWindow | null = null;
let previewView: WebContentsView | null = null;
let activeProfile: DeviceProfile = { id: 'pixel-8', name: 'Pixel 8', width: 412, height: 915, deviceScaleFactor: 2.625 };
let touchEnabled = true;

const isTrustedUi = (event: Electron.IpcMainEvent | Electron.IpcMainInvokeEvent) =>
  mainWindow !== null && event.sender === mainWindow.webContents
  && event.senderFrame === mainWindow.webContents.mainFrame;

function isTrustedAppUrl(candidate: string): boolean {
  try {
    if (process.env.ELECTRON_RENDERER_URL) {
      const expected = new URL(process.env.ELECTRON_RENDERER_URL);
      const actual = new URL(candidate);
      return actual.origin === expected.origin && actual.pathname === expected.pathname;
    }
    return candidate.startsWith('file:')
      && fileURLToPath(candidate) === join(__dirname, '../renderer/index.html');
  } catch {
    return false;
  }
}

function sendStatus(status: string) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('preview:status', status);
}

function sendDiagnostic(message: string) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('preview:diagnostic', message);
}

async function applyEmulation() {
  if (!previewView || previewView.webContents.isDestroyed()) return;
  const debuggerApi = previewView.webContents.debugger;
  try {
    if (!debuggerApi.isAttached()) debuggerApi.attach('1.3');
    await debuggerApi.sendCommand('Emulation.setDeviceMetricsOverride', {
      width: activeProfile.width,
      height: activeProfile.height,
      deviceScaleFactor: activeProfile.deviceScaleFactor,
      mobile: true
    });
    await debuggerApi.sendCommand('Emulation.setTouchEmulationEnabled', {
      enabled: touchEnabled,
      maxTouchPoints: touchEnabled ? 5 : 1
    });
  } catch (error) {
    sendDiagnostic('Emulation warning: ' + String(error));
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 1000,
    minWidth: 900,
    minHeight: 680,
    backgroundColor: '#0b0e14',
    title: 'DroidView',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  previewView = new WebContentsView({
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });
  mainWindow.contentView.addChildView(previewView);
  previewView.setBounds({ x: 0, y: 0, width: activeProfile.width, height: activeProfile.height });
  previewView.setBackgroundColor('#ffffff');

  const previewContents = previewView.webContents;
  previewContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  const restrictPreviewNavigation = (event: Electron.Event, url: string) => {
    try { normalizePreviewUrl(url); } catch { event.preventDefault(); }
  };
  previewContents.on('will-navigate', restrictPreviewNavigation);
  previewContents.on('will-redirect', restrictPreviewNavigation);
  previewContents.on('did-start-loading', () => sendStatus('Loading preview…'));
  previewContents.on('did-stop-loading', () => sendStatus('Preview ready'));
  previewContents.on('did-fail-load', (_event, code, description, validatedURL, isMainFrame) => {
    if (isMainFrame && code !== -3) {
      sendStatus('Could not load page');
      sendDiagnostic('Navigation failed (' + code + '): ' + description + ' — ' + validatedURL);
    }
  });
  previewContents.on('console-message', (_event, level, message) => {
    sendDiagnostic('Console ' + level + ': ' + message);
  });
  previewContents.on('render-process-gone', (_event, details) => {
    sendStatus('Preview process stopped');
    sendDiagnostic('Preview renderer stopped: ' + details.reason);
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isTrustedAppUrl(url)) event.preventDefault();
  });
  mainWindow.webContents.on('will-redirect', (event, url) => {
    if (!isTrustedAppUrl(url)) event.preventDefault();
  });
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.on('resize', () => mainWindow?.webContents.send('preview:request-bounds'));
  mainWindow.on('closed', () => {
    try { previewView?.webContents.debugger.detach(); } catch { /* already detached */ }
    previewView = null;
    mainWindow = null;
  });

  if (process.env.ELECTRON_RENDERER_URL) {
    void mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    void mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }
}

ipcMain.handle('preview:navigate', async (event, input: unknown) => {
  if (!isTrustedUi(event) || !previewView) return { ok: false, error: 'Request rejected.' };
  if (typeof input !== 'string') return { ok: false, error: 'Enter a valid URL.' };
  try {
    const url = normalizePreviewUrl(input);
    sendStatus('Connecting…');
    await previewView.webContents.loadURL(url);
    await applyEmulation();
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load this address.';
    sendStatus('Navigation failed');
    sendDiagnostic(message);
    return { ok: false, error: message };
  }
});

ipcMain.on('preview:refresh', event => {
  if (isTrustedUi(event)) previewView?.webContents.reload();
});

ipcMain.on('preview:bounds', (event, bounds: unknown) => {
  if (!isTrustedUi(event) || !previewView || !mainWindow || !isValidPreviewBounds(bounds)) return;
  const content = mainWindow.getContentBounds();
  const width = Math.max(1, Math.min(Math.round(bounds.width), content.width));
  const height = Math.max(1, Math.min(Math.round(bounds.height), content.height));
  const x = Math.max(0, Math.min(Math.round(bounds.x), content.width - width));
  const y = Math.max(0, Math.min(Math.round(bounds.y), content.height - height));
  previewView.setBounds({ x, y, width, height });
  void applyEmulation();
});

ipcMain.on('preview:device', (event, profile: unknown, touch: unknown) => {
  if (!isTrustedUi(event) || !previewView || !isValidDeviceProfile(profile) || typeof touch !== 'boolean') return;
  activeProfile = profile;
  touchEnabled = touch;
  void applyEmulation();
});

ipcMain.on('preview:devtools', event => {
  if (isTrustedUi(event) && previewView) previewView.webContents.openDevTools({ mode: 'detach' });
});

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('before-quit', () => { try { previewView?.webContents.debugger.detach(); } catch { /* already detached */ } });
