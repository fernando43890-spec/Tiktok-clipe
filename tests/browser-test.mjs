import { chromium } from 'playwright';
import fs from 'node:fs/promises';

const browser = await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const pageErrors=[], consoleErrors=[], requestFailures=[];
page.on('pageerror', e=>pageErrors.push(e.message));
page.on('console', m=>{if(m.type()==='error')consoleErrors.push(m.text())});
page.on('requestfailed', r=>requestFailures.push({url:r.url(),error:r.failure()?.errorText}));
await page.goto('http://127.0.0.1:4173',{waitUntil:'domcontentloaded'});
const original='https://vinish-models.pages.dev/knights/plate-armour-knight.glb';
const proxyUrls=[
 'https://corsproxy.io/?url='+encodeURIComponent(original),
 'https://api.allorigins.win/raw?url='+encodeURIComponent(original),
 'https://cors.isomorphic-git.org/'+original
];
const proxyChecks=await Promise.all(proxyUrls.map(async url=>{try{const r=await page.request.get(url,{timeout:25000});return {url,status:r.status(),contentType:r.headers()['content-type']||null,length:r.headers()['content-length']||null};}catch(e){return {url,error:e.message}}}));
await page.waitForFunction(()=>window.__RPG_ASSETS&&(window.__RPG_ASSETS.errors.length>0||(window.__RPG_ASSETS.knight&&window.__RPG_ASSETS.castle&&window.__RPG_ASSETS.forest)),{timeout:90000});
await page.waitForTimeout(1500);
const state=await page.evaluate(()=>({assets:window.__RPG_ASSETS,animations:window.__RPG_ANIMS||[],canvas:!!document.querySelector('#game canvas'),canvasSize:document.querySelector('#game canvas')?{width:document.querySelector('#game canvas').width,height:document.querySelector('#game canvas').height}:null,title:document.title}));
await fs.mkdir('artifacts',{recursive:true});
await page.screenshot({path:'artifacts/rpg-preview.png',fullPage:false});
await browser.close();
console.log(JSON.stringify({state,pageErrors,consoleErrors,requestFailures,proxyChecks},null,2));
if(pageErrors.length)throw new Error('JavaScript runtime errors: '+pageErrors.join(' | '));
if(!state.canvas||state.canvasSize.width<300||state.canvasSize.height<300)throw new Error('WebGL canvas missing or too small');
if(!state.assets.knight||!state.assets.castle||!state.assets.forest)throw new Error('3D assets failed to load: '+JSON.stringify(state.assets.errors));
if(!state.animations.length)throw new Error('Knight GLB loaded without animation clips');
