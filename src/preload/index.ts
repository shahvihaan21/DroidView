import { contextBridge, ipcRenderer } from 'electron';
import type { DeviceProfile, PreviewBounds } from '../shared/types';

contextBridge.exposeInMainWorld('droidview', {
  navigate: (url: string) => ipcRenderer.invoke('preview:navigate', url),
  refresh: () => ipcRenderer.send('preview:refresh'),
  setBounds: (bounds: PreviewBounds) => ipcRenderer.send('preview:bounds', bounds),
  setDevice: (profile: DeviceProfile, touchEnabled: boolean) => ipcRenderer.send('preview:device', profile, touchEnabled),
  openDevTools: () => ipcRenderer.send('preview:devtools'),
  onStatus: (callback: (status: string) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, status: string) => callback(status);
    ipcRenderer.on('preview:status', listener);
    return () => ipcRenderer.removeListener('preview:status', listener);
  },
  onDiagnostic: (callback: (message: string) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, message: string) => callback(message);
    ipcRenderer.on('preview:diagnostic', listener);
    return () => ipcRenderer.removeListener('preview:diagnostic', listener);
  },
  onBoundsRequest: (callback: () => void) => {
    const listener = () => callback();
    ipcRenderer.on('preview:request-bounds', listener);
    return () => ipcRenderer.removeListener('preview:request-bounds', listener);
  }
});
