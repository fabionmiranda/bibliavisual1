// Materiais para baixar de cada perícope (Etapa 6 · Pregando o NT):
//  - legenda impactante (.txt) com o esboço no final e o link direto da perícope;
//  - folheto evangelístico (.png, 1080×1350) objetivo e resumido.
import type { Pericope } from '../data/evangelismoJoao';

export const SITE = 'https://bibliavisual.fabionmiranda.com';

/** "3.1-21" → "3-1-21"; "7.53–8.11" → "7-53-8-11" */
export const slugPericope = (livro: string, ref: string) =>
  `${livro}-${ref.replace(/[.–—]/g, '-').replace(/-+/g, '-')}`;

export const urlPericope = (livro: string, ref: string) =>
  `${SITE}/evangelismo?pericope=${slugPericope(livro, ref)}`;

const NUM = ['1️⃣', '2️⃣', '3️⃣'];

/** Legenda: pergunta provocadora → conteúdo → prática → esboço → link (última linha). */
export function gerarLegenda(p: Pericope, livroNome: string, livroSlug: string): string {
  const ref = `${livroNome} ${p.ref}`;
  const url = urlPericope(livroSlug, p.ref);
  const tag = livroNome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '');
  return `❓ ${p.pergunta} (${ref})

📖 ${p.titulo.toUpperCase()} · ${ref}
${p.ideia}

🔥 O problema: ${p.condicao}
✝️ A resposta de Deus: ${p.cristo}
🙏 O convite: ${p.apelo}

✨ Somos salvos somente pela graça, mediante a fé, e não por obras (Ef 2.8-9).
📖 Sem a Palavra é impossível conhecer a Deus: a fé vem pelo ouvir a palavra de Cristo (Rm 10.17). Abra a Bíblia e leia ${ref}.

✅ Na prática:
${p.pratica}

📝 ESBOÇO · ${ref}
${p.esboco.map((e, i) => `${NUM[i]} ${e}`).join('\n')}

Mande para alguém que precisa ouvir isso hoje. 🙌

#evangelho #${tag} #evangelismo #pregacao #jesus #biblia #bibliavisual

📚 Se você deseja aprender mais, acesse o estudo completo desta perícope (introdução, esboço e apelo):
👉 ${url}`;
}

export function baixarArquivo(conteudo: Blob, nome: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(conteudo);
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function baixarLegenda(p: Pericope, livroNome: string, livroSlug: string) {
  const txt = gerarLegenda(p, livroNome, livroSlug);
  baixarArquivo(new Blob([txt], { type: 'text/plain;charset=utf-8' }), `legenda-${slugPericope(livroSlug, p.ref)}.txt`);
}

// ─── Folheto (canvas) ───────────────────────────────────────────
const FONTE = "'Space Grotesk', system-ui, sans-serif";
const W = 1080, H = 1350, M = 80;
const RODAPE = 290; // altura reservada ao rodapé

function quebrar(ctx: CanvasRenderingContext2D, texto: string, larg: number): string[] {
  const linhas: string[] = [];
  let atual = '';
  for (const palavra of texto.split(/\s+/)) {
    const teste = atual ? `${atual} ${palavra}` : palavra;
    if (ctx.measureText(teste).width > larg && atual) { linhas.push(atual); atual = palavra; }
    else atual = teste;
  }
  if (atual) linhas.push(atual);
  return linhas;
}

/** Escreve um bloco de texto, reduzindo a fonte até caber em maxLinhas. Devolve o y final. */
function bloco(ctx: CanvasRenderingContext2D, texto: string, x: number, y: number, larg: number,
  peso: number, tam: number, cor: string, maxLinhas: number, entre = 1.22): number {
  let t = tam, linhas: string[];
  do {
    ctx.font = `${peso} ${t}px ${FONTE}`;
    linhas = quebrar(ctx, texto, larg);
    t -= 2;
  } while (linhas.length > maxLinhas && t > 20);
  ctx.fillStyle = cor;
  ctx.textBaseline = 'top';
  const lh = (t + 2) * entre;
  linhas.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
  return y + linhas.length * lh;
}

function retArred(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const tirarRefFinal = (t: string) => t.replace(/\s*\([^)]*\)\.?$/, '.').replace(/\.\.$/, '.');

export async function gerarFolheto(p: Pericope, livroNome: string, livroSlug: string): Promise<Blob> {
  try { await Promise.all([document.fonts.load(`900 60px ${FONTE}`), document.fonts.load(`500 30px ${FONTE}`)]); } catch { /* usa a fonte do sistema */ }
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;

  // Fundo
  ctx.fillStyle = '#0A1628';
  ctx.fillRect(0, 0, W, H);
  const g1 = ctx.createRadialGradient(0, 0, 0, 0, 0, 800);
  g1.addColorStop(0, 'rgba(0,229,255,0.22)'); g1.addColorStop(1, 'rgba(0,229,255,0)');
  ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
  const g2 = ctx.createRadialGradient(W, H, 0, W, H, 900);
  g2.addColorStop(0, 'rgba(212,175,55,0.22)'); g2.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(212,175,55,0.55)'; ctx.lineWidth = 3;
  retArred(ctx, 28, 28, W - 56, H - 56, 36); ctx.stroke();

  // Etiqueta
  const ref = `${livroNome} ${p.ref}`;
  ctx.font = `900 26px ${FONTE}`;
  const etiqueta = `UMA PALAVRA PARA VOCÊ · ${ref.toUpperCase()}`;
  const ew = ctx.measureText(etiqueta).width + 44;
  ctx.fillStyle = '#00E5FF'; retArred(ctx, M, 90, ew, 54, 27); ctx.fill();
  ctx.fillStyle = '#0A1628'; ctx.textBaseline = 'middle'; ctx.fillText(etiqueta, M + 22, 118);

  // Layout em duas passagens: mede tudo e reduz a escala até caber acima do rodapé
  const rodapeTopo = H - RODAPE;
  const passos = [
    { emoji: '💔', rot: 'O PROBLEMA', txt: tirarRefFinal(p.condicao), cor: '#FB7185' },
    { emoji: '✝️', rot: 'A SOLUÇÃO', txt: p.cristo, cor: '#00E5FF' },
    { emoji: '🙏', rot: 'SUA RESPOSTA', txt: p.apelo, cor: '#34D399' },
  ];
  const larg = W - 2 * M, largBox = W - 2 * M - 130;
  const linhasDe = (txt: string, peso: number, tam: number, l: number) => { ctx.font = `${peso} ${tam}px ${FONTE}`; return quebrar(ctx, txt, l).length; };
  let e = 1;
  for (; e > 0.6; e -= 0.04) {
    const tq = Math.round(68 * e), ti = Math.round(34 * e), tb = Math.round(29 * Math.max(e, 0.8));
    let alt = 180 + linhasDe(p.pergunta, 900, tq, larg) * tq * 1.15 + 56 + linhasDe(p.ideia, 600, ti, larg) * ti * 1.3 + 36;
    for (const s2 of passos) alt += 60 + linhasDe(s2.txt, 500, tb, largBox) * tb * 1.22 + 22 + 16;
    if (alt <= rodapeTopo - 10) break;
  }
  const tq = Math.round(68 * e), ti = Math.round(34 * e), tb = Math.round(29 * Math.max(e, 0.8));

  // Gancho: a pergunta
  let y = bloco(ctx, p.pergunta, M, 180, larg, 900, tq, '#FFFFFF', 99, 1.15);

  // Ideia central
  ctx.fillStyle = '#D4AF37'; ctx.fillRect(M, y + 24, 90, 6);
  y = bloco(ctx, p.ideia, M, y + 50, larg, 600, ti, '#D4AF37', 99, 1.3);

  // Três passos (altura de cada caixa conforme o texto)
  y += 36;
  for (const s2 of passos) {
    const altBox = 60 + linhasDe(s2.txt, 500, tb, largBox) * tb * 1.22 + 22;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    retArred(ctx, M, y, larg, altBox, 22); ctx.fill();
    ctx.fillStyle = s2.cor; retArred(ctx, M, y, 10, altBox, 5); ctx.fill();
    ctx.font = `38px ${FONTE}`; ctx.textBaseline = 'top'; ctx.fillText(s2.emoji, M + 34, y + 22);
    ctx.font = `900 23px ${FONTE}`; ctx.fillStyle = s2.cor; ctx.fillText(s2.rot, M + 100, y + 24);
    bloco(ctx, s2.txt, M + 100, y + 58, largBox, 500, tb, 'rgba(235,242,252,0.95)', 99, 1.22);
    y += altBox + 16;
  }

  // Rodapé: chamada + link
  ctx.fillStyle = '#D4AF37';
  retArred(ctx, M, rodapeTopo + 10, W - 2 * M, 96, 48); ctx.fill();
  ctx.fillStyle = '#0A1628'; ctx.font = `900 38px ${FONTE}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
  ctx.fillText(`📖 Leia ${ref} hoje`, W / 2, rodapeTopo + 58);
  ctx.fillStyle = '#D4AF37'; ctx.font = `700 27px ${FONTE}`;
  ctx.fillText('✨ Pela graça sois salvos, mediante a fé (Ef 2.8)', W / 2, rodapeTopo + 146);
  ctx.fillStyle = '#00E5FF'; ctx.font = `700 25px ${FONTE}`;
  ctx.fillText('📖 A fé vem pelo ouvir a Palavra de Deus (Rm 10.17)', W / 2, rodapeTopo + 184);
  ctx.fillStyle = 'rgba(235,242,252,0.8)'; ctx.font = `500 23px ${FONTE}`;
  ctx.fillText('bibliavisual.fabionmiranda.com/evangelismo', W / 2, rodapeTopo + 222);
  ctx.fillStyle = 'rgba(235,242,252,0.5)'; ctx.font = `700 19px ${FONTE}`;
  ctx.fillText('BÍBLIA VISUAL EXPOSITIVA', W / 2, rodapeTopo + 252);
  ctx.textAlign = 'left';

  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('Falha ao gerar a imagem'))), 'image/png'));
}

export async function baixarFolheto(p: Pericope, livroNome: string, livroSlug: string) {
  const blob = await gerarFolheto(p, livroNome, livroSlug);
  baixarArquivo(blob, `folheto-${slugPericope(livroSlug, p.ref)}.png`);
}
