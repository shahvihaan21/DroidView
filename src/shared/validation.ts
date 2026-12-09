import type { DeviceProfile, PreviewBounds } from './types';

export function isValidDeviceProfile(value: unknown): value is DeviceProfile {
  if (typeof value !== 'object' || value === null) return false;
  const profile = value as Record<string, unknown>;
  return typeof profile.id === 'string' && profile.id.length > 0 && profile.id.length <= 64
    && typeof profile.name === 'string' && profile.name.length > 0 && profile.name.length <= 80
    && Number.isInteger(profile.width) && Number(profile.width) >= 240 && Number(profile.width) <= 1600
    && Number.isInteger(profile.height) && Number(profile.height) >= 320 && Number(profile.height) <= 2400
    && typeof profile.deviceScaleFactor === 'number' && Number.isFinite(profile.deviceScaleFactor)
    && profile.deviceScaleFactor >= 0.5 && profile.deviceScaleFactor <= 5;
}

export function isValidPreviewBounds(value: unknown): value is PreviewBounds {
  if (typeof value !== 'object' || value === null) return false;
  const bounds = value as Record<string, unknown>;
  return ['x', 'y', 'width', 'height'].every(key =>
    typeof bounds[key] === 'number' && Number.isFinite(bounds[key])
  ) && Number(bounds.width) > 0 && Number(bounds.height) > 0;
}
