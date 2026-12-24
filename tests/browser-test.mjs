import { chromium } from 'playwright';
import fs from 'node:fs/promises';

const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const pageErrors = [];
const consoleErrors = [];
const requestFailures = [];
page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
page.on('requestfailed', req => requestFailures.push({ url: req.url(), error: req.failure()?.errorText }));
page.on('pageerror', error => pageErrors.push(error.message));
await page.goto('http://127.0.0.1:4173', { waitUntil: 'domcontentloaded' });
const knightResponse = await page.request.get('https://vinish-models.pages.dev/knights/plate-armour-knight.glb').catch(e => ({ status: () => 0, headers: () => ({}), error: e.message }));
const knightHttp = { status: knightResponse.status(), contentType: knightResponse.headers()['content-type'] || null, error: knightResponse.error || null };\nconst proxyUrls = [\n 'https://corsproxy.io/?url='+encodeURIComponent('https://vinish-models.pages.dev/knights/plate-armour-knight.glb'),\n 'https://api.allorigins.win/raw?url='+encodeURIComponent('https://vinish-models.pages.dev/knights/plate-armour-knight.glb'),\n 'https://cors.isomorphic-git.org/https://vinish-models.pages.dev/knights/plate-armour-knight.glb'\n];\nconst proxyChecks = await Promise.all(proxyUrls.map(async url=>{try{const r=await page.request.get(url,{timeout:20000});return {url,status:r.status(),contentType:r.headers()['content-type']||null,length:r.headers()['content-length']||null};}catch(e){return {url,error:e.message}}}));
await page.waitForFunction(() => {
  const a = window.__RPG_ASSETS;
  return a && (a.errors.length > 0 || (a.knight && a.castle && a.forest));
}, { timeout: 90000 });
await page.waitForTimeout(2500);
const state = await page.evaluate(() => ({
  assets: window.__RPG_ASSETS,
  animations: window.__RPG_ANIMS || [],
  canvas: !!document.querySelector('#game canvas'),
  canvasSize: document.querySelector('#game canvas') ? {
    width: document.querySelector('#game canvas').width,
    height: document.querySelector('#game canvas').height
  } : null,
  title: document.title
}));
await fs.mkdir('artifacts', { recursive: true });
await page.screenshot({ path: 'artifacts/rpg-preview.png', fullPage: false });
await browser.close();
console.log(JSON.stringify({ state, pageErrors, consoleErrors, requestFailures, knightHttp, proxyChecks }, null, 2));
if (pageErrors.length) throw new Error('JavaScript runtime errors: ' + pageErrors.join(' | '));
if (!state.canvas || state.canvasSize.width < 300 || state.canvasSize.height < 300) throw new Error('WebGL canvas missing or too small');
if (!state.assets.knight || !state.assets.castle || !state.assets.forest) throw new Error('3D assets failed to load: ' + JSON.stringify(state.assets.errors));
if (!state.animations.length) throw new Error('Knight GLB loaded without animation clips');
