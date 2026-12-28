// Service worker, install button, update banner and the 2-day "please connect" reminder.
(() => {
  'use strict';
  const LAST_SYNC = 'ns1_last_sync';
  const LIMIT = 48 * 60 * 60 * 1000;
  const el = (id) => document.getElementById(id);
  const read = () => { try { return Number(localStorage.getItem(LAST_SYNC)) || 0; } catch (e) { return 0; } };
  const mark = () => { try { localStorage.setItem(LAST_SYNC, String(Date.now())); } catch (e) { /* storage unavailable */ } };
  let registration = null;
  let dismissedUntil = 0;

  window.ns1Install = { prompt: null };
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.ns1Install.prompt = e;
  });

  if (!read()) mark();

  // A phone can look "online" with no data bundle, so fetch a real file.
  async function checkOnline() {
    try {
      const res = await fetch(`./manifest.webmanifest?ping=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return false;
      mark();
      el('syncOverlay').classList.add('hidden');
      if (registration) registration.update().catch(() => {});
      return true;
    } catch (e) {
      return false;
    }
  }

  async function review() {
    if (await checkOnline()) return;
    if (Date.now() - read() >= LIMIT && Date.now() >= dismissedUntil) el('syncOverlay').classList.remove('hidden');
  }

  function offerUpdate(worker) {
    el('updateBar').classList.remove('hidden');
    el('updateBtn').onclick = () => worker.postMessage('SKIP_WAITING');
  }

  document.addEventListener('DOMContentLoaded', () => {
    el('syncRetryBtn').addEventListener('click', async () => {
      el('syncStatus').textContent = 'Checking…';
      el('syncStatus').textContent = (await checkOnline()) ? '' : 'Still no connection. Turn on data or Wi-Fi.';
    });
    el('syncLaterBtn').addEventListener('click', () => {
      dismissedUntil = Date.now() + 60 * 60 * 1000;
      el('syncOverlay').classList.add('hidden');
    });

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !reloaded) { reloaded = true; location.reload(); }
      });
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        registration = reg;
        if (reg.waiting && navigator.serviceWorker.controller) offerUpdate(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(worker);
          });
        });
      }).catch((err) => console.warn('Service worker failed:', err));
    }

    review();
    setInterval(review, 60 * 60 * 1000);
    window.addEventListener('online', review);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) review(); });
  });
})();
