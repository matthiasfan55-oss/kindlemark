// a city carried in the link (after #save=) is only ever used when this device has none yet
try { const m = location.hash.match(/^#save=(.+)$/); if (m && !localStorage.getItem('km-city-1')) { document.documentElement.dataset.wait = 1; window.kmSeed = m[1]; } } catch {}
navigator.storage?.persist?.();
window.kmOffline = 'Not ready for offline yet: stay online a moment';
if ('serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then((r) => {
    // a game left open on the Home Screen still hears about new versions
    document.addEventListener('visibilitychange', () => { if (!document.hidden && navigator.onLine) r.update().catch(() => {}); });
    return navigator.serviceWorker.ready;
  }).then(() => { window.kmOffline = 'Ready to play offline. Saved on this device.'; }).catch(() => { window.kmOffline = 'Offline play could not be set up in this browser'; });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !window.kmUpdate) { window.kmUpdate = 1; dispatchEvent(new Event('km-update')); } });
}
