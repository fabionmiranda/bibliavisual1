import type { CSSProperties, ReactNode } from 'react';
import type { Quiasma } from '../../data/evangelismoJoaoQuiasmas';
import type { HistoriaRedencao } from '../../data/evangelismoJoaoRedencao';
import { rotuloPonto, separarFaixa, type PalavraChave } from '../../data/evangelismoJoaoChaves';
import { REF_POR_ID } from '../../data/evangelizacaoReferencias';
import { PROFESSOR } from '../../data/professor';

/* Peças comuns dos e-books evangelísticos (versão A4 para impressão / PDF).
   Mesmas cores e fontes da página Evangelismo. Cada e-book é uma página em src/pages
   e o PDF é gerado por scripts/gerar_ebook_evangelismo_joao.py. */

// ─── Paleta e tipografia ──────────────────────────────────────────────
export const BG = '#0A1628';
export const OURO = '#D4AF37', CIANO = '#00E5FF', AZUL = '#60A5FA', VERDE = '#34D399', ROSA = '#FB7185', ROXO = '#A78BFA', LARANJA = '#FB923C';
export const CINZA = '#94A3B8', TEXTO = 'rgba(235,242,252,0.92)', SUAVE = 'rgba(203,213,225,0.85)';
export const FONTE = "'Space Grotesk', system-ui, sans-serif";
export const GREGO = "'Noto Serif', 'Gentium Plus', 'Times New Roman', serif";
export const a = (hex: string, al: number) => hex + Math.round(al * 255).toString(16).padStart(2, '0');
export const CORES_PAR = [OURO, CIANO, VERDE, ROXO, LARANJA, ROSA, AZUL, '#f472b6'];

export const CSS_EBOOK = `
  @page { size: A4; margin: 14mm 0 14mm; }
  @page :first { margin: 0; }
  html, body { background: ${BG} !important; }
  #root > *:not(.eb) { display: none !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .eb { width: 210mm; margin: 0 auto; color: ${TEXTO}; font-family: ${FONTE}; }
  .eb-pg { padding: 0 16mm; break-before: page; }
  .eb-capa { break-before: auto; }
  .eb-bloco { break-inside: avoid; }
  .eb h2, .eb h3 { break-after: avoid; }
  .eb p { text-align: left; hyphens: manual; }
  .eb-cap::first-letter { float: left; font-size: 3.3em; line-height: 0.85; font-weight: 900; color: ${OURO}; margin: 4px 8px 0 0; }
  @media screen {
    body { padding: 24px 0; }
    .eb-pg { padding-top: 14mm; padding-bottom: 14mm; margin-bottom: 18px; border-bottom: 1px dashed rgba(255,255,255,0.15); }
    .eb-capa { padding: 0; }
  }
`;

// ─── Marcadores de página (para o sumário) ────────────────────────────
export const PAGINAS: Record<string, string> = (() => {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search).get('pg') ?? '';
  return Object.fromEntries(q.split(',').filter(Boolean).map(x => x.split(':') as [string, string]));
})();
export const Marca = ({ id }: { id: string }) => (
  <span aria-hidden style={{ display: 'block', height: 0, fontSize: 4, lineHeight: 0, color: BG, overflow: 'visible' }}>{`@@${id}@@`}</span>
);

// ─── Texto ────────────────────────────────────────────────────────────
export const corpo: CSSProperties = { fontSize: 15.5, lineHeight: 1.75, color: TEXTO, margin: '0 0 12px' };
export const kicker = (cor: string, tam = 11.5): CSSProperties => ({ fontSize: tam, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: cor });

export function Kicker({ cor, children }: { cor: string; children: ReactNode }) {
  return <div style={{ ...kicker(cor), marginBottom: 8 }}>{children}</div>;
}
export function P({ children, capitular }: { children: ReactNode; capitular?: boolean }) {
  return <p className={capitular ? 'eb-cap' : undefined} style={corpo}>{children}</p>;
}
export function M({ children, cor = OURO }: { children: ReactNode; cor?: string }) {
  return <strong style={{ color: '#fff', background: `linear-gradient(transparent 58%, ${a(cor, 0.35)} 58%)`, padding: '0 2px' }}>{children}</strong>;
}
export function Gr({ children }: { children: ReactNode }) {
  return <span lang="grc" style={{ fontFamily: GREGO, fontStyle: 'italic', color: '#fcd34d' }}>{children}</span>;
}
export function B({ children }: { children: ReactNode }) {
  return <b style={{ color: '#fff' }}>{children}</b>;
}

export function TituloParte({ n, cor, titulo, sub, id }: { n: string; cor: string; titulo: ReactNode; sub?: ReactNode; id: string }) {
  return (
    <div className="eb-bloco" style={{ position: 'relative', padding: '22px 24px', borderRadius: 22, marginBottom: 20, overflow: 'hidden', background: `linear-gradient(135deg, ${a(cor, 0.2)}, rgba(8,14,34,0.9) 70%)`, border: `1px solid ${a(cor, 0.35)}` }}>
      <Marca id={id} />
      <span aria-hidden style={{ position: 'absolute', right: 18, top: -16, fontWeight: 900, fontSize: 112, color: cor, opacity: 0.14, lineHeight: 1 }}>{n}</span>
      <Kicker cor={cor}>Parte {n}</Kicker>
      <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: '86%' }}>{titulo}</h2>
      {sub && <p style={{ ...corpo, fontSize: 15, margin: '10px 0 0', color: SUAVE, maxWidth: '88%' }}>{sub}</p>}
    </div>
  );
}

export function H3({ cor, children, n }: { cor: string; children: ReactNode; n?: string }) {
  return (
    <h3 style={{ display: 'flex', gap: 10, alignItems: 'baseline', margin: '22px 0 10px', fontSize: 21, fontWeight: 900, color: '#fff', lineHeight: 1.25 }}>
      {n && <span style={{ color: cor }}>{n}</span>}{children}
    </h3>
  );
}

export type TipoCaixa = 'grego' | 'ilustracao' | 'aplicacao' | 'refletir' | 'graca' | 'palavra' | 'atencao';
const CAIXAS: Record<TipoCaixa, { cor: string; rotulo: string }> = {
  grego: { cor: OURO, rotulo: 'Do grego' },
  ilustracao: { cor: AZUL, rotulo: '🖼️ Ilustração' },
  aplicacao: { cor: VERDE, rotulo: '✅ Na prática' },
  refletir: { cor: ROXO, rotulo: '💭 Para refletir' },
  graca: { cor: OURO, rotulo: '✨ Somente pela graça' },
  palavra: { cor: CIANO, rotulo: '📖 Somente pela Palavra' },
  atencao: { cor: ROSA, rotulo: '⚠️ Atenção' },
};
export function Caixa({ tipo, children, titulo }: { tipo: TipoCaixa; children: ReactNode; titulo?: string }) {
  const c = CAIXAS[tipo];
  return (
    <div className="eb-bloco" style={{ margin: '14px 0', padding: '14px 18px', borderRadius: 14, background: a(c.cor, 0.08), border: `1px solid ${a(c.cor, 0.35)}`, borderLeft: `5px solid ${c.cor}` }}>
      <div style={{ ...kicker(c.cor, 11), marginBottom: 6 }}>{titulo ?? c.rotulo}</div>
      <div style={{ fontSize: 14.5, lineHeight: 1.7, color: TEXTO }}>{children}</div>
    </div>
  );
}

export function Versiculo({ refx, children, cor = OURO }: { refx: string; children: ReactNode; cor?: string }) {
  return (
    <blockquote className="eb-bloco" style={{ margin: '16px 0', padding: '14px 22px', borderLeft: `4px solid ${cor}`, background: 'rgba(255,255,255,0.03)', borderRadius: '0 14px 14px 0' }}>
      <div style={{ fontSize: 19, lineHeight: 1.55, fontStyle: 'italic', color: '#fff' }}>“{children}”</div>
      <div style={{ ...kicker(cor, 11), marginTop: 8 }}>{refx}</div>
    </blockquote>
  );
}

export function Transicao({ cor, children }: { cor: string; children: ReactNode }) {
  return (
    <div className="eb-bloco" style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: `1px dashed ${a(cor, 0.5)}`, fontSize: 14, color: SUAVE, lineHeight: 1.6 }}>
      <b style={{ color: cor }}>Transição →</b> {children}
    </div>
  );
}

export function Figura({ cor, titulo, children, legenda }: { cor: string; titulo: string; children: ReactNode; legenda?: ReactNode }) {
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(cor, 0.32)}` }}>
      <Kicker cor={cor}>Infográfico · {titulo}</Kicker>
      {children}
      {legenda && <figcaption style={{ fontSize: 12.5, color: CINZA, marginTop: 10, lineHeight: 1.5 }}>{legenda}</figcaption>}
    </figure>
  );
}

// ─── Notas de rodapé (uma coleção por e-book) ─────────────────────────
export function criarNotas() {
  const lista: { n: number; id: string; texto: string }[] = [];
  function Nota({ id, texto }: { id: string; texto: string }) {
    let item = lista.find(x => x.id === id && x.texto === texto);
    if (!item) { item = { n: lista.length + 1, id, texto }; lista.push(item); }
    return <sup style={{ color: OURO, fontWeight: 800, fontSize: '0.7em', marginLeft: 1 }}>{item.n}</sup>;
  }
  return { Nota, lista, limpar: () => { lista.length = 0; } };
}

// ─── Texto bíblico ────────────────────────────────────────────────────
export function TextoBiblico({ versos, corDe, destacar, rodape }: { versos: [number, string][]; corDe: (v: number) => string; destacar?: (v: number) => boolean; rodape?: ReactNode }) {
  return (
    <div style={{ padding: '18px 22px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.3)}` }}>
      {versos.map(([v, t]) => {
        const cor = corDe(v);
        return (
          <p key={v} className="eb-bloco" style={{ margin: '0 0 7px', fontSize: 15.5, lineHeight: 1.65, color: '#fff', paddingLeft: 10, borderLeft: `3px solid ${cor}`, background: destacar?.(v) ? a(ROSA, 0.08) : undefined }}>
            <sup style={{ color: cor, fontWeight: 900, marginRight: 6, fontSize: 11 }}>{v}</sup>{t}
          </p>
        );
      })}
      <div style={{ fontSize: 12, color: CINZA, marginTop: 10 }}>{rodape ?? 'Tradução de trabalho a partir do texto grego, preparada para este estudo. Compare com a sua Bíblia.'}</div>
    </div>
  );
}

// ─── Gráfico de barras das palavras repetidas ─────────────────────────
export function GraficoPalavras({ dados, legenda, cor = OURO }: { dados: [string, string, number, string][]; legenda: ReactNode; cor?: string }) {
  const max = Math.max(...dados.map(d => d[2])), larg = 300, alt = 30;
  return (
    <Figura cor={cor} titulo="As palavras que João repete" legenda={legenda}>
      <svg viewBox={`0 0 520 ${dados.length * alt + 10}`} width="100%" role="img" aria-label="Frequência das palavras-chave do texto">
        {dados.map(([pt, gr, n, c], i) => {
          const y = i * alt + 4;
          return (
            <g key={pt}>
              <text x="0" y={y + 17} fill="#fff" fontFamily={FONTE} fontSize="14" fontWeight="800">{pt}</text>
              <text x="100" y={y + 17} fill={CINZA} fontFamily={GREGO} fontStyle="italic" fontSize="13">{gr}</text>
              <rect x="180" y={y + 3} width={larg} height="18" rx="9" fill="rgba(255,255,255,0.06)" />
              <rect x="180" y={y + 3} width={(n / max) * larg} height="18" rx="9" fill={c} />
              <text x={180 + (n / max) * larg + 8} y={y + 17} fill={c} fontFamily={FONTE} fontSize="14" fontWeight="900">{n}×</text>
            </g>
          );
        })}
      </svg>
    </Figura>
  );
}

// ─── Escada do quiasma (ou paralelo) ──────────────────────────────────
export function EscadaQuiasma({ q, pontoDe, legenda }: { q: Quiasma; pontoDe?: (rotulo: string) => number; legenda?: ReactNode }) {
  const prof = (r: string) => (r === 'P' ? 0 : r.charCodeAt(0) - 65);
  const fundo = Math.max(...q.elementos.map(e => prof(e.rotulo)));
  const CORES_PONTO = [OURO, CIANO, ROSA];
  return (
    <Figura cor={OURO} titulo={`${q.titulo} (${q.ref}) · ${q.tipo === 'quiasma' ? 'em espelho' : 'em paralelo'}`}
      legenda={legenda ?? <>Os elementos de mesma letra se correspondem. <b style={{ color: OURO }}>Centro:</b> {q.centro}</>}>
      <div style={{ display: 'grid', gap: 5 }}>
        {q.elementos.map(el => {
          const d = prof(el.rotulo);
          const cor = el.rotulo === 'P' ? CINZA : CORES_PAR[d % CORES_PAR.length];
          const centro = q.tipo === 'quiasma' && d === fundo;
          const recuo = q.tipo === 'quiasma' ? d * 7 : d * 4;
          const pt = pontoDe?.(el.rotulo);
          return (
            <div key={el.rotulo + el.ref} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, marginLeft: `${recuo}mm`, display: 'flex', gap: 8, alignItems: 'baseline', padding: '5px 10px', borderRadius: 9, borderLeft: `4px solid ${cor}`, background: centro ? a(OURO, 0.2) : a(cor, 0.08), boxShadow: centro ? `0 0 0 1px ${a(OURO, 0.6)}` : undefined }}>
                <span style={{ fontWeight: 900, color: cor, minWidth: 18, fontSize: 14 }}>{el.rotulo.replace("'", '′')}</span>
                <span style={{ fontSize: 12.5, color: '#fff', lineHeight: 1.35 }}><b style={{ color: cor }}>{el.ref}</b> · {el.texto}</span>
              </div>
              {pt !== undefined && (
                <span style={{ width: '15mm', flexShrink: 0, textAlign: 'center', fontSize: 10.5, fontWeight: 900, letterSpacing: '0.08em', color: BG, background: CORES_PONTO[pt], borderRadius: 99, padding: '2px 0' }}>
                  PONTO {['I', 'II', 'III'][pt]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Figura>
  );
}

// ─── Esboço homilético ────────────────────────────────────────────────
export function QuadroEsboco({ esboco, chave }: { esboco: string[]; chave: PalavraChave }) {
  return (
    <div className="eb-bloco" style={{ marginTop: 14, padding: '16px 20px', borderRadius: 18, background: a(AZUL, 0.08), border: `1px solid ${a(AZUL, 0.4)}` }}>
      <Kicker cor={AZUL}>📝 Esboço homilético · 🔑 3 {chave.plural}</Kicker>
      {esboco.map((e, i) => {
        const { texto, faixa } = separarFaixa(e);
        return (
          <div key={e} style={{ display: 'flex', gap: 12, alignItems: 'baseline', padding: '7px 0', borderTop: i ? `1px solid ${a(AZUL, 0.2)}` : undefined }}>
            <span style={{ fontWeight: 900, color: OURO, minWidth: 26, fontSize: 18 }}>{['I', 'II', 'III'][i]}</span>
            <span style={{ fontSize: 15, color: '#fff', lineHeight: 1.5 }}>
              <span style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.08em', color: BG, background: AZUL, padding: '2px 8px', borderRadius: 99, marginRight: 8 }}>{rotuloPonto(chave, i).toUpperCase()}</span>
              {texto} <span style={{ color: CINZA }}>({faixa} · <b style={{ color: OURO }}>🔑 {chave.versiculos[i]}</b>)</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function TemaCondicao({ ideia, condicao }: { ideia: string; condicao: string }) {
  return (
    <div className="eb-bloco" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <div style={{ padding: '14px 16px', borderRadius: 14, background: a(OURO, 0.08), border: `1px solid ${a(OURO, 0.35)}` }}>
        <div style={kicker(OURO, 11)}>✝️ Tema da mensagem</div>
        <div style={{ fontSize: 15, fontStyle: 'italic', color: '#fff', lineHeight: 1.55, marginTop: 6 }}>{ideia}</div>
      </div>
      <div style={{ padding: '14px 16px', borderRadius: 14, background: a(ROSA, 0.08), border: `1px solid ${a(ROSA, 0.35)}` }}>
        <div style={kicker(ROSA, 11)}>💔 Condição decaída</div>
        <div style={{ fontSize: 15, color: '#fff', lineHeight: 1.55, marginTop: 6 }}>{condicao}</div>
      </div>
    </div>
  );
}

// ─── Roda da história da redenção ─────────────────────────────────────
export function RodaRedencao({ h, titulo }: { h: HistoriaRedencao; titulo: string }) {
  const fases = [
    { nome: 'Criação', emoji: '🌱', cor: VERDE },
    { nome: 'Queda', emoji: '💔', cor: ROSA },
    { nome: 'Redenção', emoji: '✝️', cor: OURO },
    { nome: 'Glorificação', emoji: '👑', cor: CIANO },
  ];
  return (
    <Figura cor={CIANO} titulo={titulo}>
      <div style={{ display: 'grid', gridTemplateColumns: '62mm 1fr', gap: 18, alignItems: 'center' }}>
        <svg viewBox="0 0 200 200" width="100%" role="img" aria-label="Ciclo da história da redenção">
          {fases.map((f, i) => {
            const ang0 = (-90 + i * 90) * Math.PI / 180, ang1 = (-90 + (i + 1) * 90) * Math.PI / 180;
            const r = 92, ri = 50;
            const p = (ang: number, rr: number) => `${100 + rr * Math.cos(ang)},${100 + rr * Math.sin(ang)}`;
            const meio = (ang0 + ang1) / 2;
            return (
              <g key={f.nome}>
                <path d={`M${p(ang0, ri)} L${p(ang0, r)} A${r},${r} 0 0 1 ${p(ang1, r)} L${p(ang1, ri)} A${ri},${ri} 0 0 0 ${p(ang0, ri)} Z`} fill={a(f.cor, 0.25)} stroke={f.cor} strokeWidth="1.5" />
                <text x={100 + 71 * Math.cos(meio)} y={100 + 71 * Math.sin(meio) + 6} textAnchor="middle" fontSize="18">{f.emoji}</text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="44" fill={BG} stroke={a(OURO, 0.6)} />
          <text x="100" y="96" textAnchor="middle" fill="#fff" fontFamily={FONTE} fontSize="12" fontWeight="900">UMA SÓ</text>
          <text x="100" y="112" textAnchor="middle" fill={OURO} fontFamily={FONTE} fontSize="12" fontWeight="900">HISTÓRIA</text>
        </svg>
        <div style={{ display: 'grid', gap: 8 }}>
          {fases.map((f, i) => (
            <div key={f.nome} style={{ padding: '8px 12px', borderRadius: 12, background: a(f.cor, 0.08), borderLeft: `4px solid ${f.cor}` }}>
              <div style={kicker(f.cor, 11)}>{i + 1}. {f.emoji} {f.nome}</div>
              <div style={{ fontSize: 13.5, color: TEXTO, lineHeight: 1.5, marginTop: 2 }}>{h[i]}</div>
            </div>
          ))}
        </div>
      </div>
    </Figura>
  );
}

// ─── Capa ─────────────────────────────────────────────────────────────
export function Capa({ etiqueta, textura, destaque, destaqueSub, serie, titulo, tema, descricao }: {
  etiqueta: string; textura: string; destaque: string; destaqueSub: string; serie: string; titulo: string; tema: string; descricao: string;
}) {
  return (
    <section className="eb-capa" style={{ position: 'relative', height: '297mm', overflow: 'hidden', background: `radial-gradient(circle at 50% 36%, ${a(OURO, 0.3)}, transparent 40%), radial-gradient(ellipse 70% 40% at 0% 100%, ${a(CIANO, 0.18)}, transparent 60%), radial-gradient(ellipse 60% 40% at 100% 0%, ${a(ROXO, 0.16)}, transparent 60%), linear-gradient(175deg, #0d1426, ${BG} 60%)` }}>
      <div aria-hidden lang="grc" style={{ position: 'absolute', inset: '-10mm', transform: 'rotate(-8deg)', fontFamily: GREGO, fontSize: 20, lineHeight: 2.1, color: '#fcd34d', opacity: 0.07, wordSpacing: 6 }}>
        {Array.from({ length: 9 }, () => textura).join('   ·   ')}
      </div>
      <div aria-hidden style={{ position: 'absolute', inset: '8mm', border: `1px solid ${a(OURO, 0.35)}`, borderRadius: 18 }} />
      <div aria-hidden style={{ position: 'absolute', inset: '10mm', border: `1px solid ${a(OURO, 0.14)}`, borderRadius: 14 }} />

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '17mm', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={kicker('#fff', 11.5)}>BíbliaVisual · Formação em Evangelismo</span>
        <span style={{ ...kicker(BG, 11.5), background: OURO, padding: '5px 12px', borderRadius: 8 }}>{etiqueta}</span>
      </div>

      <svg aria-hidden viewBox="0 0 400 400" style={{ position: 'absolute', left: '50%', top: '30mm', transform: 'translateX(-50%)', width: '130mm', height: '130mm' }}>
        {Array.from({ length: 36 }, (_, i) => {
          const ang = (i * 10) * Math.PI / 180;
          return <line key={i} x1={200 + 70 * Math.cos(ang)} y1={200 + 70 * Math.sin(ang)} x2={200 + (i % 2 ? 160 : 195) * Math.cos(ang)} y2={200 + (i % 2 ? 160 : 195) * Math.sin(ang)} stroke={i % 3 ? a(OURO, 0.35) : a(CIANO, 0.4)} strokeWidth={i % 2 ? 1 : 2} />;
        })}
        <circle cx="200" cy="200" r="66" fill={a(OURO, 0.12)} stroke={a(OURO, 0.8)} strokeWidth="2" />
        <circle cx="200" cy="200" r="88" fill="none" stroke={a(OURO, 0.3)} strokeWidth="1" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '78mm', textAlign: 'center' }}>
        <div lang="grc" style={{ fontFamily: GREGO, fontSize: 60, color: '#fff', lineHeight: 1, textShadow: `0 0 28px ${OURO}, 0 0 60px ${a(OURO, 0.5)}` }}>{destaque}</div>
        <div style={{ ...kicker('#fcd34d', 12), marginTop: 10 }}>{destaqueSub}</div>
      </div>

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '170mm', textAlign: 'center' }}>
        <div style={{ ...kicker(OURO, 13), marginBottom: 12 }}>{serie}</div>
        <h1 style={{ margin: 0, fontSize: 50, fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#fff' }}>{titulo}</h1>
        <p style={{ fontSize: 21, fontWeight: 700, color: OURO, margin: '12px 0 0' }}>{tema}</p>
        <p style={{ ...corpo, fontSize: 15.5, margin: '16px auto 0', maxWidth: '150mm', color: SUAVE, textAlign: 'center' }}>{descricao}</p>
      </div>

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', bottom: '20mm', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#fff' }}>{PROFESSOR.nome}</div>
          <div style={{ fontSize: 12, color: CINZA }}>{PROFESSOR.titulo}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: OURO, fontWeight: 800 }}>✨ Salvos somente pela graça · Ef 2.8-9</div>
          <div style={{ fontSize: 12, color: CIANO, fontWeight: 800 }}>📖 Conhecer a Deus pela Palavra · Rm 10.17</div>
        </div>
      </div>
    </section>
  );
}

// ─── Sumário ──────────────────────────────────────────────────────────
export type ParteSumario = [string, string, string, string];
export function Sumario({ partes }: { partes: ParteSumario[] }) {
  return (
    <section className="eb-pg">
      <Kicker cor={OURO}>Sumário</Kicker>
      <h2 style={{ margin: '0 0 18px', fontSize: 32, fontWeight: 900, color: '#fff' }}>O caminho deste e-book</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
        {partes.map(([n, t, id, c]) => (
          <li key={id}>
            <a href={`#${id}`} style={{ display: 'flex', gap: 12, alignItems: 'baseline', textDecoration: 'none', padding: '10px 14px', borderRadius: 12, background: a(c, 0.08), border: `1px solid ${a(c, 0.25)}` }}>
              <span style={{ fontWeight: 900, fontSize: 17, color: c, minWidth: 28 }}>{n}</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{t}</span>
              <span aria-hidden style={{ flex: 1, borderBottom: `2px dotted ${a(c, 0.35)}`, transform: 'translateY(-4px)', minWidth: 20 }} />
              <span style={{ fontWeight: 900, fontSize: 16, color: c, minWidth: 28, textAlign: 'right' }}>{PAGINAS[id] ?? '00'}</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="eb-bloco" style={{ marginTop: 22, padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Como usar este e-book</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            ['📖', 'Para estudar', 'Leia uma parte por dia, com a Bíblia aberta. Sublinhe as palavras que se repetem.'],
            ['👥', 'Em grupo', 'Use as caixas “Para refletir” como roteiro de conversa no pequeno grupo.'],
            ['🎤', 'Para pregar', 'O esboço das Partes 04 a 06 já está pronto, com transições e aplicações.'],
            ['🙌', 'Para evangelizar', 'A Parte 08 traz um roteiro de conversa, respostas a objeções e ideias para as redes.'],
          ].map(([e, t, d]) => (
            <div key={t} style={{ padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: 14.5, fontWeight: 900, color: '#fff' }}>{e} {t}</div>
              <div style={{ fontSize: 13, color: SUAVE, lineHeight: 1.5, marginTop: 3 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pergunta-gancho ──────────────────────────────────────────────────
export function BlocoPergunta({ pergunta }: { pergunta: string }) {
  return (
    <div className="eb-bloco" style={{ padding: '26px 28px', borderRadius: 20, background: `linear-gradient(135deg, ${a(ROXO, 0.22)}, ${a(AZUL, 0.1)})`, border: `1px solid ${a(ROXO, 0.5)}` }}>
      <div style={{ ...kicker(ROXO), marginBottom: 10 }}>❓ Pergunte, olhando nos olhos</div>
      <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.35, color: '#fff' }}>“{pergunta}”</div>
      <div style={{ fontSize: 13.5, color: SUAVE, marginTop: 12 }}>⏸️ Faça uma pausa. Deixe a pergunta tocar o coração e ouça a resposta antes de abrir o texto.</div>
    </div>
  );
}

// ─── Parte 8 (estrutura comum): conversa, objeções, cidade e redes ────
export function Evangelizando({ passos, objecoes, presencial, online, nota }: {
  passos: [string, string][]; objecoes: [string, string][]; presencial: string[]; online: string[]; nota?: ReactNode;
}) {
  const cores = [ROXO, OURO, CIANO, VERDE, ROSA];
  return (
    <>
      <H3 cor={AZUL}>Uma conversa em cinco passos</H3>
      <div className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
        {passos.map(([t, d], i) => (
          <div key={t} style={{ padding: '12px 12px', borderRadius: 14, background: a(cores[i], 0.1), border: `1px solid ${a(cores[i], 0.45)}`, borderTop: `4px solid ${cores[i]}` }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: cores[i], lineHeight: 1 }}>{i + 1}</div>
            <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', marginTop: 4 }}>{t}</div>
            <div style={{ fontSize: 12, color: SUAVE, lineHeight: 1.45, marginTop: 4 }}>{d}</div>
          </div>
        ))}
      </div>
      <H3 cor={AZUL}>Quando surgirem objeções</H3>
      <div style={{ display: 'grid', gap: 8 }}>
        {objecoes.map(([o, r]) => (
          <div key={o} className="eb-bloco" style={{ padding: '12px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontSize: 14.5, fontWeight: 900, color: ROSA }}>{o}</div>
            <div style={{ fontSize: 14, color: TEXTO, lineHeight: 1.6, marginTop: 4 }}>{r}</div>
          </div>
        ))}
      </div>
      <H3 cor={AZUL}>Na cidade e nas redes</H3>
      <div className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {([['🏙️ Presencial', LARANJA, presencial], ['📱 Online', CIANO, online]] as [string, string, string[]][]).map(([t, cor, itens]) => (
          <div key={t} style={{ padding: '14px 16px', borderRadius: 14, background: a(cor, 0.08), border: `1px solid ${a(cor, 0.4)}` }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: cor }}>{t}</div>
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13.5, color: TEXTO, lineHeight: 1.55 }}>
              {itens.map(x => <li key={x} style={{ marginBottom: 4 }}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <Caixa tipo="atencao">
        Evangelizar é anunciar; converter é obra de Deus. A sua parte é ser fiel ao texto e amável com a pessoa. O Espírito é quem abre os olhos — e Ele usa a Palavra para isso.{nota}
      </Caixa>
    </>
  );
}

// ─── Parte 9 (estrutura comum): apelo, oração, fixar, grupo e desafio ─
export function Convite({ apelo, texto, oracao, fixar, grupo, desafio }: {
  apelo: string; texto: ReactNode; oracao: string; fixar: string[]; grupo: string; desafio: string;
}) {
  return (
    <>
      <div className="eb-bloco" style={{ padding: '20px 24px', borderRadius: 18, background: a(VERDE, 0.1), border: `1px solid ${a(VERDE, 0.45)}` }}>
        <div style={kicker(VERDE)}>🙏 Apelo evangelístico</div>
        <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', lineHeight: 1.5, marginTop: 8 }}>{apelo}</div>
      </div>
      <P capitular>{texto}</P>
      <div className="eb-bloco" style={{ padding: '18px 24px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.4)}` }}>
        <div style={kicker(OURO)}>Uma oração para quem deseja receber Jesus</div>
        <p style={{ fontSize: 16, fontStyle: 'italic', color: '#fff', lineHeight: 1.75, margin: '10px 0 0' }}>{oracao}</p>
        <p style={{ fontSize: 13, color: CINZA, margin: '10px 0 0' }}>A oração não salva por si mesma; quem salva é Cristo, recebido pela fé. Se você orou assim com sinceridade, procure uma igreja local fiel à Bíblia e conte a alguém o que Deus fez.</p>
      </div>
      <H3 cor={OURO}>🧠 Para fixar</H3>
      <div className="eb-bloco" style={{ display: 'grid', gap: 7 }}>
        {fixar.map((f, i) => (
          <div key={f} style={{ display: 'flex', gap: 12, alignItems: 'baseline', padding: '9px 14px', borderRadius: 12, background: a(OURO, 0.06), border: `1px solid ${a(OURO, 0.2)}` }}>
            <span style={{ width: 22, height: 22, flexShrink: 0, borderRadius: 6, border: `2px solid ${OURO}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: OURO, fontWeight: 900, fontSize: 12 }}>{i + 1}</span>
            <span style={{ fontSize: 14.5, color: '#fff', lineHeight: 1.5 }}>{f}</span>
          </div>
        ))}
      </div>
      <Caixa tipo="refletir" titulo="👥 Perguntas para o pequeno grupo">{grupo}</Caixa>
      <Caixa tipo="aplicacao" titulo="✅ Desafio da semana">{desafio}</Caixa>
    </>
  );
}

// ─── Referências ──────────────────────────────────────────────────────
export function Referencias({ ids, notas }: { ids: string[]; notas: { n: number; id: string; texto: string }[] }) {
  const refs = ids.map(id => REF_POR_ID[id]).filter(Boolean).sort((x, y) => x.abnt.localeCompare(y.abnt, 'pt'));
  return (
    <section id="referencias" className="eb-pg">
      <Marca id="referencias" />
      <Kicker cor={CINZA}>Notas e referências</Kicker>
      <h2 style={{ margin: '0 0 16px', fontSize: 30, fontWeight: 900, color: '#fff' }}>Para aprofundar</h2>
      <div className="eb-bloco" style={{ padding: '14px 18px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Notas</Kicker>
        {notas.map(n => (
          <p key={n.n} style={{ display: 'flex', gap: 10, margin: '0 0 6px', fontSize: 13.5, lineHeight: 1.6, color: TEXTO }}>
            <b style={{ color: OURO, minWidth: 18 }}>{n.n}.</b>
            <span>{n.texto} <span style={{ color: CINZA }}>({REF_POR_ID[n.id]?.autor ?? n.id})</span></span>
          </p>
        ))}
      </div>
      <div className="eb-bloco" style={{ marginTop: 14, padding: '14px 18px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Referências (ABNT)</Kicker>
        {refs.map(r => (
          <p key={r.id} style={{ fontSize: 13.5, lineHeight: 1.6, color: TEXTO, margin: '0 0 8px', paddingLeft: 18, textIndent: -18, wordBreak: 'break-word' }}>
            {r.abnt} <b style={{ color: '#fff' }}>{r.titulo}</b>{r.resto}
          </p>
        ))}
      </div>
    </section>
  );
}

// ─── Créditos ─────────────────────────────────────────────────────────
export function SobreAutor({ ficha }: { ficha: [string, string][] }) {
  const Pr = PROFESSOR;
  return (
    <section id="autor" className="eb-pg">
      <Marca id="autor" />
      <Kicker cor={OURO}>Créditos · elaboração e pesquisa</Kicker>
      <div className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: '44mm 1fr', gap: 20, alignItems: 'center', padding: '22px 24px', borderRadius: 22, background: `radial-gradient(ellipse 60% 90% at 0% 0%, ${a(OURO, 0.16)}, transparent 60%), linear-gradient(135deg, ${a(CIANO, 0.08)}, rgba(8,14,34,0.95) 65%)`, border: `1px solid ${a(OURO, 0.4)}` }}>
        <div style={{ width: '44mm', height: '44mm', borderRadius: '50%', padding: 4, background: `conic-gradient(${OURO}, ${ROSA}, ${ROXO}, ${CIANO}, ${VERDE}, ${OURO})` }}>
          <img src={Pr.foto} alt={Pr.nome} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block', border: `3px solid ${BG}` }} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>{Pr.nome}</h2>
          <div style={{ ...kicker(OURO, 11.5), marginTop: 6 }}>{Pr.titulo}</div>
          <p style={{ ...corpo, fontSize: 14.5, marginTop: 12, marginBottom: 0 }}>{Pr.resumo}</p>
        </div>
      </div>
      <div className="eb-bloco" style={{ marginTop: 14, padding: '16px 18px', borderRadius: 18, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Ficha da obra</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: '40mm 1fr', rowGap: 6, columnGap: 14 }}>
          {ficha.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <span style={{ ...kicker(CINZA, 10.5), paddingTop: 3 }}>{k}</span>
              <span style={{ fontSize: 14, color: '#fff', lineHeight: 1.5 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: CINZA, marginTop: 12, marginBottom: 0 }}>Contato: {Pr.contato} · Material de estudo para uso pessoal e eclesiástico. Compartilhe gratuitamente.</p>
      </div>
      <div className="eb-bloco" style={{ marginTop: 14, padding: '16px 20px', borderRadius: 18, textAlign: 'center', background: `linear-gradient(135deg, ${a(OURO, 0.16)}, ${a(CIANO, 0.08)})`, border: `1px solid ${a(OURO, 0.4)}` }}>
        <div style={{ fontSize: 16, fontWeight: 900, color: '#fff' }}>Continue a formação em evangelismo</div>
        <div style={{ fontSize: 14, color: SUAVE, marginTop: 4 }}>Teoria, mensagem, prática diária, cidade e redes, conversas e as 39 perícopes de João.</div>
        <div style={{ fontSize: 14, fontWeight: 800, color: OURO, marginTop: 8 }}>👉 bibliavisual.fabionmiranda.com/evangelismo</div>
      </div>
    </section>
  );
}
