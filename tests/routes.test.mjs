import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.SITE_URL || 'http://localhost:3000';
const origin = 'https://mindlarp.com';
const pages = [
  '/', '/models', '/docs', '/pricing', '/changelog',
  '/legal/en/offer', '/legal/ru/offer', '/legal/en/privacy', '/legal/ru/privacy',
];
const payment = ['/payment/success', '/payment/failed'];

async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

for (const path of [...pages, ...payment]) {
  test(path, async () => {
    const html = await get(path);
    assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]).href, origin + path);
    assert.equal(new URL(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1]).href, origin + path);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.equal(title?.match(/MindLarp/g)?.length, 1);
    assert.equal(/<meta name="robots" content="[^"]*noindex/.test(html), payment.includes(path));
    if (path.startsWith('/legal/')) {
      const [, , lang, kind] = path.split('/');
      assert.ok(html.includes('<article lang="' + lang + '"'));
      for (const locale of ['ru', 'en']) {
        assert.ok(html.includes(`hrefLang="${locale}" href="${origin}/legal/${locale}/${kind}"`));
      }
    }
  });
}

test('search index lists public pages only', async () => {
  assert.ok((await get('/robots.txt')).includes('Sitemap: ' + origin + '/sitemap.xml'));
  const sitemap = await get('/sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), pages.map(path => origin + path).sort());
});

test('production security headers are present once on every page', async () => {
  for (const path of [...pages, ...payment]) {
    const { headers, status } = await fetch(new URL(path, base), {
      method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(15000),
    });
    assert.equal(status, 200, path);
    assert.equal(headers.get('x-content-type-options'), 'nosniff', path);
    assert.equal(headers.get('x-frame-options'), 'DENY', path);
    assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin', path);
    assert.equal(headers.get('permissions-policy'), 'camera=(), microphone=(), geolocation=(), payment=()', path);
    const csp = headers.get('content-security-policy');
    assert.ok(csp, path);
    assert.doesNotMatch(csp, /,|unsafe-eval|\*/, path);
    const directives = csp.split(';').map(value => value.trim());
    for (const rule of ["default-src 'none'", "frame-ancestors 'none'", "base-uri 'none'",
      "script-src-attr 'none'", "connect-src 'self'", "font-src 'self'"]) {
      assert.ok(directives.includes(rule), path + ' missing ' + rule);
    }
  }
});

test('payment return shows pending confirmation and prevents accidental retries', async () => {
  const html = await get('/payment/success');
  assert.match(html, /<h1[^>]*>Payment processing<\/h1>/);
  assert.match(html, /awaiting confirmation from RollyPay/);
  assert.match(html, /Do not pay again immediately/);
  assert.match(html, /<a[^>]*href="https:\/\/chat\.mindlarp\.com"[^>]*>Return to MindLarp Chat<\/a>/);
  assert.doesNotMatch(html, /Thank you for your payment|lucide-circle-check/i);
  assert.match(html, /lucide-hourglass/);
});

test('subscription windows agree across pricing and both offers', async () => {
  for (const path of ['/pricing', '/legal/en/offer', '/legal/ru/offer']) {
    const html = await get(path);
    assert.match(html, /10%/);
    assert.match(html, /00:00 UTC/);
    assert.match(html, /5 hours|5 часов/);
  }
});

test('pricing lists all four token budgets', async () => {
  const html = await get('/pricing');
  for (const [weekly, rolling] of [['200K','20K'], ['3M','300K'], ['12M','1.2M'], ['25M','2.5M']]) {
    assert.ok(html.includes(weekly + ' tokens / week'));
    assert.ok(html.includes(rolling + ' tokens per rolling 5 hours'));
  }
});

test('both model windows are 1M across the homepage, catalog and pricing', async () => {
  for (const path of ['/models', '/pricing']) {
    const html = await get(path);
    assert.ok((html.match(/1,000,000/g) ?? []).length >= 2, path);
    assert.doesNotMatch(html, /(?:256|512),000/);
  }
  const home = await get('/');
  assert.match(home, /1M(?:<!-- -->)? context/);
  assert.doesNotMatch(home, /(?:256|512)K(?:<!-- -->)? context/);
});
