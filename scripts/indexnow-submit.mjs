import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const origin = 'https://fenvi.fun';
const key = '87798c7c52c712242a7c49f21cad43b7';
const manifestURL = origin + '/fenvi-indexnow-manifest.json';
const endpoint = 'https://api.indexnow.org/indexnow';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function validate(manifest) {
  if (manifest?.version !== 1 || !/^[a-f0-9]{40}$/.test(manifest.commit || '') || !manifest.pages || !Object.hasOwn(manifest.pages, origin + '/')) throw new Error('Invalid manifest or deployment commit');
  const entries = Object.entries(manifest.pages);
  if (!entries.length || entries.length > 50000) throw new Error('Unexpected manifest size');
  for (const [u, hash] of entries) {
    const url = new URL(u);
    if (url.origin !== origin || url.search || url.hash || !url.pathname.endsWith('/') || !/^[a-f0-9]{64}$/.test(hash)) throw new Error('Invalid page: ' + u);
  }
  return manifest;
}

export function changedUrls(current, previous) {
  const old = previous?.pages || {};
  return [...new Set([
    ...Object.keys(current.pages).filter(u => current.pages[u] !== old[u]),
    ...Object.keys(old).filter(u => !Object.hasOwn(current.pages, u))
  ])].sort();
}

async function getLive(expected) {
  let last = '';
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const res = await fetch(manifestURL + '?check=' + Date.now(), {cache:'no-store', redirect:'error', signal:AbortSignal.timeout(15000)});
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const live = validate(await res.json());
      if (live.commit === expected) return live;
      last = 'live version ' + live.commit + ' differs from expected ' + expected;
    } catch (e) { last = e.message; }
    console.log('Waiting for verified production deployment: ' + last);
    if (attempt < 29) await sleep(10000);
  }
  throw new Error('Production not confirmed; no URLs submitted: ' + last);
}

async function main() {
  const expected = process.env.GITHUB_SHA;
  if (!/^[a-f0-9]{40}$/.test(expected || '')) throw new Error('Missing GITHUB_SHA');
  const current = await getLive(expected);
  const previousPath = process.argv[2];
  let previous = null;
  if (previousPath) {
    try { previous = validate(JSON.parse(await fs.readFile(previousPath,'utf8'))); }
    catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
  const urls = changedUrls(current, previous);
  if (urls.length) {
    const proof = await fetch(origin + '/' + key + '.txt', {cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
    if (!proof.ok || (await proof.text()).trim() !== key) throw new Error('Live IndexNow verification file is unavailable or invalid');
    for (let offset = 0; offset < urls.length; offset += 10000) {
      const batch = urls.slice(offset, offset + 10000);
      const check = await fetch(manifestURL + '?check=' + Date.now(), {cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
      if (!check.ok || validate(await check.json()).commit !== expected) throw new Error('Production changed during notification; retry the latest deployment');
      const res = await fetch(endpoint, {
        method:'POST', headers:{'Content-Type':'application/json; charset=utf-8'},
        body:JSON.stringify({host:'fenvi.fun',key,keyLocation:origin+'/'+key+'.txt',urlList:batch}),
        signal:AbortSignal.timeout(30000), redirect:'error'
      });
      if (![200,202].includes(res.status)) throw new Error('IndexNow HTTP ' + res.status + ': ' + (await res.text()).slice(0,500));
      console.log('IndexNow accepted ' + batch.length + ' URLs: HTTP ' + res.status + (res.status === 202 ? ' (key verification pending)' : ''));
    }
  } else console.log('No changed URLs; no IndexNow request sent.');
  await fs.writeFile('indexnow-state.json', JSON.stringify(current));
  console.log('Saved baseline for ' + Object.keys(current.pages).length + ' production URLs.');
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await main();
