import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { DeviceProfile } from '../../shared/types';

const devices: DeviceProfile[] = [
  { id: 'pixel-8', name: 'Pixel 8', width: 412, height: 915, deviceScaleFactor: 2.625 },
  { id: 'galaxy-s24', name: 'Galaxy S24', width: 360, height: 780, deviceScaleFactor: 3 },
  { id: 'iphone-15', name: 'iPhone 15', width: 393, height: 852, deviceScaleFactor: 3 },
  { id: 'custom', name: 'Custom', width: 390, height: 844, deviceScaleFactor: 1 }
];

export default function App() {
  const [url, setUrl] = useState('http://localhost:5173');
  const [status, setStatus] = useState('Ready when you are');
  const [error, setError] = useState('');
  const [deviceId, setDeviceId] = useState('pixel-8');
  const [width, setWidth] = useState(412);
  const [height, setHeight] = useState(915);
  const [dpr, setDpr] = useState(2.625);
  const [touch, setTouch] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);
  const slotRef = useRef<HTMLDivElement>(null);
  const profile = useMemo<DeviceProfile>(() => ({
    id: deviceId, name: deviceId === 'custom' ? 'Custom' : devices.find(d => d.id === deviceId)?.name ?? 'Device',
    width, height, deviceScaleFactor: dpr
  }), [deviceId, width, height, dpr]);

  useEffect(() => {
    const offStatus = window.droidview.onStatus(setStatus);
    const offDiagnostic = window.droidview.onDiagnostic((message) => setLogs(old => [message, ...old].slice(0, 80)));
    const sendBounds = () => {
      const rect = slotRef.current?.getBoundingClientRect();
      if (rect) window.droidview.setBounds({ x: rect.x, y: rect.y, width: rect.width, height: rect.height });
    };
    const observer = new ResizeObserver(sendBounds);
    if (slotRef.current) observer.observe(slotRef.current);
    window.addEventListener('resize', sendBounds);
    const request = () => sendBounds();
    window.addEventListener('preview-request-bounds', request);
    sendBounds();
    return () => {
      offStatus(); offDiagnostic(); observer.disconnect();
      window.removeEventListener('resize', sendBounds);
      window.removeEventListener('preview-request-bounds', request);
    };
  }, []);

  useEffect(() => { window.droidview.setDevice(profile, touch); }, [profile, touch]);

  async function navigate(event?: FormEvent) {
    event?.preventDefault();
    setError('');
    const result = await window.droidview.navigate(url);
    if (!result.ok) setError(result.error ?? 'Unable to open this URL.');
  }

  function chooseDevice(id: string) {
    setDeviceId(id);
    const selected = devices.find(device => device.id === id);
    if (selected) { setWidth(selected.width); setHeight(selected.height); setDpr(selected.deviceScaleFactor); }
  }

  function rotate() { setWidth(height); setHeight(width); setDeviceId('custom'); }

  return <main className="app-shell">
    <header className="topbar">
      <div className="brand"><span className="brand-mark">D</span><div><strong>DroidView</strong><small>Mobile web preview</small></div></div>
      <form className="address" onSubmit={navigate}>
        <span className="lock">⌁</span>
        <input aria-label="Preview URL" value={url} onChange={e => setUrl(e.target.value)} spellCheck={false} />
        <button className="primary" type="submit">Load preview</button>
      </form>
      <div className="toolbar-actions">
        <button title="Refresh preview" onClick={() => window.droidview.refresh()}>↻</button>
        <button title="Open Chromium DevTools" onClick={() => window.droidview.openDevTools()}>⌘</button>
      </div>
    </header>

    <section className="controlbar">
      <label>DEVICE <select value={deviceId} onChange={e => chooseDevice(e.target.value)}>{devices.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
      <label>WIDTH <input type="number" min="240" max="1600" value={width} onChange={e => {setWidth(Number(e.target.value));setDeviceId('custom');}} /></label>
      <label>HEIGHT <input type="number" min="320" max="2400" value={height} onChange={e => {setHeight(Number(e.target.value));setDeviceId('custom');}} /></label>
      <label>DPR <select value={dpr} onChange={e => setDpr(Number(e.target.value))}><option value="1">1×</option><option value="2">2×</option><option value="2.625">2.625×</option><option value="3">3×</option></select></label>
      <button className={touch ? 'toggle active' : 'toggle'} onClick={() => setTouch(v => !v)} aria-pressed={touch}>Touch {touch ? 'on' : 'off'}</button>
      <button className="toggle" onClick={rotate}>↻ Rotate</button>
      <span className="status"><i className={status.includes('failed') || status.includes('Could not') ? 'dot bad' : 'dot'} />{status}</span>
    </section>

    <section className="workspace">
      <div className="stage">
        <div className="stage-caption"><span>LIVE VIEWPORT</span><span>{width} × {height} · {dpr} DPR</span></div>
        <div className="device-wrap">
          <div className="device-frame" style={{ width: width + 16, height: height + 16 }}>
            <div className="preview-slot" ref={slotRef} style={{ width, height }} />
          </div>
        </div>
        {error && <div className="error-banner">{error}</div>}
        <div className="stage-hint">Your development server remains in control of HMR and live reload.</div>
      </div>
      <aside className="diagnostics">
        <div className="diag-heading"><div><strong>Diagnostics</strong><small>Browser messages</small></div><button onClick={() => setLogs([])}>Clear</button></div>
        {logs.length === 0 ? <div className="empty-logs"><span>⌁</span><strong>No messages yet</strong><p>Console output and navigation errors will appear here.</p></div> :
          <div className="log-list">{logs.map((log, i) => <div className="log-entry" key={i}>{log}</div>)}</div>}
        <div className="diag-foot">Preview runs in an isolated Chromium renderer.</div>
      </aside>
    </section>
    <footer><span>VIRTUAL DEVICE · NOT AN ANDROID OS EMULATOR</span><span>Built for responsive web development</span></footer>
  </main>;
}
