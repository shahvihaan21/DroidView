import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { expect, test, _electron as electron } from '@playwright/test';

test('boots DroidView, verifies its bridge, and exercises an isolated preview', async () => {
  test.setTimeout(120_000);

  let fixtureServer: Server | undefined;
  let electronApp: Awaited<ReturnType<typeof electron.launch>> | undefined;
  let previewBridgeExposure: string | undefined;

  try {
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
      fixtureServer?.once('error', reject);
      fixtureServer?.listen(0, '127.0.0.1', resolve);
    });
    const address = fixtureServer.address() as AddressInfo;
    const fixtureUrl = `http://127.0.0.1:${address.port}/`;

    electronApp = await electron.launch({
      args: ['.', '--disable-gpu'],
      timeout: 45_000,
      env: {
        ...process.env,
        NODE_ENV: 'production',
        ELECTRON_RENDERER_URL: ''
      }
    });
    const page = await electronApp.firstWindow();
    page.on('close', () => console.error('[E2E] Electron BrowserWindow closed.'));
    electronApp.process().on('exit', (code, signal) => console.error('[E2E] Electron process exited:', { code, signal }));
    await page.waitForLoadState('domcontentloaded');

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

    await page.getByRole('textbox', { name: 'Preview URL' }).fill(fixtureUrl);
    await page.getByRole('button', { name: 'Load preview' }).click();
    await expect(page.locator('.status')).toContainText('Preview ready');
    await expect.poll(() => previewBridgeExposure).toBe('undefined');
    await expect(page.locator('.log-list')).toContainText('DROIDVIEW_E2E_PREVIEW_CONSOLE');

    await page.getByRole('textbox', { name: 'Preview URL' }).fill('file:///C:/Windows/win.ini');
    await page.getByRole('button', { name: 'Load preview' }).click();
    await expect(page.locator('.error-banner')).toContainText('HTTP and HTTPS');
  } finally {
    if (electronApp) await electronApp.close();
    if (fixtureServer?.listening) {
      await new Promise<void>(resolve => fixtureServer?.close(() => resolve()));
    }
  }
});
