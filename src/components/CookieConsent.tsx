'use client';

import { useSyncExternalStore, useState } from 'react';

const CONSENT_COOKIE = 'mindlarp_consent_v4';
const CONSENT_VERSION = 'v4';
const MAX_AGE = 60 * 60 * 24 * 180;

type Choice = 'all' | 'necessary';

function readConsent(): string | null {
  if (typeof document === 'undefined') return null;

  // Prefer a valid current-version value if duplicate host-only cookies exist.
  const values = document.cookie.split(';').flatMap((part) => {
    const separator = part.indexOf('=');
    if (separator < 0 || part.slice(0, separator).trim() !== CONSENT_COOKIE) return [];
    try {
      return [decodeURIComponent(part.slice(separator + 1).trim())];
    } catch {
      return [];
    }
  });

  return values.find((value) =>
    value === `${CONSENT_VERSION}:all` || value === `${CONSENT_VERSION}:necessary`,
  ) ?? null;
}

function saveConsent(choice: Choice) {
  const value = encodeURIComponent(`${CONSENT_VERSION}:${choice}`);
  const secure = window.isSecureContext ? '; Secure' : '';
  const attributes = `Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;

  // Shared across the apex site and its chat subdomain. The unique v4 name
  // avoids collisions with any older host-only consent cookie. On localhost
  // and preview domains a Domain attribute would make the browser drop the
  // cookie, so fall back to a host-only cookie there.
  const { hostname } = window.location;
  const domain =
    hostname === 'mindlarp.com' || hostname.endsWith('.mindlarp.com')
      ? '; Domain=mindlarp.com'
      : '';
  document.cookie = `${CONSENT_COOKIE}=${value}; ${attributes}${domain}`;
}

const subscribe = () => () => {};
export function CookieConsent() {
  const [dismissed, dismiss] = useState(false);
  const needsConsent = useSyncExternalStore(subscribe, () => readConsent() === null, () => false);
  if (dismissed || !needsConsent) return null;

  const choose = (choice: Choice) => {
    saveConsent(choice);
    dismiss(true);
  };

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="consent"
    >
      <div>
        <h2 id="cookie-consent-title" className="sr-only">Cookie preferences</h2>
        <p id="cookie-consent-description">
          We use essential cookies and, with your consent, analytics. Your choice lasts 180 days.
        </p>
      </div>
      <button type="button" className="btn btn-ghost" onClick={() => choose('necessary')}>Necessary only</button>
      <button type="button" className="btn btn-solid" onClick={() => choose('all')}>Accept all</button>
    </section>
  );
}
