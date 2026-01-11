const banner = document.getElementById('cookie-banner');
const acceptBtn = document.getElementById('cookie-accept');
const closeBtn = document.getElementById('cookie-close');

const CONSENT_KEY = 'cookie-consent';

/* ---------- helpers ---------- */

function hideBanner() {
  banner.hidden = true;
}

function showBanner() {
  banner.hidden = false;
}

function getStorage() {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return localStorage;
  } catch {
    return null;
  }
}

/* ---------- logic ---------- */

const storage = getStorage();
const consent = storage?.getItem(CONSENT_KEY);

console.log('Cookie consent state:', consent); // helpful during dev

if (consent === 'accepted' || consent === 'dismissed') {
  hideBanner();
} else {
  showBanner();
}

/* ---------- events ---------- */

acceptBtn.addEventListener('click', () => {
  storage?.setItem(CONSENT_KEY, 'accepted');
  hideBanner();
});

closeBtn.addEventListener('click', () => {
  storage?.setItem(CONSENT_KEY, 'dismissed');
  hideBanner();
});

/* ---------- DEV RESET (uncomment if needed) ---------- */
// localStorage.removeItem(CONSENT_KEY);