// Gera as páginas de serviço da FT, a 404, o sitemap.xml e o robots.txt.
// Uso: node ferramentas/gerar.mjs [--base /ft-eletrica-previa/] [--dominio https://ftexemplo.com.br] [--publicar]
// Padrão = prévia no GitHub Pages (base /ft-eletrica-previa/, domínio https://DOMINIO, noindex). O lançamento usa lancar.mjs.
// Textos: TODOS precisam da revisão da FT antes de publicar (item 17 do checklist: "revisar o texto da IA").
import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { IDIOMAS, ALT, HOME, ESPECIALIDADES } from './idiomas.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, pad) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : pad; };
const B = arg('--base', '/ft-eletrica-previa/');            // caminho-base dos links internos
const D = arg('--dominio', 'https://DOMINIO').replace(/\/$/, '');
const PUBLICAR = process.argv.includes('--publicar');
const ROBOTS = PUBLICAR ? 'index, follow' : 'noindex, nofollow';
const NOME = 'FT Serviços Elétricos Industriais';
const TEL = '+5549998257488', TEL_TXT = '(49) 99825-7488';
const EMAIL = 'ftservicoseletricosindustriais@gmail.com';
const WA = t => `https://wa.me/5549998257488?text=${encodeURIComponent(t)}`;
const AREA = ['Santa Catarina', 'Paraná', 'Goiás', 'Pernambuco', 'Paraguai', 'Argentina', 'Arábia Saudita'];
const MARCAS = 'Siemens, WEG, Schneider Electric, Allen-Bradley/Rockwell, ABB, SEW-Eurodrive, Keyence e Banner';
const img = (f, alt) => ({ f: f.includes('/') ? `media/${f}` : `media/ww/${f}`, alt });   // 'campo/x.webp' = fotos de campo de 01/12   // relativo à raiz; vira ${B}+f no HTML e ${D}/+f no JSON-LD

export const SERVICOS = [
  {
    slug: 'instalacoes-eletricas-industriais',
    titulo: 'Instalações elétricas industriais',
    seo: 'Instalações elétricas industriais para frigoríficos',
    h1: 'Instalação elétrica<br>industrial, do QGBT<br>até a máquina.',
    lead: 'Infraestrutura elétrica de plantas industriais e frigoríficos: alimentação, distribuição e ligação de cada equipamento da linha, feita por quem trabalha dentro da indústria.',
    desc: 'Instalações elétricas industriais em frigoríficos e plantas industriais: alimentação, distribuição, quadros e ligação de máquinas. Base em São Miguel do Oeste-SC.',
    itens: [
      ['Infraestrutura da planta', 'Eletrocalhas, leitos, eletrodutos e passagem de cabos de força e de comando.'],
      ['Distribuição de energia', 'Quadros de distribuição e circuitos que levam energia do QGBT até cada setor.'],
      ['Ligação de máquinas', 'Alimentação e ligação de motores, esteiras e equipamentos da linha.'],
      ['Ampliações e linhas novas', 'Elétrica de linhas novas e de ampliações, junto com a montagem mecânica.'],
    ],
    fotos: [img('campo/montagem-de-linha.webp', 'Montagem de linha de esteiras e nórias em frigorífico de aves'), img('campo/linha-de-frango.webp', 'Linha de processamento de frango em aço inox instalada no frigorífico'), img('rede.webp', 'Painel com controlador, rede industrial e cartões de entrada e saída')],
    faq: [
      ['A FT faz a elétrica de uma linha nova inteira?', 'Sim. A FT atua em obras industriais de grande porte em frigoríficos e plantas industriais, com várias frentes de trabalho ao mesmo tempo.'],
      ['Vocês trabalham junto com a montagem mecânica?', 'Sim. A FT presta serviços para a Agil Equipamentos e está acostumada a trabalhar na mesma obra com a equipe de montagem.'],
    ],
  },
  {
    slug: 'montagem-de-paineis-eletricos',
    titulo: 'Painéis elétricos',
    seo: 'Montagem de painéis elétricos industriais',
    h1: 'Painel elétrico<br>montado para<br>a sua linha.',
    lead: 'Montagem e instalação de painéis de força, comando e automação, com inversores, CLP e partidas de motor organizados para a manutenção achar tudo depois.',
    desc: 'Montagem e instalação de painéis elétricos industriais de força, comando e automação, com inversores e CLP. FT, São Miguel do Oeste-SC.',
    itens: [
      ['Painéis de força', 'Partidas de motor, proteção e distribuição para as máquinas da linha.'],
      ['Painéis de automação', 'CLP, cartões de entrada e saída, rede industrial e fontes.'],
      ['Painéis de inversores', 'Inversores de frequência e servoconversores montados e ligados em rede.'],
      ['Instalação em campo', 'Painel posicionado, alimentado e interligado às máquinas na planta.'],
    ],
    fotos: [img('campo/paineis-em-montagem.webp', 'Painéis elétricos em montagem com inversores Siemens, disjuntor geral e canaletas organizadas'), img('campo/painel-energizado.webp', 'Painel com servoconversores SEW e disjuntor Siemens já energizado'), img('painel-siemens.webp', 'Painel montado com inversores Siemens SINAMICS')],
    faq: [
      ['Com quais marcas vocês montam painéis?', `A FT tem experiência com ${MARCAS}.`],
      ['A FT instala o painel na planta depois de montado?', 'Sim. A montagem e a instalação em campo são feitas pela mesma equipe.'],
    ],
  },
  {
    slug: 'automacao-industrial',
    titulo: 'Automação de processos',
    seo: 'Automação industrial com CLP e inversores de frequência',
    h1: 'Automação com<br>CLP, inversores<br>e sensores.',
    lead: 'Automação de processos industriais: CLP, inversores de frequência, servoacionamentos e sensores trabalhando juntos para a linha rodar sozinha e parar menos.',
    desc: 'Automação industrial para frigoríficos: CLP, inversores de frequência, servoacionamentos, sensores e rede industrial. FT, São Miguel do Oeste-SC.',
    itens: [
      ['CLP e rede industrial', 'Controladores, cartões de entrada e saída e comunicação entre os equipamentos.'],
      ['Inversores de frequência', 'Instalação, parametrização e ligação de inversores de motores e esteiras.'],
      ['Servoacionamentos', 'Servoconversores e acionamentos para movimentos precisos na linha.'],
      ['Sensores industriais', 'Sensores de presença, posição e segurança instalados e integrados ao comando.'],
    ],
    fotos: [img('campo/servoconversores-sew-montagem.webp', 'Montagem de servoconversores SEW-Eurodrive com partidas de motor Siemens'), img('inversores.webp', 'Três fileiras de inversores Siemens em rede'), img('clp.webp', 'Painel de automação com CLP e bornes organizados')],
    faq: [
      ['Vocês trabalham com quais marcas de automação?', `A FT tem experiência com ${MARCAS}.`],
      ['A FT automatiza uma máquina que já existe?', 'Sim. A FT faz adequações e melhorias em máquinas e sistemas que já estão na planta.'],
    ],
  },
  {
    slug: 'maquinas-e-robotica',
    titulo: 'Máquinas e robótica',
    seo: 'Instalação e manutenção de máquinas e sistemas robotizados',
    h1: 'Máquinas e robôs<br>rodando na<br>linha certa.',
    lead: 'Instalação, manutenção, adequações e melhorias de máquinas e sistemas robotizados: esteiras, transportadores, arqueadoras e linhas de caixas.',
    desc: 'Instalação, manutenção, adequações e melhorias de máquinas industriais e sistemas robotizados em frigoríficos: esteiras, transportadores e arqueadoras.',
    itens: [
      ['Instalação de máquinas', 'Elétrica e comando de máquinas novas na linha.'],
      ['Sistemas robotizados', 'Instalação e manutenção da parte elétrica de sistemas robotizados.'],
      ['Esteiras e transportadores', 'Linhas de caixas, transportadores inclinados, arqueadoras e paletização.'],
      ['Adequações e melhorias', 'Mudanças de layout, ampliações e melhorias em máquinas que já existem.'],
    ],
    video: { f: 'media/campo/linha-esteiras.mp4', poster: 'media/campo/linha-esteiras.jpg', alt: 'Linha de esteiras e transportadores montada em frigorífico de aves' },
    fotos: [img('campo/tecnico-robo-paletizador.webp', 'Técnico da FT na manutenção da garra de um robô paletizador'), img('campo/linha-de-frango.webp', 'Linha de processamento de frango em aço inox instalada no frigorífico')],
    faq: [
      ['A FT faz manutenção em máquinas de outros fabricantes?', 'Sim. A FT faz manutenção, adequações e melhorias em máquinas e sistemas robotizados já instalados na planta.'],
      ['Vocês trabalham com linhas de caixas e paletização?', 'Sim. Esteiras, transportadores, arqueadoras e paletização estão entre as obras da FT em frigoríficos.'],
    ],
  },
  {
    slug: 'manutencao-eletrica-industrial',
    titulo: 'Manutenção elétrica',
    seo: 'Manutenção elétrica industrial preventiva e corretiva',
    h1: 'Manutenção para<br>a linha não<br>parar.',
    lead: 'Manutenção elétrica preventiva e corretiva em frigoríficos e plantas industriais: painéis, inversores, motores, comando e automação.',
    desc: 'Manutenção elétrica industrial preventiva e corretiva em frigoríficos e indústrias: painéis, inversores, CLP e máquinas. FT, São Miguel do Oeste-SC.',
    itens: [
      ['Preventiva', 'Inspeção de painéis, reaperto, verificação de inversores, motores e proteções.'],
      ['Corretiva', 'Diagnóstico e correção de falhas em painéis, comando, inversores e automação.'],
      ['Linha parada', 'Atendimento para identificar o que parou e voltar a linha a funcionar.'],
      ['Melhorias', 'Mudanças que evitam a mesma falha de voltar.'],
    ],
    fotos: [img('campo/painel-energizado.webp', 'Painel com servoconversores SEW e disjuntor Siemens já energizado'), img('inversores.webp', 'Três fileiras de inversores Siemens em rede'), img('painel-siemens.webp', 'Painel montado com inversores Siemens SINAMICS')],
    faq: [
      ['A linha parou. Como falo com a FT?', 'Chame no WhatsApp (49) 99825-7488 e diga a empresa, a cidade e o que parou. Se puder, mande uma foto do painel ou do alarme.'],
      ['A FT faz contrato de manutenção preventiva?', 'Fale com a FT pelo WhatsApp para combinar a manutenção preventiva da sua planta.'],
    ],
  },
  {
    slug: 'camaras-frias-e-tuneis-de-congelamento',
    titulo: 'Câmaras frias e túneis',
    seo: 'Elétrica e automação de câmaras frias e túneis de congelamento',
    h1: 'O frio que<br>não pode<br>falhar.',
    lead: 'Comando, sensores e alarmes de câmaras frias e túneis de congelamento, para segurar a temperatura onde o produto precisa e avisar antes do problema.',
    desc: 'Elétrica, comando, sensores e alarmes para câmaras frias e túneis de congelamento em frigoríficos. FT, São Miguel do Oeste-SC.',
    itens: [
      ['Comando', 'Painéis de comando das câmaras frias e dos túneis de congelamento.'],
      ['Sensores de temperatura', 'Instalação e ligação dos sensores que medem o frio de cada câmara.'],
      ['Alarmes', 'Alarmes de temperatura para a equipe saber na hora quando algo sai do lugar.'],
      ['Manutenção', 'Preventiva e corretiva da parte elétrica e do comando do frio.'],
    ],
    fotos: [img('campo/sala-climatizada-esteiras.webp', 'Sala climatizada de frigorífico com evaporadores e esteiras de inox')],
    temp: true,
    faq: [
      ['A câmara fria está perdendo temperatura. O que faço?', 'Chame a FT no WhatsApp (49) 99825-7488 com a empresa, a cidade, a câmara e a temperatura atual. Se houver alarme no painel, mande uma foto.'],
      ['A FT trabalha com túneis de congelamento?', 'Sim. Comando, sensores e alarmes de túneis de congelamento e câmaras frias em frigoríficos.'],
    ],
  },
  {
    // segmentos confirmados pelo cliente em 01/12: bovinos, suínos e aves (abate → paletização) e laticínios (embalagem → paletização)
    slug: 'frigorificos-e-laticinios',
    titulo: 'Frigoríficos e laticínios',
    seo: 'Elétrica e automação para frigoríficos de bovinos, suínos, aves e laticínios',
    h1: 'Do abate<br>ao palete.',
    lead: 'Elétrica e automação de linhas em frigoríficos de bovinos, suínos e aves, do abate à paletização, e em laticínios, da embalagem à paletização.',
    desc: 'Elétrica e automação de linhas de abate, desossa, embalagem primária e secundária e paletização em frigoríficos de bovinos, suínos e aves e em laticínios.',
    itens: [
      ['Frigoríficos de bovinos', 'Abate, desossa, embalagem primária, embalagem secundária e paletização.'],
      ['Frigoríficos de suínos', 'Abate, desossa, embalagem primária, embalagem secundária e paletização.'],
      ['Frigoríficos de aves', 'Abate, desossa, embalagem primária, embalagem secundária e paletização.'],
      ['Laticínios', 'Embalagem primária, embalagem secundária e paletização.'],
    ],
    fotos: [img('campo/linha-de-frango.webp', 'Linha de processamento de frango em aço inox instalada no frigorífico'), img('campo/montagem-de-linha.webp', 'Montagem de linha de esteiras e nórias em frigorífico de aves'), img('campo/tecnico-robo-paletizador.webp', 'Técnico da FT na manutenção da garra de um robô paletizador')],
    faq: [
      ['A FT atende frigorífico de bovinos, suínos e aves?', 'Sim. A FT faz a elétrica e a automação das linhas de abate, desossa, embalagem primária, embalagem secundária e paletização nos três.'],
      ['A FT atende laticínios?', 'Sim. Em laticínios, a FT atua nas linhas de embalagem primária, embalagem secundária e paletização.'],
      ['A FT faz a linha inteira ou só uma parte?', 'Pode ser uma etapa só, como a paletização, ou a linha do abate ao palete. Conte o que precisa pelo WhatsApp e a FT agenda uma visita técnica.'],
    ],
  },
];

const FAQ_GERAL = [
  ['A FT atende fora de Santa Catarina?', `Sim. A base é em São Miguel do Oeste-SC, e as equipes vão até onde a planta estiver: ${AREA.slice(0, 4).join(', ')}, além de Paraguai, Argentina e Arábia Saudita.`],
  ['Como peço um orçamento?', 'Pelo WhatsApp (49) 99825-7488. A FT entende o serviço e, normalmente, agenda uma visita técnica para fazer o orçamento.'],
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const semTags = s => s.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '');

const LOGO = `<svg class="mk" viewBox="40 40 1560 1260" aria-hidden="true"><path class="lF" d="M53 354Q360 248 692 235L611 440Q440 454 286 486L286 648L523 625L465 814L285 835L284 1066L53 1137Z"/><path class="lT" d="M1010 237Q1230 248 1415 303Q1530 338 1578 370L1579 573L1435 622Q1425 578 1438 563Q1458 548 1506 540Q1470 517 1389 494L1387 1148Q1360 1150 1330 1127L1174 1055L1174 456Q1060 437 944 431Z"/><path class="bolt" d="M840 50L1008 50L832 522Q816 548 822 551L1076 555L1027 636L588 1290L807 683L556 737Z"/></svg>`;
const RAIO = '<svg viewBox="0 0 12 18" aria-hidden="true"><path d="M7 0H12L8 7H11L3 18L5.5 9H2Z"/></svg>';

export const CSS = `:root{--bg:#111b18;--green:#154633;--y:#f4b40f;--red:#ff5a47;--ice:#cfe9ff;--fg:#f3f1ea;--muted:#93a39d;--line:rgba(243,241,234,.08);--mono:ui-monospace,"SFMono-Regular",Consolas,monospace}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font-family:Urbanist,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}
.top{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 22px;background:rgba(17,27,24,.86);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.home{display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:700;letter-spacing:.02em}
.mk{width:38px;height:auto;overflow:visible}.mk .lF,.mk .lT{fill:var(--fg)}.mk .bolt{fill:var(--y)}
.top .wa{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:10px;background:var(--y);color:#13201c;font-weight:700;font-size:.95rem;text-decoration:none}
.top .wa svg,.btn svg{width:11px;height:16px;fill:currentColor}
.wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.crumb{margin:28px 0 0;font:600 11px/1.4 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.crumb a{text-decoration:none}.crumb a:hover{color:var(--y)}
.hero{padding:6svh 0 8svh;border-bottom:1px solid var(--line);background:radial-gradient(90% 80% at 0% 0%,rgba(29,90,66,.45),transparent 70%)}
.kicker{display:block;font:600 12px/1 var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--y)}
h1{margin:16px 0 0;font-size:clamp(2.4rem,9vw,4.6rem);line-height:1;letter-spacing:-.035em;font-weight:800}
.lead{margin:22px 0 0;max-width:44ch;font-size:clamp(1.05rem,4vw,1.25rem);line-height:1.5;color:var(--muted)}
.btn{display:inline-flex;align-items:center;gap:12px;margin-top:30px;padding:17px 24px;border-radius:12px;background:var(--y);color:#13201c;font:700 1.05rem/1 Urbanist,sans-serif;text-decoration:none;box-shadow:0 0 0 6px rgba(244,180,15,.12),0 12px 50px -8px rgba(244,180,15,.55);transition:translate .2s}
.btn:hover{translate:0 -2px}
section.s{padding:9svh 0;border-bottom:1px solid var(--line)}
h2{margin:12px 0 0;font-size:clamp(1.9rem,7vw,3rem);line-height:1.02;letter-spacing:-.03em;font-weight:800}
.panel{margin-top:30px;padding:46px 18px 6px;border-radius:14px;position:relative;background:linear-gradient(160deg,#2a3633,#1b2422 60%,#161e1c);border:1px solid rgba(255,255,255,.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 40px 70px -35px #000}
.plate{position:absolute;top:14px;left:18px;font:700 10px/1 var(--mono);letter-spacing:.14em;color:#1b2422;background:#c9cfc8;padding:5px 8px;border-radius:3px}
.panel ul{list-style:none;margin:0;padding:0}
.panel li{display:grid;grid-template-columns:14px 1fr;gap:16px;align-items:start;padding:16px 0;border-top:1px solid rgba(0,0,0,.35);box-shadow:0 1px 0 rgba(255,255,255,.04) inset}
.panel li i{width:14px;height:14px;margin-top:4px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff6c8,var(--y) 55%,#b07e00);box-shadow:0 0 12px 2px rgba(244,180,15,.5)}
.panel b{display:block;font-size:1.12rem}.panel span{display:block;margin-top:4px;color:var(--muted);line-height:1.45}
.fotos{display:grid;gap:14px;margin-top:30px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.fotos figure{margin:0;border-radius:12px;overflow:hidden;background:#1a2826;border:1px solid var(--line)}
.fotos img,.fotos video{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;background:#0a110f}
.fotos figcaption{padding:10px 12px;font-size:13px;color:var(--muted);line-height:1.4}
.temp{margin-top:30px;max-width:460px;border-radius:14px;padding:22px 20px;background:#0a110f;border:1px solid rgba(207,233,255,.12);font-family:var(--mono)}
.temp .tl{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.12em;color:var(--muted)}
.temp .tv{display:block;margin-top:14px;font:800 clamp(3.4rem,16vw,5.6rem)/1 Urbanist,sans-serif;letter-spacing:-.04em;color:var(--ice);text-shadow:0 0 30px rgba(207,233,255,.35)}
.temp .ts{display:inline-block;margin-top:14px;font-size:11px;letter-spacing:.12em;padding:6px 8px;border-radius:4px;color:#0d1a22;background:var(--ice)}
.passos{list-style:none;margin:30px 0 0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));counter-reset:p}
.passos li{counter-increment:p;padding:18px;border-radius:12px;border:1px solid var(--line);background:rgba(26,40,38,.5);line-height:1.45;color:var(--muted)}
.passos li::before{content:"0" counter(p);display:block;margin-bottom:8px;font:700 12px/1 var(--mono);letter-spacing:.12em;color:var(--y)}
.passos b{color:var(--fg)}
.faq{margin-top:26px}
.faq details{border-top:1px solid var(--line);padding:18px 0}
.faq details:last-child{border-bottom:1px solid var(--line)}
.faq summary{cursor:pointer;font-weight:700;font-size:1.1rem;list-style:none;display:flex;justify-content:space-between;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";color:var(--y);font-weight:800}
.faq details[open] summary::after{content:"–"}
.faq p{margin:12px 0 0;color:var(--muted);line-height:1.55;max-width:62ch}
.outros{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.outros a{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 18px;border-radius:12px;border:1px solid rgba(244,180,15,.25);text-decoration:none;font-weight:700;transition:border-color .2s,color .2s}
.outros a::after{content:"→";color:var(--y)}
.outros a:hover{border-color:var(--y);color:var(--y)}
.contato{display:grid;gap:16px;margin:26px 0 0;padding:0;list-style:none;font-size:15px;line-height:1.5}
.contato span{display:block;font:600 11px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--y);margin-bottom:6px}
.contato a{text-decoration:none;overflow-wrap:anywhere}.contato a:hover{color:var(--y)}
footer{padding:30px 22px 40px;text-align:center;font-size:12px;line-height:1.7;color:var(--muted)}
footer a{text-decoration:none}footer a:hover{color:var(--y)}
@media (min-width:860px){.hero{padding:10svh 0 10svh}.cols{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:64px;align-items:start}.cols .panel,.cols .temp{margin-top:0}}
.lang{display:flex;gap:2px;margin-left:auto;padding:3px;border-radius:99px;border:1px solid var(--line)}
.lang a{padding:7px 9px;border-radius:99px;font:700 11px/1 var(--mono);letter-spacing:.1em;color:var(--muted);text-decoration:none}
.lang a:hover{color:var(--fg)}.lang a[aria-current]{background:var(--y);color:#13201c}
@media (max-width:440px){.home span{display:none}.top{padding:12px 14px;gap:10px}.top .wa{padding:10px 12px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}`;

const FONTES = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">`;
const FAVICON = `<link rel="icon" href="${B}favicon.svg" type="image/svg+xml">`;

// ---- idiomas: PT é a fonte; EN e ES vêm de idiomas.mjs, com os mesmos serviços na mesma ordem
const altDe = (pt, i) => { const t = ALT[pt]; if (!t) throw new Error(`Falta tradução do texto da foto: "${pt}"`); return t[i]; };
const PT = {
  code: 'pt-BR', og: 'pt_BR', pasta: '', sigla: 'PT', nomeMenu: 'Idioma', area: AREA, marcas: MARCAS, telTxt: TEL_TXT, faqGeral: FAQ_GERAL,
  ui: {
    inicio: 'Início', crumb: 'Você está em', kicker: 'Serviço · FT', titulo: ' | FT Elétrica',
    waOi: 'Olá, vim pelo site da FT.',
    waSobre: t => `Olá, vim pelo site da FT. Quero falar sobre ${t.toLowerCase()}.`,
    btn: t => `Falar sobre ${t.toLowerCase()}`,
    oque: 'O que a FT faz', exp: m => `Experiência com ${m}.`,
    como: 'Como funciona', comoH: 'Do primeiro contato<br>à linha rodando.',
    passos: ['<b>Contato pelo WhatsApp.</b> Você conta o que precisa: empresa, cidade da planta e o serviço.', '<b>Visita técnica.</b> A FT vai até a planta para levantar o serviço.', '<b>Orçamento.</b> A equipe técnica envia o orçamento do que foi levantado.', '<b>Execução.</b> Equipes mobilizadas até a sua planta, onde ela estiver.'],
    perg: 'Perguntas frequentes', pergH: 'Antes de chamar<br>a FT.',
    outros: 'Outros serviços', outrosH: 'Do quadro<br>ao CLP.',
    cTel: 'WhatsApp e telefone', cMail: 'E-mail', cBase: 'Base',
    endereco: 'Rua Almirante Tamandaré, 1359, Centro · São Miguel do Oeste – SC · 89900-000',
    temp: ['CÂMARA 03 · CONGELADOS', 'SP −18,0', '−18,2°C', 'NORMAL'],
    ogAlt: 'Logo da FT Elétrica: elétrica, automação e soluções inteligentes',
  },
  servicos: SERVICOS,
};
const LANGS = [PT, ...['en', 'es'].map((k, i) => {
  const I = IDIOMAS[k];
  return { ...I, servicos: SERVICOS.map(s => {
    const t = I.servicos[s.slug]; if (!t) throw new Error(`Falta a tradução (${k}) do serviço ${s.slug}`);
    return { ...s, ...t, fotos: s.fotos.map(f => ({ f: f.f, alt: altDe(f.alt, i) })), video: s.video && { ...s.video, alt: altDe(s.video.alt, i) } };
  }) };
})];
// endereço de cada idioma para o serviço n (ou a página inicial, n = -1)
const caminho = (L, n) => L.pasta + (n < 0 ? '' : L.servicos[n].slug + '/');
const alternativas = n => [...LANGS.map(L => [L.code, `${D}/${caminho(L, n)}`]), ['x-default', `${D}/${caminho(PT, n)}`]];
const navIdioma = (L, n) => `<nav class="lang" aria-label="${L.nomeMenu}">${LANGS.map(o => `<a href="${B}${caminho(o, n)}" lang="${o.code}" hreflang="${o.code}"${o === L ? ' aria-current="page"' : ''}>${o.sigla}</a>`).join('')}</nav>`;

function cabeca({ titulo, desc, url, ld, extraHead = '', L = PT, alt = [] }) {
  return `<!DOCTYPE html>
<html lang="${L.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${ROBOTS}">
<link rel="canonical" href="${url}">
${alt.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join('')}
<meta property="og:type" content="website"><meta property="og:locale" content="${L.og}"><meta property="og:site_name" content="${NOME}">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${D}/media/og.jpg?v=2"><meta property="og:image:secure_url" content="${D}/media/og.jpg?v=2"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(L.ui.ogAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${D}/media/og.jpg?v=2">
<meta name="theme-color" content="#111b18">
${FAVICON}
${FONTES}
<link rel="stylesheet" href="${B}servicos.css">
${extraHead}<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
}

const topo = (L, n) => `<header class="top"><a class="home" href="${B}${L.pasta}">${LOGO}<span>FT Elétrica</span></a>${navIdioma(L, n)}<a class="wa" href="${WA(L.ui.waOi)}" target="_blank" rel="noopener">${RAIO}WhatsApp</a></header>`;
const rodape = L => `<footer>${NOME} e Residencias LTDA · CNPJ 51.007.315/0001-00<br>${L.ui.endereco} · <a href="tel:${TEL}">${L.telTxt}</a><br><a href="${B}${L.pasta}">${L.ui.inicio}</a> · ${L.servicos.map(s => `<a href="${B}${L.pasta}${s.slug}/">${s.titulo}</a>`).join(' · ')}</footer>`;

const ORG_ID = `${D}/#empresa`;

function pagina(s, L, n) {
  const u = L.ui, M = L.marcas;
  const url = `${D}/${caminho(L, n)}`;
  const faq = [...s.faq, ...L.faqGeral];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': `${url}#servico`, name: s.seo, serviceType: s.titulo, description: s.desc, url, inLanguage: L.code,
      provider: { '@id': ORG_ID }, areaServed: L.area.map(a => ({ '@type': 'Place', name: a })),
      ...(s.fotos.length ? { image: s.fotos.map(f => `${D}/${f.f}`) } : {}),
      ...(s.video ? { subjectOf: { '@type': 'VideoObject', name: s.video.alt, description: s.video.alt, contentUrl: `${D}/${s.video.f}`, thumbnailUrl: `${D}/${s.video.poster}`, uploadDate: '2026-12-01' } } : {}) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.inicio, item: `${D}/${L.pasta}` },
      { '@type': 'ListItem', position: 2, name: s.titulo, item: url }] },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] };
  const video = s.video ? `<figure><video src="${B}${s.video.f}" poster="${B}${s.video.poster}" width="540" height="960" autoplay muted loop playsinline preload="metadata" aria-label="${esc(s.video.alt)}"></video><figcaption>${esc(s.video.alt)}</figcaption></figure>` : '';
  const fotos = (s.fotos.length || s.video) ? `<div class="fotos">${video}${s.fotos.map(f => `<figure><img src="${B}${f.f}" alt="${esc(f.alt)}" width="800" height="1000" loading="lazy" decoding="async"><figcaption>${esc(f.alt)}</figcaption></figure>`).join('')}</div>` : '';
  const temp = s.temp ? `<div class="temp" aria-hidden="true"><div class="tl"><span>${u.temp[0]}</span><span>${u.temp[1]}</span></div><b class="tv">${u.temp[2]}</b><span class="ts">${u.temp[3]}</span></div>` : '';
  const html = `${cabeca({ titulo: `${s.seo}${u.titulo}`, desc: s.desc, url, ld, L, alt: alternativas(n) })}
<body>
${topo(L, n)}
<main>
  <div class="hero"><div class="wrap">
    <nav class="crumb" aria-label="${u.crumb}"><a href="${B}${L.pasta}">FT Elétrica</a> / ${s.titulo}</nav>
    <span class="kicker" style="margin-top:26px">${u.kicker}</span>
    <h1>${s.h1}</h1>
    <p class="lead">${s.lead}</p>
    <a class="btn" href="${WA(u.waSobre(s.titulo))}" target="_blank" rel="noopener">${RAIO}${u.btn(s.titulo)}</a>
  </div></div>

  <section class="s"><div class="wrap cols">
    <div><span class="kicker">${u.oque}</span><h2>${semTags(s.titulo)}</h2><p class="lead">${u.exp(M)}</p></div>
    ${s.temp ? temp : ''}<div class="panel"><span class="plate">FT · ${s.slug.split('-')[0].toUpperCase()}</span><ul>${s.itens.map(([t, d]) => `<li><i></i><div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ul></div>
  </div>
  ${fotos ? `<div class="wrap">${fotos}</div>` : ''}</section>

  <section class="s"><div class="wrap">
    <span class="kicker">${u.como}</span><h2>${u.comoH}</h2>
    <ol class="passos">
${u.passos.map(p => `      <li>${p}</li>`).join('\n')}
    </ol>
  </div></section>

  <section class="s"><div class="wrap">
    <span class="kicker">${u.perg}</span><h2>${u.pergH}</h2>
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div></section>

  <section class="s"><div class="wrap">
    <span class="kicker">${u.outros}</span><h2>${u.outrosH}</h2>
    <ul class="outros">${L.servicos.filter(o => o !== s).map(o => `<li><a href="${B}${L.pasta}${o.slug}/">${o.titulo}</a></li>`).join('')}</ul>
    <ul class="contato">
      <li><span>${u.cTel}</span><a href="tel:${TEL}">${L.telTxt}</a></li>
      <li><span>${u.cMail}</span><a href="mailto:${EMAIL}">${EMAIL}</a></li>
      <li><span>${u.cBase}</span>${u.endereco}</li>
    </ul>
  </div></section>
</main>
${rodape(L)}
</body>
</html>
`;
  mkdirSync(join(RAIZ, L.pasta, s.slug), { recursive: true });
  writeFileSync(join(RAIZ, L.pasta, s.slug, 'index.html'), html);
}

// ---- página inicial em EN e ES: o index.html em português com os trechos de HOME trocados
function homeTraduzida(L, i) {
  let h = readFileSync(join(RAIZ, 'index.html'), 'utf8');
  const troca = (de, para, onde) => { if (!h.includes(de)) throw new Error(`index.html (${L.code}): não achei "${de.slice(0, 70)}" [${onde}]`); h = h.replaceAll(de, para); };
  // 1) textos das fotos (frases longas, únicas)
  for (const [pt, tr] of Object.entries(ALT)) if (h.includes(pt)) h = h.replaceAll(pt, tr[i]);
  // 2) trechos da página
  for (const t of HOME) troca(t[0], t[i + 1], 'HOME');
  // 3) endereços dos serviços (relativos, ficam dentro de /en/ ou /es/) e arquivos da raiz
  SERVICOS.forEach((s, n) => { h = h.replaceAll(`href="${s.slug}/"`, `href="${L.servicos[n].slug}/"`); });
  h = h.replace(/(src|poster)="media\//g, '$1="../media/').replace('href="favicon.svg"', 'href="../favicon.svg"');
  // 4) cabeçalho: idioma, robots, endereço canônico, seletor
  h = h.replace('<html lang="pt-BR">', `<html lang="${L.code}">`)
    .replace(/<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${ROBOTS}">`)
    .replace('<link rel="canonical" href="https://fteletrica.com.br/">', `<link rel="canonical" href="${D}/${L.pasta}">`)
    .replace('<meta property="og:locale" content="pt_BR">', `<meta property="og:locale" content="${L.og}">`)
    .replace('<meta property="og:url" content="https://fteletrica.com.br/">', `<meta property="og:url" content="${D}/${L.pasta}">`)
    .replace(/<nav class="lang"[\s\S]*?<\/nav>/, navIdioma(L, -1));
  // 5) perguntas (HTML e JSON-LD) e dados estruturados no idioma
  const faq = [L.faqGeral[0], L.faqHome[0], L.faqHome[1], L.faqGeral[1], L.faqHome[2]];
  h = h.replace(/<div class="faq-h">[\s\S]*?<\/div>/, `<div class="faq-h">\n${faq.map(([q, a]) => `        <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}\n      </div>`);
  h = h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_, js) => {
    const g = JSON.parse(js)['@graph'];
    const org = g.find(x => x['@id']?.endsWith('#empresa')), pes = g.find(x => x['@type'] === 'Person'), site = g.find(x => x['@type'] === 'WebSite'), fq = g.find(x => x['@type'] === 'FAQPage');
    org.description = L.descEmpresa;
    org.areaServed = org.areaServed.map((a, k) => ({ ...a, name: L.area[k] }));
    org.hasOfferCatalog.name = L.catalogo;
    org.hasOfferCatalog.itemListElement.forEach((o, k) => { o.itemOffered.name = L.servicos[k].titulo; o.itemOffered.url = `${D}/${caminho(L, k)}`; });
    pes.jobTitle = L.cargo;
    for (const x of [org, pes]) x.knowsAbout = x.knowsAbout.map(k => ESPECIALIDADES[k]?.[i] ?? k);
    Object.assign(site, { '@id': `${D}/${L.pasta}#site`, url: `${D}/${L.pasta}`, inLanguage: L.code });
    fq.mainEntity = faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
    return `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': g })}\n</script>`;
  });
  mkdirSync(join(RAIZ, L.pasta), { recursive: true });
  writeFileSync(join(RAIZ, L.pasta, 'index.html'), h);
}

function pagina404() {
  const html = `${cabeca({ titulo: 'Página não encontrada | FT Elétrica', desc: 'Esta página não existe. Veja os serviços da FT.', url: `${D}/404.html`, ld: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Página não encontrada' } })}
<body>
${topo(PT, -1)}
<main><div class="hero" style="border:0"><div class="wrap">
  <span class="kicker" style="margin-top:26px">Erro 404</span>
  <h1>Este circuito<br>não existe.</h1>
  <p class="lead">A página que você procurou não está aqui. Escolha um serviço ou fale direto com a FT.</p>
  <ul class="outros">${SERVICOS.map(o => `<li><a href="${B}${o.slug}/">${o.titulo}</a></li>`).join('')}<li><a href="${B}">Página inicial</a></li></ul>
</div></div></main>
${rodape(PT)}
</body>
</html>
`;
  writeFileSync(join(RAIZ, '404.html'), html.replace(`content="${ROBOTS}"`, 'content="noindex"'));
}

writeFileSync(join(RAIZ, 'servicos.css'), CSS);
for (const L of LANGS) L.servicos.forEach((s, n) => pagina(s, L, n));
LANGS.slice(1).forEach((L, i) => homeTraduzida(L, i));
pagina404();
writeFileSync(join(RAIZ, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111b18"/><path d="M36 6h10l-9 22h11l-3 5-19 25 7-23H22z" fill="#f4b40f"/></svg>`);
const hoje = new Date().toISOString().slice(0, 10);
writeFileSync(join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${LANGS.flatMap(L => [-1, ...L.servicos.keys()].map(n => caminho(L, n))).map(p => `  <url><loc>${D}/${p}</loc><lastmod>${hoje}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(RAIZ, 'robots.txt'), PUBLICAR ? `User-agent: *
Allow: /
Sitemap: ${D}/sitemap.xml
` : `# PRÉVIA: ainda não publicado. No lançamento, lancar.mjs libera o Google.
# Robôs de pré-visualização de link (WhatsApp, Facebook, Instagram, LinkedIn, X) liberados para mostrar a imagem.
User-agent: facebookexternalhit
User-agent: Facebot
User-agent: WhatsApp
User-agent: LinkedInBot
User-agent: Twitterbot
Allow: /

User-agent: *
Disallow: /
`);
console.log(`${SERVICOS.length} serviços × ${LANGS.length} idiomas + início em EN/ES + 404 + sitemap + robots + favicon gerados.`);
