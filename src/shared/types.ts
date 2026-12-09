export type DeviceProfile = {
  id: string;
  name: string;
  width: number;
  height: number;
  deviceScaleFactor: number;
};

export type PreviewBounds = { x: number; y: number; width: number; height: number };

export type DroidViewApi = {
  navigate: (url: string) => Promise<{ ok: boolean; error?: string }>;
  refresh: () => void;
  setBounds: (bounds: PreviewBounds) => void;
  setDevice: (profile: DeviceProfile, touchEnabled: boolean) => void;
  openDevTools: () => void;
  onStatus: (callback: (status: string) => void) => () => void;
  onDiagnostic: (callback: (message: string) => void) => () => void;
  onBoundsRequest: (callback: () => void) => () => void;
};

declare global {
  interface Window { droidview: DroidViewApi }
}
