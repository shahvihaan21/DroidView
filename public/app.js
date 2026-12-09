const presets = {
  pixel: { width: 412, height: 915 },
  galaxy: { width: 360, height: 780 },
  iphone: { width: 393, height: 852 }
};

const form = document.querySelector('#address-form');
const urlInput = document.querySelector('#preview-url');
const frame = document.querySelector('#preview');
const frameShell = document.querySelector('#device-frame');
const deviceSelect = document.querySelector('#device');
const widthInput = document.querySelector('#width');
const heightInput = document.querySelector('#height');
const dimensions = document.querySelector('#dimensions');
const status = document.querySelector('#status');
const errorBanner = document.querySelector('#error');
const logList = document.querySelector('#log-list');

function log(message, kind = 'info') {
  const empty = logList.querySelector('.empty-logs');
  if (empty) empty.remove();
  const item = document.createElement('div');
  item.className = `log-entry ${kind}`;
  item.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  logList.prepend(item);
  while (logList.children.length > 60) logList.lastElementChild.remove();
}

function setStatus(message, bad = false) {
  status.classList.toggle('bad', bad);
  status.lastChild.textContent = ` ${message}`;
}

function validateUrl(input) {
  const raw = input.trim();
  if (!raw) throw new Error('Enter a website address.');
  const candidate = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) ? raw : `http://${raw}`;
  let parsed;
  try { parsed = new URL(candidate); } catch { throw new Error('That address is not valid.'); }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('Only HTTP and HTTPS addresses can be previewed.');
  }
  if (!parsed.hostname || parsed.username || parsed.password) {
    throw new Error('Enter a valid address without embedded credentials.');
  }
  return parsed.href;
}

function updateViewport() {
  const width = Math.min(1600, Math.max(240, Number(widthInput.value) || 412));
  const height = Math.min(2400, Math.max(320, Number(heightInput.value) || 915));
  widthInput.value = width;
  heightInput.value = height;
  frameShell.style.width = `${width + 16}px`;
  frameShell.style.height = `${height + 16}px`;
  frame.style.width = `${width + 16}px`;
  frame.style.height = `${height + 16}px`;
  frame.style.setProperty('--preview-width', `${width}px`);
  frame.style.setProperty('--preview-height', `${height}px`);
  dimensions.textContent = `${width} × ${height}`;
}

function loadPreview(value) {
  errorBanner.hidden = true;
  let target;
  try {
    target = validateUrl(value);
  } catch (error) {
    errorBanner.textContent = error.message;
    errorBanner.hidden = false;
    setStatus('Invalid address', true);
    log(error.message, 'error');
    return;
  }
  urlInput.value = target;
  setStatus('Loading preview…');
  log(`Navigating to ${target}`);
  frame.src = target;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  loadPreview(urlInput.value);
});

document.querySelector('#refresh').addEventListener('click', () => {
  if (!frame.src || frame.src === 'about:blank') return;
  setStatus('Reloading…');
  try { frame.contentWindow.location.reload(); }
  catch { frame.src = frame.src; }
  log('Reload requested');
});

deviceSelect.addEventListener('change', () => {
  const preset = presets[deviceSelect.value];
  if (preset) {
    widthInput.value = preset.width;
    heightInput.value = preset.height;
  }
  updateViewport();
});
for (const input of [widthInput, heightInput]) {
  input.addEventListener('change', () => {
    deviceSelect.value = 'custom';
    updateViewport();
  });
}

document.querySelector('#rotate').addEventListener('click', () => {
  const oldWidth = widthInput.value;
  widthInput.value = heightInput.value;
  heightInput.value = oldWidth;
  deviceSelect.value = 'custom';
  updateViewport();
});

frame.addEventListener('load', () => {
  if (frame.src === 'about:blank') return;
  setStatus('Frame loaded');
  log('The browser reports that the preview frame loaded.');
  errorBanner.hidden = true;
});
frame.addEventListener('error', () => {
  setStatus('Frame failed to load', true);
  errorBanner.textContent = 'The browser could not load this page. Check the address and network connection.';
  errorBanner.hidden = false;
  log('The browser reported a frame loading error.', 'error');
});

document.querySelector('#clear-log').addEventListener('click', () => {
  logList.innerHTML = '<div class="empty-logs"><span>⌁</span><strong>Nothing to report</strong><p>Load a page to see navigation and frame-load status.</p></div>';
});

updateViewport();
