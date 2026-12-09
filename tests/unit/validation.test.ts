import { describe, expect, it } from 'vitest';
import { isValidDeviceProfile, isValidPreviewBounds } from '../../src/shared/validation';

describe('isValidDeviceProfile', () => {
  const valid = { id: 'pixel-8', name: 'Pixel 8', width: 412, height: 915, deviceScaleFactor: 2.625 };
  it('accepts a valid device profile', () => expect(isValidDeviceProfile(valid)).toBe(true));
  it('rejects null and non-object values', () => {
    expect(isValidDeviceProfile(null)).toBe(false);
    expect(isValidDeviceProfile('pixel-8')).toBe(false);
  });
  it('rejects out-of-range and fractional dimensions', () => {
    expect(isValidDeviceProfile({ ...valid, width: 239 })).toBe(false);
    expect(isValidDeviceProfile({ ...valid, height: 2401 })).toBe(false);
    expect(isValidDeviceProfile({ ...valid, width: 412.5 })).toBe(false);
  });
  it('rejects invalid scale factors and malformed labels', () => {
    expect(isValidDeviceProfile({ ...valid, deviceScaleFactor: 0 })).toBe(false);
    expect(isValidDeviceProfile({ ...valid, name: '' })).toBe(false);
  });
});

describe('isValidPreviewBounds', () => {
  it('accepts finite positive bounds', () => {
    expect(isValidPreviewBounds({ x: 10, y: 20, width: 390, height: 844 })).toBe(true);
  });
  it('rejects malformed, non-finite and zero-size bounds', () => {
    expect(isValidPreviewBounds(null)).toBe(false);
    expect(isValidPreviewBounds({ x: 0, y: 0, width: 0, height: 20 })).toBe(false);
    expect(isValidPreviewBounds({ x: 0, y: Number.NaN, width: 10, height: 20 })).toBe(false);
  });
});
