// Rendert die Signatur-Banner (Anzeige 600 × 150 px) in doppelter Auflösung als JPG
// nach renders/signatur/edge-signatur-banner-blau.jpg und -hell.jpg.
// Aufruf (im Repo-Root): NODE_PATH=/opt/node22/lib/node_modules node projects/newsletter-ql74-edge/source/build-signatur.mjs
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'renders', 'signatur');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 700, height: 500 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(path.join(here, 'signatur-banner.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
for (const id of ['blau', 'hell']) {
  await page.locator('#' + id).screenshot({ path: path.join(out, `edge-signatur-banner-${id}.jpg`), type: 'jpeg', quality: 88 });
}
await browser.close();
console.log(out);
