// Confere o site antes de publicar: JSON-LD válido, title e description únicos, alt em todas as imagens,
// links internos apontando para arquivos que existem, e nenhum BOM no começo dos arquivos.
// Uso: node ferramentas/conferir.mjs
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'fs';
import { dirname, join, relative } from 'path';
import { fileURLToPath } from 'url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const htmls = [];
const andar = d => { for (const f of readdirSync(d)) { const p = join(d, f); if (['roda', 'ferramentas', 'node_modules', '.git', '.playwright-cli', '_prototipos'].includes(f)) continue; statSync(p).isDirectory() ? andar(p) : f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f) && htmls.push(p); } }; // o arquivo de verificação do Search Console fica de fora
andar(RAIZ);
let erros = 0; const titulos = new Map(), descs = new Map();
const erro = (f, m) => { erros++; console.log('✖', relative(RAIZ, f), '—', m); };
for (const f of htmls) {
  let h = readFileSync(f, 'utf8');
  if (h.charCodeAt(0) === 0xFEFF) { h = h.slice(1); writeFileSync(f, h); console.log('BOM removido:', relative(RAIZ, f)); }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch (e) { erro(f, 'JSON-LD inválido: ' + e.message); } }
  const t = h.match(/<title>([^<]*)<\/title>/)?.[1]; const d = h.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t) erro(f, 'sem <title>'); else if (titulos.has(t)) erro(f, 'title repetido com ' + titulos.get(t)); else titulos.set(t, relative(RAIZ, f));
  if (!d) erro(f, 'sem description'); else if (descs.has(d)) erro(f, 'description repetida'); else descs.set(d, 1);
  if (!/<link rel="canonical"/.test(h)) erro(f, 'sem canonical');
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]+"/.test(m[0])) erro(f, 'imagem sem alt: ' + m[0].slice(0, 80));
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) erro(f, 'precisa de exatamente 1 <h1>');
  for (const m of h.matchAll(/\b(?:href|src)="([^"#:]+)"/g)) {
    let u = m[1]; if (u.includes('${')) continue; if (u.startsWith('/ft-eletrica-previa/')) u = u.slice('/ft-eletrica-previa/'.length); else if (u.startsWith('/')) u = u.slice(1); else u = relative(RAIZ, join(dirname(f), u));
    const alvo = join(RAIZ, u); const ok = existsSync(alvo) && (!statSync(alvo).isDirectory() || existsSync(join(alvo, 'index.html')));
    if (!ok && !u.startsWith('http')) erro(f, 'link quebrado: ' + m[1]);
  }
}
console.log(`${htmls.length} páginas conferidas, ${erros} problema(s).`);
process.exit(erros ? 1 : 0);
