// Materiais para baixar de cada perícope (Etapa 6 · Pregando o NT):
//  - legenda impactante (.txt) com o esboço no final e o link direto da perícope;
//  - folheto evangelístico (.png, 1080×1350) objetivo e resumido.
import type { Pericope } from '../data/evangelismoJoao';
import { JOAO_CHAVES, rotuloPonto, separarFaixa } from '../data/evangelismoJoaoChaves';

export const SITE = 'https://bibliavisual.fabionmiranda.com';

/** "3.1-21" → "3-1-21"; "7.53–8.11" → "7-53-8-11" */
export const slugPericope = (livro: string, ref: string) =>
  `${livro}-${ref.replace(/[.–—]/g, '-').replace(/-+/g, '-')}`;

export const urlPericope = (livro: string, ref: string) =>
  `${SITE}/evangelismo?pericope=${slugPericope(livro, ref)}`;

const NUM = ['1️⃣', '2️⃣', '3️⃣'];

/** "texto (3.1-8)." → "texto (3.1-8 · 🔑 3.3)." */
const pontoComChave = (ponto: string, vk?: string) => {
  if (!vk) return ponto;
  const { texto, faixa } = separarFaixa(ponto);
  return `${texto} (${faixa ? faixa + ' · ' : ''}🔑 ${vk}).`;
};

/** Legenda: pergunta provocadora → conteúdo → prática → esboço → link (última linha). */
export function gerarLegenda(p: Pericope, livroNome: string, livroSlug: string): string {
  const ref = `${livroNome} ${p.ref}`;
  const url = urlPericope(livroSlug, p.ref);
  const chave = livroSlug === 'joao' ? JOAO_CHAVES[p.n] : undefined;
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

📝 ESBOÇO · ${ref}${chave ? `\n🔑 Palavra-chave: 3 ${chave.plural}\n➡️ ${chave.transicao}` : ''}
${p.esboco.map((e, i) => `${NUM[i]} ${chave ? rotuloPonto(chave, i).toUpperCase() + ': ' : ''}${pontoComChave(e, chave?.versiculos[i])}`).join('\n')}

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

/** Resumo de um ponto do esboço para o folheto: sem a faixa de versículos e, se possível, só a frase principal */
function resumirPontos(esboco: string[]): string[] {
  const textos = esboco.map(e => separarFaixa(e).texto.replace(/\.$/, ''));
  const partes = textos.map(t => t.split(/:\s+/));
  const cabecas = partes.map(x => x[0]);
  const iguais = cabecas.every(c => c === cabecas[0]);
  return partes.map((x, i) => (x.length < 2 ? textos[i] : iguais ? x.slice(1).join(': ') : x[0]));
}

export async function gerarFolheto(p: Pericope, livroNome: string, livroSlug: string): Promise<Blob> {
  try { await Promise.all([document.fonts.load(`900 60px ${FONTE}`), document.fonts.load(`500 30px ${FONTE}`)]); } catch { /* usa a fonte do sistema */ }
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;

  const ref = `${livroNome} ${p.ref}`;
  const passos = [
    { emoji: '💔', rot: 'O PROBLEMA', txt: tirarRefFinal(p.condicao), cor: '#FB7185' },
    { emoji: '✝️', rot: 'A SOLUÇÃO', txt: p.cristo, cor: '#00E5FF' },
    { emoji: '🙏', rot: 'SUA RESPOSTA', txt: p.apelo, cor: '#34D399' },
  ];
  const chave = livroSlug === 'joao' ? JOAO_CHAVES[p.n] : undefined;
  const pontos = resumirPontos(p.esboco);
  const larg = W - 2 * M, largBox = W - 2 * M - 130, largPonto = W - 2 * M - 118 - (chave ? 150 : 30);
  const linhasDe = (txt: string, peso: number, tam: number, l: number) => { ctx.font = `${peso} ${tam}px ${FONTE}`; return quebrar(ctx, txt, l).length; };

  // Medidas para uma escala e (1 = tamanho cheio)
  const tamanhos = (e: number) => ({
    tq: Math.round(66 * e), ti: Math.round(33 * e), tb: Math.round(28 * Math.max(e, 0.8)), tp: Math.round(26 * Math.max(e, 0.82)),
  });
  const altPonto = (t: string, tp: number) => Math.max(52, linhasDe(t, 700, tp, largPonto) * tp * 1.22 + 14);
  const medir = (e: number) => {
    const { tq, ti, tb, tp } = tamanhos(e);
    let alt = 180 + linhasDe(p.pergunta, 900, tq, larg) * tq * 1.15 + 50 + linhasDe(p.ideia, 600, ti, larg) * ti * 1.3 + 36;
    for (const s2 of passos) alt += 60 + linhasDe(s2.txt, 500, tb, largBox) * tb * 1.22 + 22 + 16;
    alt += 14 + 76 + pontos.reduce((a, t) => a + altPonto(t, tp) + 10, 0) + 14;
    return alt;
  };

  // 1080×1350 (feed) quando cabe; senão cresce até 1080×1920 (status e stories); por fim, reduz a letra
  let e = 1, altura = H;
  if (medir(0.84) + RODAPE + 10 > H) altura = Math.min(1920, Math.ceil(medir(0.92) + RODAPE + 20));
  for (; e > 0.6; e -= 0.02) if (medir(e) + RODAPE + 10 <= altura) break;
  if (altura !== H) { c.height = altura; }
  const { tq, ti, tb, tp } = tamanhos(e);
  const rodapeTopo = altura - RODAPE;

  // Fundo
  ctx.fillStyle = '#0A1628';
  ctx.fillRect(0, 0, W, altura);
  const g1 = ctx.createRadialGradient(0, 0, 0, 0, 0, 800);
  g1.addColorStop(0, 'rgba(0,229,255,0.22)'); g1.addColorStop(1, 'rgba(0,229,255,0)');
  ctx.fillStyle = g1; ctx.fillRect(0, 0, W, altura);
  const g2 = ctx.createRadialGradient(W, altura, 0, W, altura, 900);
  g2.addColorStop(0, 'rgba(212,175,55,0.22)'); g2.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, altura);
  ctx.strokeStyle = 'rgba(212,175,55,0.55)'; ctx.lineWidth = 3;
  retArred(ctx, 28, 28, W - 56, altura - 56, 36); ctx.stroke();

  // Etiqueta
  ctx.font = `900 26px ${FONTE}`;
  const etiqueta = `UMA PALAVRA PARA VOCÊ · ${ref.toUpperCase()}`;
  const ew = ctx.measureText(etiqueta).width + 44;
  ctx.fillStyle = '#00E5FF'; retArred(ctx, M, 90, ew, 54, 27); ctx.fill();
  ctx.fillStyle = '#0A1628'; ctx.textBaseline = 'middle'; ctx.fillText(etiqueta, M + 22, 118);

  // Gancho: a pergunta
  let y = bloco(ctx, p.pergunta, M, 180, larg, 900, tq, '#FFFFFF', 99, 1.15);

  // Ideia central
  ctx.fillStyle = '#D4AF37'; ctx.fillRect(M, y + 22, 90, 6);
  y = bloco(ctx, p.ideia, M, y + 46, larg, 600, ti, '#D4AF37', 99, 1.3);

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

  // Esboço resumido com a palavra-chave
  y += 14;
  const altPainel = 76 + pontos.reduce((a, t) => a + altPonto(t, tp) + 10, 0) + 4;
  ctx.fillStyle = 'rgba(212,175,55,0.07)'; retArred(ctx, M, y, larg, altPainel, 24); ctx.fill();
  ctx.strokeStyle = 'rgba(212,175,55,0.6)'; ctx.lineWidth = 2; retArred(ctx, M, y, larg, altPainel, 24); ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.font = `900 24px ${FONTE}`; ctx.fillStyle = '#D4AF37';
  const titEsb = '📝 ESBOÇO PARA APRENDER';
  ctx.fillText(titEsb, M + 30, y + 40);
  if (chave) {
    const tw = ctx.measureText(titEsb).width;
    const pal = `🔑 3 ${chave.plural.toUpperCase()}`;
    ctx.font = `900 22px ${FONTE}`;
    const pw = ctx.measureText(pal).width + 32;
    const px = Math.min(W - M - 24 - pw, M + 30 + tw + 20);
    ctx.fillStyle = '#D4AF37'; retArred(ctx, px, y + 21, pw, 40, 20); ctx.fill();
    ctx.fillStyle = '#0A1628'; ctx.fillText(pal, px + 16, y + 42);
  }
  let yp = y + 76;
  pontos.forEach((t, i) => {
    const h = altPonto(t, tp);
    const cy = yp + h / 2;
    ctx.fillStyle = '#D4AF37'; ctx.beginPath(); ctx.arc(M + 56, cy, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0A1628'; ctx.font = `900 ${i === 2 ? 18 : 21}px ${FONTE}`; ctx.textAlign = 'center';
    ctx.fillText(['I', 'II', 'III'][i], M + 56, cy + 1); ctx.textAlign = 'left';
    const linhas = linhasDe(t, 700, tp, largPonto);
    bloco(ctx, t, M + 98, cy - (linhas * tp * 1.22) / 2 + 2, largPonto, 700, tp, '#FFFFFF', 99, 1.22);
    ctx.textBaseline = 'middle';
    if (chave) {
      ctx.font = `800 22px ${FONTE}`; ctx.fillStyle = '#D4AF37'; ctx.textAlign = 'right';
      ctx.fillText(`🔑 ${chave.versiculos[i]}`, W - M - 26, cy); ctx.textAlign = 'left';
    }
    if (i < 2) { ctx.fillStyle = 'rgba(212,175,55,0.22)'; ctx.fillRect(M + 98, yp + h + 4, larg - 130, 1); }
    yp += h + 10;
  });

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
