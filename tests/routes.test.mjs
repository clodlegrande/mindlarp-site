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
