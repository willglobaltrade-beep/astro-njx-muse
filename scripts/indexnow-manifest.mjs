import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';

const origin = 'https://fenvi.fun';
const sha256 = data => createHash('sha256').update(data).digest('hex');

export async function writeIndexNowManifest(dir, sitemap) {
  const commit = process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || null;
  const pages = {};
  const assets = new Map();
  async function assetHash(relative) {
    if (!assets.has(relative)) {
      assets.set(relative, fs.readFile(path.join(dir, relative)).then(sha256).catch(e => {
        if (e.code === 'ENOENT') return '';
        throw e;
      }));
    }
    return assets.get(relative);
  }
  for (const [, value] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(value);
    if (url.origin !== origin || url.search || url.hash || !url.pathname.endsWith('/') || url.pathname.includes('%')) {
      throw new Error('Unexpected sitemap URL: ' + value);
    }
    const html = await fs.readFile(path.join(dir, url.pathname.slice(1), 'index.html'), 'utf8');
    const references = new Set();
    for (const [, ref] of html.matchAll(/\b(?:src|href|content)=["']([^"']+)["']/gi)) {
      if (!ref.startsWith('/') || ref.startsWith('//')) continue;
      const asset = new URL(ref, origin);
      if (asset.origin !== origin || !/\.(?:css|js|mjs|webp|avif|png|jpe?g|svg|gif|woff2?)$/i.test(asset.pathname)) continue;
      references.add(asset.pathname.slice(1));
    }
    const list = [...references].sort();
    const digests = await Promise.all(list.map(assetHash));
    pages[url.href] = sha256(JSON.stringify([html, list.map((name, i) => [name, digests[i]])]));
  }
  if (!pages[origin + '/'] || !Object.keys(pages).length) throw new Error('Missing sitemap homepage');
  const sorted = Object.fromEntries(Object.entries(pages).sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(path.join(dir, 'fenvi-indexnow-manifest.json'), JSON.stringify({version:1, commit, pages:sorted}));
  console.log('FENVI IndexNow manifest: ' + Object.keys(sorted).length + ' pages.');
}
