export function normalizePreviewUrl(input: string): string {
  const raw = input.trim();
  if (!raw) throw new Error('Enter a URL to preview.');
  const candidate = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) ? raw : `http://${raw}`;
  let parsed: URL;
  try { parsed = new URL(candidate); } catch { throw new Error('That URL is not valid.'); }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only HTTP and HTTPS addresses are supported.');
  }
  if (!parsed.hostname || parsed.username || parsed.password) {
    throw new Error('Enter a valid address without embedded credentials.');
  }
  return parsed.toString();
}
