import { useCallback, useEffect, useRef, useState, type ReactNode, type PointerEvent as PEv } from 'react';
import { FS, TRACOS } from '../../data/hebraicoAula02';
import { AZUL, OURO, VERDE, ERRO, CINZA, mono, txt, FONTE_LETRA, Nota, type Letra, type Modo } from './base';

/* Quadros de caligrafia: pauta, demonstração animada dos traços e prática com pena caligráfica.
   Sistema de coordenadas 0–100 (linha superior y = 26, base y = 74). */

type P = [number, number];
const SUPERIOR = 26, BASE = 74;

/* ─── Geometria e avaliação ────────────────────────────────────────── */
export function densifica(tr: P[], passo = 1): P[] {
  if (tr.length < 2) return tr.slice();
  const out: P[] = [tr[0]];
  for (let k = 1; k < tr.length; k++) {
    const [x0, y0] = tr[k - 1], [x1, y1] = tr[k];
    const d = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.ceil(d / passo));
    for (let j = 1; j <= n; j++) out.push([x0 + ((x1 - x0) * j) / n, y0 + ((y1 - y0) * j) / n]);
  }
  return out;
}
const perto = (p: P, arr: P[], r: number) => arr.some(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 <= r * r);
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const comprimento = (tr: P[]) => tr.slice(1).reduce((s, p, k) => s + dist(tr[k], p), 0);

export interface Resultado { nota: number; cobertura: number; precisao: number; faltando: P[]; avisos: string[] }

export function avaliar(modelo: P[][], aluno: P[][]): Resultado | null {
  const dm = modelo.map(t => densifica(t)), da = aluno.filter(t => t.length > 0).map(t => densifica(t));
  const M = dm.flat(), A = da.flat();
  if (!A.length || !M.length) return null;
  const cobertos = M.map(p => perto(p, A, 7));
  const cobertura = cobertos.filter(Boolean).length / M.length;
  const precisao = A.filter(p => perto(p, M, 8)).length / A.length;
  const nota = cobertura + precisao > 0 ? Math.round(((2 * cobertura * precisao) / (cobertura + precisao)) * 100) : 0;
  const avisos: string[] = [];

  if (da.length !== dm.length) avisos.push(`Número de traços: você fez ${da.length}; o modelo tem ${dm.length}.`);
  // traço mais próximo do modelo para cada traço do aluno
  const prox = da.map(t => {
    let melhor = 0, md = Infinity;
    dm.forEach((m, j) => {
      const media = t.reduce((s, p) => s + Math.min(...m.map(q => dist(p, q))), 0) / t.length;
      if (media < md) { md = media; melhor = j; }
    });
    return melhor;
  });
  const invertidos: number[] = [];
  da.forEach((t, k) => {
    if (comprimento(t) < 5) return;
    const m = modelo[prox[k]];
    const s0 = t[0], s1 = t[t.length - 1], m0 = m[0], m1 = m[m.length - 1];
    if (dist(s0, m1) + dist(s1, m0) + 4 < dist(s0, m0) + dist(s1, m1)) invertidos.push(k + 1);
  });
  if (invertidos.length) avisos.push(`Sentido invertido no traço ${invertidos.join(', ')}: comece pelo ponto numerado do modelo.`);
  if (prox.some((j, k) => k > 0 && j < prox[k - 1])) avisos.push('Ordem dos traços trocada: siga a numeração do modelo.');
  if (cobertura < 0.9) avisos.push('Partes faltando: os pontos em vermelho mostram o que não foi coberto.');
  if (precisao < 0.9) avisos.push('Há traços fora da letra.');
  return { nota, cobertura, precisao, faltando: M.filter((_, k) => !cobertos[k]), avisos };
}

/* ─── Desenho ──────────────────────────────────────────────────────── */
function usaCanvas(desenha: (ctx: CanvasRenderingContext2D) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const desenhaRef = useRef(desenha);
  desenhaRef.current = desenha;
  const redesenha = useCallback(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth;
    if (!w) return;
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(w * dpr); }
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const s = c.width / 100;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.setTransform(s, 0, 0, s, 0, 0);
    desenhaRef.current(ctx);
  }, []);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ro = new ResizeObserver(() => redesenha());
    ro.observe(c);
    document.fonts?.load(`40px ${FONTE_LETRA}`, 'אבג').then(() => redesenha()).catch(() => {});
    return () => ro.disconnect();
  }, [redesenha]);
  return { ref, redesenha };
}

function pauta(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = 'rgba(203,213,225,0.6)';
  ctx.fillStyle = 'rgba(203,213,225,0.75)';
  ctx.lineWidth = 0.4;
  ctx.beginPath(); ctx.moveTo(3, SUPERIOR); ctx.lineTo(97, SUPERIOR); ctx.stroke();
  ctx.setLineDash([1.6, 1.2]);
  ctx.beginPath(); ctx.moveTo(3, BASE); ctx.lineTo(97, BASE); ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '3.2px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('linha superior', 3, SUPERIOR - 1.6);
  ctx.fillText('base', 3, BASE - 1.6);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(251,191,36,0.85)';
  ctx.fillText('escrita ←', 97, 96);
  ctx.restore();
}

function glifo(ctx: CanvasRenderingContext2D, ch: string, cor: string) {
  ctx.save();
  ctx.fillStyle = cor;
  ctx.font = `${FS}px ${FONTE_LETRA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = 'rtl';
  ctx.fillText(ch, 50, BASE);
  ctx.restore();
}

function numero(ctx: CanvasRenderingContext2D, p: P, n: number) {
  ctx.save();
  ctx.fillStyle = AZUL;
  ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0a0f1e';
  ctx.font = 'bold 3.4px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(n), p[0], p[1] + 0.2);
  ctx.restore();
}

function linha(ctx: CanvasRenderingContext2D, pts: P[], cor: string, w: number, tracejado = false) {
  if (pts.length < 2) return;
  ctx.save();
  ctx.strokeStyle = cor; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (tracejado) ctx.setLineDash([1.4, 1.6]);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  pts.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.stroke();
  ctx.restore();
}

/** Pena caligráfica: horizontais grossas, verticais finas. */
function pena(ctx: CanvasRenderingContext2D, pts: P[], cor: string, largura = 5) {
  ctx.save();
  ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineCap = 'round';
  if (pts.length === 1) { ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], largura * 0.3, 0, Math.PI * 2); ctx.fill(); }
  for (let k = 1; k < pts.length; k++) {
    const [x0, y0] = pts[k - 1], [x1, y1] = pts[k];
    const d = Math.hypot(x1 - x0, y1 - y0) || 1;
    ctx.lineWidth = largura * (0.3 + 0.7 * Math.abs((x1 - x0) / d));
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }
  ctx.restore();
}

const reduzMovimento = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ─── Quadro de demonstração ───────────────────────────────────────── */
export function Demonstracao({ l, cor }: { l: Letra; cor: string }) {
  const tracos = TRACOS[l.key] ?? [];
  const progresso = useRef<number>(Infinity); // unidades de comprimento já desenhadas
  const anim = useRef<number>(0);
  const [voz, setVoz] = useState('');
  const { ref, redesenha } = usaCanvas(ctx => {
    pauta(ctx);
    glifo(ctx, l.ch, 'rgba(148,163,184,0.28)');
    let resta = progresso.current;
    tracos.forEach((t, k) => {
      if (resta <= 0) return;
      const d = densifica(t, 0.5);
      const n = Math.min(d.length, Math.floor(resta / 0.5) + 1);
      linha(ctx, d.slice(0, n), cor, 3.2);
      numero(ctx, t[0], k + 1);
      resta -= comprimento(t);
    });
  });

  useEffect(() => { cancelAnimationFrame(anim.current); progresso.current = Infinity; redesenha(); setVoz(''); }, [l.key, redesenha]);
  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  const animar = (velocidade: number) => {
    cancelAnimationFrame(anim.current);
    const total = tracos.reduce((s, t) => s + comprimento(t), 0);
    if (reduzMovimento()) { progresso.current = Infinity; redesenha(); return; }
    const t0 = performance.now();
    const passo = (agora: number) => {
      progresso.current = ((agora - t0) / 1000) * velocidade;
      redesenha();
      if (progresso.current < total) anim.current = requestAnimationFrame(passo);
    };
    progresso.current = 0;
    anim.current = requestAnimationFrame(passo);
  };

  const ouvir = () => {
    const s = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
    const v = s?.getVoices().find(x => x.lang?.toLowerCase().startsWith('he'));
    if (s && v) {
      const u = new SpeechSynthesisUtterance(l.nomeHe);
      u.voice = v; u.lang = 'he-IL'; u.rate = 0.8;
      s.cancel(); s.speak(u);
      setVoz(`Pronúncia: ${l.pronuncia}`);
    } else {
      setVoz(`Sem voz em hebraico neste aparelho. Pronúncia: ${l.pronuncia}`);
    }
  };

  return (
    <Quadro cor={cor} titulo="2.1 Demonstração: veja os traços" sub={`${tracos.length} ${tracos.length === 1 ? 'traço' : 'traços'} · siga os números`}>
      <canvas ref={ref} className="a2-canvas" role="img" aria-label={`Demonstração dos traços da letra ${l.nome}`} />
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={() => animar(45)} style={{ background: cor, color: '#0a0f1e' }}>▶ Animar</button>
        <button type="button" className="a2-btn" onClick={() => animar(12)} style={{ border: `1px solid ${cor}70`, color: cor }}>Câmera lenta</button>
        <button type="button" className="a2-btn" onClick={ouvir} style={{ border: `1px solid ${cor}70`, color: cor }}>🔊 Ouvir</button>
      </div>
      {voz && <p aria-live="polite" style={{ ...txt, fontSize: 15, marginTop: 8, color: '#fcd34d' }}>{voz}</p>}
    </Quadro>
  );
}

/* ─── Quadro de prática ────────────────────────────────────────────── */
export function Pratica({ l, cor, onNota }: { l: Letra; cor: string; onNota: (modo: Modo, nota: number) => void }) {
  const modelo = TRACOS[l.key] ?? [];
  const [modo, setModo] = useState<Modo>('modelo');
  const [tracos, setTracos] = useState<P[][]>([]);
  const [res, setRes] = useState<Resultado | null>(null);
  const atual = useRef<P[] | null>(null);
  const tracosRef = useRef(tracos);
  tracosRef.current = tracos;
  const resRef = useRef(res);
  resRef.current = res;
  const modoRef = useRef(modo);
  modoRef.current = modo;

  const { ref, redesenha } = usaCanvas(ctx => {
    pauta(ctx);
    if (modoRef.current === 'modelo') {
      glifo(ctx, l.ch, 'rgba(148,163,184,0.2)');
      modelo.forEach(t => linha(ctx, t, 'rgba(147,197,253,0.65)', 0.6, true));
      modelo.forEach((t, k) => numero(ctx, t[0], k + 1));
    }
    tracosRef.current.forEach(t => pena(ctx, t, '#f8fafc'));
    if (atual.current) pena(ctx, atual.current, '#f8fafc');
    resRef.current?.faltando.forEach(p => { ctx.fillStyle = ERRO; ctx.beginPath(); ctx.arc(p[0], p[1], 0.9, 0, Math.PI * 2); ctx.fill(); });
  });

  useEffect(() => { setTracos([]); setRes(null); }, [l.key]);
  useEffect(() => { redesenha(); }, [tracos, res, modo, l.key, redesenha]);

  const ponto = (e: PEv<HTMLCanvasElement>): P => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
  };
  const baixo = (e: PEv<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    atual.current = [ponto(e)];
    setRes(null);
    redesenha();
  };
  const move = (e: PEv<HTMLCanvasElement>) => {
    if (!atual.current) return;
    const p = ponto(e);
    const u = atual.current[atual.current.length - 1];
    if (dist(p, u) >= 0.4) { atual.current.push(p); redesenha(); }
  };
  const cima = () => {
    if (!atual.current) return;
    const t = atual.current;
    atual.current = null;
    setTracos(ts => [...ts, t]);
  };

  const avaliarAgora = () => {
    const r = avaliar(modelo, tracos);
    setRes(r);
    if (r) onNota(modo, r.nota);
  };

  return (
    <Quadro cor={cor} titulo="2.2 Prática: escreva a letra" sub="Escreva com o dedo, a caneta ou o mouse">
      <div className="a2-botoes" role="radiogroup" aria-label="Modo de prática" style={{ marginTop: 0, marginBottom: 10 }}>
        {(['modelo', 'memoria'] as Modo[]).map(m => (
          <button key={m} type="button" role="radio" aria-checked={modo === m} className="a2-btn" onClick={() => { setModo(m); setRes(null); }}
            style={{ background: modo === m ? `${cor}26` : 'transparent', border: `1px solid ${modo === m ? cor : 'rgba(255,255,255,0.18)'}`, color: modo === m ? '#fff' : CINZA }}>
            {m === 'modelo' ? 'Com modelo' : 'De memória'}
          </button>
        ))}
      </div>
      <canvas ref={ref} className="a2-canvas a2-desenho" aria-label={`Área para escrever a letra ${l.nome}`}
        onPointerDown={baixo} onPointerMove={move} onPointerUp={cima} onPointerCancel={cima} />
      <div className="a2-botoes">
        <button type="button" className="a2-btn" disabled={!tracos.length} onClick={() => { setTracos(ts => ts.slice(0, -1)); setRes(null); }} style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}>↶ Desfazer</button>
        <button type="button" className="a2-btn" disabled={!tracos.length} onClick={() => { setTracos([]); setRes(null); }} style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}>Limpar</button>
        <button type="button" className="a2-btn" disabled={!tracos.length} onClick={avaliarAgora} style={{ background: VERDE, color: '#0a0f1e' }}>✓ Avaliar</button>
      </div>
      <p style={{ ...txt, fontSize: 14.5, marginTop: 10, color: 'rgba(230,238,255,0.7)' }}>
        Escrever à mão, repetidas vezes, é o que fixa a forma da letra.<Nota n={3} /> A letra conta como dominada com nota 85 ou mais no modo “De memória”.
      </p>
      {res && <ResultadoView r={res} modo={modo} />}
    </Quadro>
  );
}

function ResultadoView({ r, modo }: { r: Resultado; modo: Modo }) {
  const cor = r.nota >= 85 ? VERDE : r.nota >= 60 ? OURO : ERRO;
  return (
    <div aria-live="polite" style={{ marginTop: 12, padding: '12px 14px', borderRadius: 14, background: `${cor}14`, border: `1px solid ${cor}60` }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 30, color: cor }}>{r.nota}</span>
        <span style={mono(cor, 11.5)}>nota · {modo === 'modelo' ? 'com modelo' : 'de memória'}</span>
        <span style={{ fontSize: 14, color: CINZA }}>cobertura {Math.round(r.cobertura * 100)}% · precisão {Math.round(r.precisao * 100)}%</span>
      </div>
      {r.avisos.length ? (
        <ul style={{ margin: '8px 0 0', paddingLeft: 18, ...txt, fontSize: 15 }}>{r.avisos.map(a => <li key={a}>{a}</li>)}</ul>
      ) : (
        <p style={{ ...txt, fontSize: 15, marginTop: 6 }}>Muito bem! Traços na ordem, no sentido e no lugar certos.</p>
      )}
      {r.nota >= 85 && modo === 'modelo' && <p style={{ ...txt, fontSize: 14.5, marginTop: 6, color: '#a7f3d0' }}>Agora tente “De memória” para dominar a letra.</p>}
    </div>
  );
}

function Quadro({ cor, titulo, sub, children }: { cor: string; titulo: string; sub: string; children: ReactNode }) {
  return (
    <section style={{ padding: 'clamp(14px,2.2vw,20px)', borderRadius: 22, background: `linear-gradient(160deg, ${cor}1a, rgba(8,14,34,0.95) 55%)`, border: `1px solid ${cor}50`, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <h3 style={{ margin: 0, fontSize: 21, fontWeight: 900, color: '#fff' }}>{titulo}</h3>
        <span style={mono(cor, 11)}>{sub}</span>
      </div>
      {children}
    </section>
  );
}
