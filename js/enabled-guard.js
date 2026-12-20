// Early ON/OFF gate: if user toggled RafsanTab 3D OFF from the extension popup,
// redirect immediately to Chrome's native New Tab Page.
(function () {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.tabs) {
      chrome.storage.local.get({ rafsantab_enabled: true }, (res) => {
        if (res && res.rafsantab_enabled === false) {
          chrome.tabs.getCurrent((tab) => {
            if (tab && tab.id != null) {
              chrome.tabs.update(tab.id, { url: 'chrome://new-tab-page' });
            } else {
              window.location.replace('chrome://new-tab-page');
            }
          });
        }
      });
    }
  } catch (_) {}
})();
