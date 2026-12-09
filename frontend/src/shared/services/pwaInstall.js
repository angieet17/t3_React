let deferredPrompt = null;
const listeners = new Set();

function isStandaloneMode() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

let installed = isStandaloneMode();

function notify() {
  const snapshot = getPwaState();
  listeners.forEach((listener) => listener(snapshot));
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    notify();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installed = true;
    notify();
  });
}

export function getPwaState() {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;

  return {
    canPrompt: Boolean(deferredPrompt),
    isInstalled: installed,
    isIos,
  };
}

export function subscribePwaState(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function promptPwaInstall() {
  if (!deferredPrompt) return { outcome: 'unavailable' };

  deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  deferredPrompt = null;
  if (choice?.outcome === 'accepted') {
    installed = true;
  }
  notify();
  return choice;
}
