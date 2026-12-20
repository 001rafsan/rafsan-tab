const toggle = document.getElementById('toggleEnabled');
const statusText = document.getElementById('statusText');
const openBtn = document.getElementById('openTabBtn');
const pills = document.querySelectorAll('.pop-pill');

function renderState(enabled) {
  toggle.checked = enabled;
  statusText.textContent = enabled ? 'Active on New Tab' : 'Paused · Using Chrome Default';
  statusText.classList.toggle('off', !enabled);
}

chrome.storage.local.get({ rafsantab_enabled: true, rafsantab_mode: 'chill' }, (res) => {
  renderState(res.rafsantab_enabled !== false);
  const mode = res.rafsantab_mode || 'chill';
  pills.forEach((p) => p.classList.toggle('active', p.dataset.mode === mode));
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.local.set({ rafsantab_enabled: enabled });
  renderState(enabled);
});

pills.forEach((p) => {
  p.addEventListener('click', () => {
    const mode = p.dataset.mode;
    chrome.storage.local.set({ rafsantab_mode: mode });
    pills.forEach((x) => x.classList.toggle('active', x === p));
  });
});

openBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: toggle.checked ? chrome.runtime.getURL('newtab.html') : 'chrome://new-tab-page' });
});
