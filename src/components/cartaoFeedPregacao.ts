import type { ResumoPregacao } from '../data/resumosPregacao';

/* ─── Cartão do feed do Instagram (1080×1350, 4:5) desenhado em Canvas 2D ───
   Layout: marca · texto bíblico · tema · proposição · pergunta → pontos · Cristo · aplicação.
   Se o conteúdo não couber, a escala das fontes diminui até caber. */

export const FEED_L = 1080;
export const FEED_A = 1350;

const COR = {
  ouro: '#E9C46A',
  ouroSuave: 'rgba(233,196,106,0.55)',
  azul: '#93C5FD',
  branco: '#F8F7F2',
  texto: 'rgba(248,247,242,0.86)',
  apagado: 'rgba(248,247,242,0.55)',
};
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

function quebrar(ctx: CanvasRenderingContext2D, texto: string, largura: number): string[] {
  const palavras = texto.split(/\s+/);
  const linhas: string[] = [];
  let atual = '';
  for (const p of palavras) {
    const teste = atual ? `${atual} ${p}` : p;
    if (ctx.measureText(teste).width > largura && atual) { linhas.push(atual); atual = p; }
    else atual = teste;
  }
  if (atual) linhas.push(atual);
  return linhas;
}

function retArredondado(ctx: CanvasRenderingContext2D, x: number, y: number, l: number, a: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + l, y, x + l, y + a, r);
  ctx.arcTo(x + l, y + a, x, y + a, r);
  ctx.arcTo(x, y + a, x, y, r);
  ctx.arcTo(x, y, x + l, y, r);
  ctx.closePath();
}

function espacado(ctx: CanvasRenderingContext2D, texto: string, x: number, y: number, esp: number, alinhar: 'left' | 'center' = 'left') {
  const larg = [...texto].reduce((s, c) => s + ctx.measureText(c).width + esp, -esp);
  let cx = alinhar === 'center' ? x - larg / 2 : x;
  for (const c of texto) { ctx.fillText(c, cx, y); cx += ctx.measureText(c).width + esp; }
}

/** Desenha o cartão; com `medir`, só calcula a altura do conteúdo (para ajustar a escala). */
function compor(ctx: CanvasRenderingContext2D, r: ResumoPregacao, k: number, medir: boolean, y0 = 150): number {
  const M = 96;                 // margem interna
  const L = FEED_L - M * 2;     // largura útil
  let y = y0;
  const t = (px: number) => Math.round(px * k);
  const desenha = (f: () => void) => { if (!medir) f(); };
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // Texto bíblico (pílula)
  ctx.font = `700 ${t(28)}px ${SANS}`;
  const refL = ctx.measureText(r.texto).width + 48;
  desenha(() => {
    retArredondado(ctx, M, y - t(36), refL, t(52), t(26));
    ctx.fillStyle = 'rgba(147,197,253,0.12)'; ctx.fill();
    ctx.strokeStyle = 'rgba(147,197,253,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = COR.azul; ctx.fillText(r.texto, M + 24, y);
  });
  y += t(90);

  // Tema
  ctx.font = `700 ${t(62)}px ${SERIF}`;
  for (const ln of quebrar(ctx, r.tema, L)) { desenha(() => { ctx.fillStyle = COR.branco; ctx.fillText(ln, M, y); }); y += t(74); }
  y += t(6);
  desenha(() => {
    const g = ctx.createLinearGradient(M, 0, M + 360, 0);
    g.addColorStop(0, COR.ouro); g.addColorStop(1, 'rgba(233,196,106,0)');
    ctx.fillStyle = g; ctx.fillRect(M, y - t(18), 360, 3);
  });
  y += t(40);

  // Proposição
  ctx.font = `800 ${t(22)}px ${SANS}`;
  desenha(() => { ctx.fillStyle = COR.ouro; espacado(ctx, 'PROPOSIÇÃO', M, y, 4); });
  y += t(46);
  ctx.font = `italic 400 ${t(34)}px ${SERIF}`;
  for (const ln of quebrar(ctx, r.proposicao, L)) { desenha(() => { ctx.fillStyle = COR.texto; ctx.fillText(ln, M, y); }); y += t(46); }
  y += t(26);

  // Pergunta de transição + pontos (num bloco só, para mostrar a ligação)
  const blocoY = y;
  const PI = 36;                // padding interno do bloco
  let by = y + t(62);
  ctx.font = `700 ${t(32)}px ${SERIF}`;
  const linhasPerg = quebrar(ctx, r.transicao, L - PI * 2);
  const posPerg: [string, number][] = [];
  for (const ln of linhasPerg) { posPerg.push([ln, by]); by += t(42); }
  by += t(12);
  const yChave = by;
  by += t(44);
  type Ponto = { n: number; resp: string; linhas: string[]; verso: string; y: number };
  const pontos: Ponto[] = [];
  const xTexto = M + PI + t(64);
  const largPonto = FEED_L - M - PI - xTexto;
  r.pontos.forEach((p, i) => {
    ctx.font = `400 ${t(28)}px ${SANS}`;
    const linhas = quebrar(ctx, p.titulo, largPonto);
    pontos.push({ n: i + 1, resp: p.resposta, linhas, verso: p.verso, y: by });
    by += t(36) + t(40) + linhas.length * t(36) + t(22);
  });
  const blocoA = by - blocoY + t(8);
  desenha(() => {
    retArredondado(ctx, M, blocoY, L, blocoA, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill();
    ctx.strokeStyle = 'rgba(233,196,106,0.30)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = `700 ${t(32)}px ${SERIF}`; ctx.fillStyle = COR.branco;
    for (const [ln, py] of posPerg) ctx.fillText(ln, M + PI, py);
    ctx.font = `800 ${t(21)}px ${SANS}`; ctx.fillStyle = COR.azul;
    espacado(ctx, `↓  ${r.chave.toUpperCase()}`, M + PI, yChave, 2.5);
    // linha vertical que liga os pontos
    if (pontos.length > 1) {
      ctx.strokeStyle = COR.ouroSuave; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(M + PI + t(22), pontos[0].y + t(26)); ctx.lineTo(M + PI + t(22), pontos[pontos.length - 1].y + t(26)); ctx.stroke();
    }
    for (const p of pontos) {
      const ry = p.y + t(36); // linha da resposta (abaixo do rótulo "PONTO n")
      const cx = M + PI + t(22), cy = ry - t(10);
      ctx.beginPath(); ctx.arc(cx, cy, t(22), 0, Math.PI * 2);
      ctx.fillStyle = '#0b0f2a'; ctx.fill();
      ctx.strokeStyle = COR.ouro; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.font = `800 ${t(22)}px ${SANS}`; ctx.fillStyle = COR.ouro; ctx.textAlign = 'center';
      ctx.fillText(String(p.n), cx, cy + t(8)); ctx.textAlign = 'left';
      ctx.font = `800 ${t(18)}px ${SANS}`; ctx.fillStyle = COR.azul;
      espacado(ctx, `${r.rotulo.toUpperCase()} ${p.n}`, xTexto, p.y, 3);
      // resposta + verso numa linha só: reduz a fonte se uma resposta longa ("Porque...") não couber
      ctx.font = `700 ${t(24)}px ${SANS}`;
      const lv = ctx.measureText(p.verso).width;
      let fr = t(31);
      ctx.font = `800 ${fr}px ${SANS}`;
      while (fr > t(20) && ctx.measureText(p.resp).width + t(16) + lv > largPonto) {
        fr -= 1; ctx.font = `800 ${fr}px ${SANS}`;
      }
      ctx.fillStyle = COR.ouro;
      ctx.fillText(p.resp, xTexto, ry);
      const lr = ctx.measureText(p.resp).width;
      ctx.font = `700 ${t(24)}px ${SANS}`; ctx.fillStyle = COR.azul;
      ctx.fillText(p.verso, xTexto + lr + t(16), ry);
      ctx.font = `400 ${t(28)}px ${SANS}`; ctx.fillStyle = COR.texto;
      p.linhas.forEach((ln, j) => ctx.fillText(ln, xTexto, ry + t(40) + j * t(36)));
    }
  });
  y = blocoY + blocoA + t(54);

  // Cristo
  const eixo = r.feed?.eixo ?? r.eixoCristologico;
  ctx.font = `italic 400 ${t(29)}px ${SERIF}`;
  const linhasEixo = quebrar(ctx, eixo, L - t(56));
  desenha(() => {
    const cx = M + t(14), cy = y - t(16);
    ctx.strokeStyle = COR.ouro; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - t(20)); ctx.lineTo(cx, cy + t(22)); ctx.moveTo(cx - t(13), cy - t(7)); ctx.lineTo(cx + t(13), cy - t(7)); ctx.stroke();
    ctx.fillStyle = COR.branco;
    linhasEixo.forEach((ln, j) => ctx.fillText(ln, M + t(56), y + j * t(40)));
  });
  y += linhasEixo.length * t(40) + t(18);

  // Aplicação
  const apl = r.feed?.aplicacao ?? r.aplicacao;
  ctx.font = `700 ${t(29)}px ${SANS}`;
  const linhasApl = quebrar(ctx, apl, L - t(56));
  desenha(() => {
    ctx.fillStyle = COR.ouro;
    ctx.beginPath(); ctx.moveTo(M + t(4), y - t(30)); ctx.lineTo(M + t(28), y - t(18)); ctx.lineTo(M + t(4), y - t(6)); ctx.closePath(); ctx.fill();
    linhasApl.forEach((ln, j) => ctx.fillText(ln, M + t(56), y + j * t(40)));
  });
  y += linhasApl.length * t(40);
  return y;
}

export function desenharCartaoFeed(canvas: HTMLCanvasElement, r: ResumoPregacao) {
  canvas.width = FEED_L;
  canvas.height = FEED_A;
  const ctx = canvas.getContext('2d')!;

  // Fundo
  const fundo = ctx.createLinearGradient(0, 0, FEED_L, FEED_A);
  fundo.addColorStop(0, '#070a1f'); fundo.addColorStop(1, '#141a42');
  ctx.fillStyle = fundo; ctx.fillRect(0, 0, FEED_L, FEED_A);
  const brilho = ctx.createRadialGradient(FEED_L * 0.92, 40, 10, FEED_L * 0.92, 40, 620);
  brilho.addColorStop(0, 'rgba(233,196,106,0.22)'); brilho.addColorStop(1, 'rgba(233,196,106,0)');
  ctx.fillStyle = brilho; ctx.fillRect(0, 0, FEED_L, FEED_A);
  const brilho2 = ctx.createRadialGradient(80, FEED_A - 60, 10, 80, FEED_A - 60, 560);
  brilho2.addColorStop(0, 'rgba(147,197,253,0.14)'); brilho2.addColorStop(1, 'rgba(147,197,253,0)');
  ctx.fillStyle = brilho2; ctx.fillRect(0, 0, FEED_L, FEED_A);
  // Moldura fina
  retArredondado(ctx, 36, 36, FEED_L - 72, FEED_A - 72, 26);
  ctx.strokeStyle = 'rgba(233,196,106,0.35)'; ctx.lineWidth = 2; ctx.stroke();

  // Cabeçalho
  ctx.textAlign = 'left';
  ctx.font = `800 20px ${SANS}`; ctx.fillStyle = COR.ouro;
  espacado(ctx, 'PREGAÇÃO EXPOSITIVA', 96, 92, 5);

  // Conteúdo, com escala que cabe entre o topo e o rodapé
  const limite = FEED_A - 150;
  let k = 1;
  while (k > 0.7 && compor(ctx, r, k, true) > limite) k -= 0.03;
  // centraliza na vertical o espaço que sobrar entre o cabeçalho e o rodapé
  const sobra = Math.max(0, limite - compor(ctx, r, k, true));
  compor(ctx, r, k, false, 150 + sobra / 2);

  // Rodapé
  ctx.fillStyle = 'rgba(233,196,106,0.35)'; ctx.fillRect(96, FEED_A - 112, FEED_L - 192, 1);
  ctx.font = `800 20px ${SANS}`; ctx.fillStyle = COR.apagado;
  espacado(ctx, 'BÍBLIA VISUAL EXPOSITIVA', FEED_L / 2, FEED_A - 70, 6, 'center');
}

export function baixarCartaoFeed(r: ResumoPregacao, nomeArquivo: string) {
  const canvas = document.createElement('canvas');
  desenharCartaoFeed(canvas, r);
  canvas.toBlob(blob => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${nomeArquivo}-feed.png`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
