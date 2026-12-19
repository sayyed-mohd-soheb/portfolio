export function trackContactClick(channel) {
  try {
    const normalized = String(channel || '').toLowerCase();
    if (!normalized) return;
    const body = JSON.stringify({ channel: normalized });

    fetch('/api/contact/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon('/api/contact/click', blob);
      }
    });
  } catch {
    // Ignore tracking errors
  }
}
