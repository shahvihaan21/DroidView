import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { expect, test, _electron as electron, type ElectronApplication, type Page } from '@playwright/test';

let fixtureServer: Server;
let fixtureUrl = '';
let electronApp: ElectronApplication;
let page: Page;
let previewBridgeExposure: string | undefined;

test.beforeAll('start fixture server and Electron', async () => {
  test.setTimeout(60_000);
  fixtureServer = createServer((request, response) => {
    const requestUrl = new URL(request.url ?? '/', 'http://127.0.0.1');
    if (requestUrl.pathname === '/bridge-check') {
      previewBridgeExposure = requestUrl.searchParams.get('bridge') ?? 'missing';
      response.writeHead(204).end();
      return;
    }

    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>DroidView E2E Fixture</title></head>
<body>
  <main id="fixture">Preview fixture loaded</main>
  <script>
    fetch('/bridge-check?bridge=' + typeof window.droidview).catch(() => {});
    console.error('DROIDVIEW_E2E_PREVIEW_CONSOLE');
  </script>
</body>
</html>`);
  });

  await new Promise<void>((resolve, reject) => {
    fixtureServer.once('error', reject);
    fixtureServer.listen(0, '127.0.0.1', resolve);
  });
  const address = fixtureServer.address() as AddressInfo;
  fixtureUrl = `http://127.0.0.1:${address.port}/`;

  electronApp = await electron.launch({
    args: ['.'],
    timeout: 45_000,
    env: {
      ...process.env,
      NODE_ENV: 'production',
      ELECTRON_RENDERER_URL: ''
    }
  });
  page = await electronApp.firstWindow();
  await page.waitForLoadState('domcontentloaded');
});

test.afterAll('close Electron and fixture server', async () => {
  if (electronApp) await electronApp.close();
  if (fixtureServer?.listening) {
    await new Promise<void>(resolve => fixtureServer.close(() => resolve()));
  }
});

test('starts the desktop app and exposes only the intended UI bridge', async () => {
  await expect(page.locator('.brand strong')).toHaveText('DroidView');
  await expect(page.locator('.status')).toContainText('Ready when you are');

  const bridge = await page.evaluate(() => ({
    navigate: typeof window.droidview?.navigate,
    refresh: typeof window.droidview?.refresh,
    setBounds: typeof window.droidview?.setBounds,
    setDevice: typeof window.droidview?.setDevice,
    openDevTools: typeof window.droidview?.openDevTools
  }));

  expect(bridge).toEqual({
    navigate: 'function',
    refresh: 'function',
    setBounds: 'function',
    setDevice: 'function',
    openDevTools: 'function'
  });
});

test('loads a local preview, forwards diagnostics, and keeps preload privileges isolated', async () => {
  await page.getByRole('textbox', { name: 'Preview URL' }).fill(fixtureUrl);
  await page.getByRole('button', { name: 'Load preview' }).click();

  await expect(page.locator('.status')).toContainText('Preview ready');
  await expect.poll(() => previewBridgeExposure).toBe('undefined');
  await expect(page.locator('.log-list')).toContainText('DROIDVIEW_E2E_PREVIEW_CONSOLE');
});

test('rejects unsupported protocols without sending them to the preview', async () => {
  await page.getByRole('textbox', { name: 'Preview URL' }).fill('file:///C:/Windows/win.ini');
  await page.getByRole('button', { name: 'Load preview' }).click();

  await expect(page.locator('.error-banner')).toContainText('HTTP and HTTPS');
});
