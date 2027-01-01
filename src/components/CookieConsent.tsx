'use client';

import { useEffect, useState } from 'react';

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

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readConsent() === null);
  }, []);

  if (!visible) return null;

  const choose = (choice: Choice) => {
    saveConsent(choice);
    setVisible(false);
  };

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      style={{
        position: 'fixed',
        zIndex: 10000,
        left: 'max(12px, env(safe-area-inset-left))',
        right: 'max(12px, env(safe-area-inset-right))',
        bottom: 'max(12px, env(safe-area-inset-bottom))',
        width: 'auto',
        maxWidth: 480,
        marginLeft: 'auto',
        padding: '20px 22px',
        borderRadius: 10,
        border: '1px solid rgba(255,255,255,.14)',
        background: 'rgba(10, 10, 12, 0.94)',
        backdropFilter: 'blur(16px)',
        color: '#ffffff',
        boxShadow: '0 18px 60px rgba(0,0,0,.6)',
        fontFamily: 'inherit',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: '#8e8e93', marginBottom: 6 }}>
        MindLarp · Privacy
      </div>
      <h2 id="cookie-consent-title" style={{ fontSize: 16, lineHeight: 1.3, margin: '0 0 8px', fontWeight: 500 }}>
        Cookie preferences
      </h2>
      <p id="cookie-consent-description" style={{ fontSize: 13, lineHeight: 1.55, color: '#a1a1aa', margin: '0 0 16px' }}>
        Essential cookies keep the service secure and working. Optional analytics cookies are used only if you accept all. Your choice is stored for 180 days.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" onClick={() => choose('all')} style={{ border: '1px solid #ffffff', borderRadius: 6, padding: '9px 15px', fontSize: 13, background: '#ffffff', color: '#0a0a0a', fontWeight: 500, cursor: 'pointer' }}>
          Accept all
        </button>
        <button type="button" onClick={() => choose('necessary')} style={{ border: '1px solid rgba(255,255,255,.2)', borderRadius: 6, padding: '9px 15px', fontSize: 13, background: 'rgba(255,255,255,.04)', color: '#ffffff', fontWeight: 500, cursor: 'pointer' }}>
          Necessary only
        </button>
      </div>
    </section>
  );
}
