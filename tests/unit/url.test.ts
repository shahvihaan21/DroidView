import { describe, expect, it } from 'vitest';
import { normalizePreviewUrl } from '../../src/shared/url';

describe('normalizePreviewUrl', () => {
  it('adds http to a local development address', () => {
    expect(normalizePreviewUrl('localhost:5173')).toBe('http://localhost:5173/');
  });
  it('preserves HTTPS URLs', () => {
    expect(normalizePreviewUrl('https://example.com')).toBe('https://example.com/');
  });
  it('rejects script and file protocols', () => {
    expect(() => normalizePreviewUrl('javascript:alert(1)')).toThrow(/HTTP and HTTPS/);
    expect(() => normalizePreviewUrl('file:///etc/passwd')).toThrow(/HTTP and HTTPS/);
  });
  it('rejects embedded credentials', () => {
    expect(() => normalizePreviewUrl('https://user:pass@example.com')).toThrow(/credentials/);
  });
  it('rejects empty input', () => {
    expect(() => normalizePreviewUrl('  ')).toThrow(/Enter a URL/);
  });
});
