import test from 'node:test';
import assert from 'node:assert/strict';

function validateUrl(input) {
  const raw = input.trim();
  if (!raw) throw new Error('Enter a website address.');
  const hostWithPort = /^[^/:\s]+:\d+(?:[/?#]|$)/.test(raw);
  const hasScheme = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) && !hostWithPort;
  const candidate = hasScheme ? raw : `http://${raw}`;
  let parsed;
  try { parsed = new URL(candidate); } catch { throw new Error('That address is not valid.'); }
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Only HTTP and HTTPS addresses can be previewed.');
  if (!parsed.hostname || parsed.username || parsed.password) throw new Error('Enter a valid address without embedded credentials.');
  return parsed.href;
}

test('adds http to a local development host with a port', () => {
  assert.equal(validateUrl('localhost:5173'), 'http://localhost:5173/');
});
test('accepts https addresses', () => {
  assert.equal(validateUrl('https://example.com'), 'https://example.com/');
});
test('rejects executable and local-file protocols', () => {
  assert.throws(() => validateUrl('javascript:alert(1)'));
  assert.throws(() => validateUrl('file:///C:/secret.txt'));
});
test('rejects embedded credentials', () => {
  assert.throws(() => validateUrl('https://user:pass@example.com'));
});
test('rejects empty and malformed addresses', () => {
  assert.throws(() => validateUrl(''));
  assert.throws(() => validateUrl('http://'));
});
