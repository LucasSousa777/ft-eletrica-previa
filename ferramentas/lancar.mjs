// LANÇAMENTO: libera o site para o Google no domínio final.
// Uso: node ferramentas/lancar.mjs ftexemplo.com.br
// 1) gera as páginas de serviço com base "/" e o domínio;  2) no index.html troca https://DOMINIO,
//    tira o noindex e a etiqueta "Prévia para aprovação";  3) robots.txt passa a liberar o Google.
// Depois: subir o site, enviar sitemap.xml no Search Console e testar cada URL na Inspeção de URL.
import { readFileSync, writeFileSync } from 'fs';
import { execFileSync } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const dom = (process.argv[2] || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(dom)) { console.error('Uso: node ferramentas/lancar.mjs ftexemplo.com.br'); process.exit(1); }
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = `https://${dom}`;

execFileSync(process.execPath, [join(RAIZ, 'ferramentas', 'gerar.mjs'), '--base', '/', '--dominio', url, '--publicar'], { stdio: 'inherit' });

const p = join(RAIZ, 'index.html');
let h = readFileSync(p, 'utf8');
h = h.replaceAll('https://DOMINIO', url)
  .replace('<meta name="robots" content="noindex, nofollow">', '<meta name="robots" content="index, follow">')
  .replace('<div class="tag">Prévia para aprovação</div>\n', '');
writeFileSync(p, h);
const sobra = h.includes('DOMINIO') || h.includes('noindex');
console.log(sobra ? 'ATENÇÃO: sobrou DOMINIO ou noindex no index.html' : `Pronto para ${url}. Falta: subir, sitemap no Search Console, Inspeção de URL.`);
