// Gera media/og.jpg (1200x630) a partir de ferramentas/og.html, com o Chrome do sistema.
// Precisa do playwright-core (usa o que já existe em projeto skills/spotlit/site/node_modules ou um global).
import { pathToFileURL, fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { statSync } from 'fs';
const AQUI = dirname(fileURLToPath(import.meta.url));
const PW = process.env.PLAYWRIGHT_CORE || 'C:/Users/Lucas/Desktop/projeto skills/spotlit/site/node_modules/playwright-core/index.mjs';
const { chromium } = await import(pathToFileURL(PW).href);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.goto(pathToFileURL(join(AQUI, 'og.html')).href, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
const saida = join(AQUI, '..', 'media', 'og.jpg');
await pg.screenshot({ path: saida, type: 'jpeg', quality: 88 });
await b.close();
console.log('media/og.jpg', Math.round(statSync(saida).size / 1024) + ' KB');
