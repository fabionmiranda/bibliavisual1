import type { CSSProperties, ReactNode } from 'react';
import { CSS_GRAFICOS, InfograficoCaso, FERRAMENTAS } from '../components/GregoAula01Graficos';
import { Pal, TextoOriginal, Explica, GlosaProvider } from '../components/OriginalKit';
import { MOTIVOS_GREGO, EQUILIBRIO_GREGO, NOTAS_GREGO } from '../components/MotivosEstudo';
import { CASOS, TEXTO, REFERENCIAS, CORES } from './GregoAula01Page';
import { PROFESSOR } from '../data/professor';

/* E-book da Aula 01 de Grego (versão para impressão / PDF em A4).
   Mesmo conteúdo da página da aula, com todos os casos abertos, em sequência.
   O PDF publicado em /ebooks/ebook-aula-01-grego.pdf é gerado a partir desta rota
   (Chrome: imprimir → salvar como PDF, A4, sem cabeçalho/rodapé, com gráficos de fundo). */

const BG = '#060d1f';
const AZUL = '#60a5fa';
const OURO = '#fbbf24';
const VERDE = '#34d399';
const CINZA = '#94a3b8';

const T = ({ t, cor = '#93c5fd' }: { t: string; cor?: string }) => <TextoOriginal t={t} trCor={cor} />;
const mono = (c: string, size = 11.5): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: size, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c });
const txt: CSSProperties = { margin: 0, fontSize: 15.5, lineHeight: 1.7, color: 'rgba(230,238,255,0.92)' };

const CSS = `
  @page { size: A4; margin: 14mm 0 14mm; }
  @page :first { margin: 0; }
  html, body { background: ${BG} !important; }
  /* só o e-book: oculta marca d'água (foto de fundo) e botões flutuantes do site */
  #root > *:not(.eb) { display: none !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .eb { width: 210mm; margin: 0 auto; color: rgba(255,255,255,0.92); }
  .eb-pg { padding: 0 15mm; break-before: page; }
  .eb-capa { break-before: auto; }
  .eb-bloco { break-inside: avoid; }
  .eb h2, .eb h3 { break-after: avoid; }
  .eb figure { break-inside: avoid; }
  .eb figcaption, .eb-rot { break-after: avoid; }
  .eb-sup { color: ${OURO}; font-weight: 800; text-decoration: none; margin-left: 2px; }
  .eb a { color: inherit; }
  @media screen {
    body { padding: 24px 0; }
    .eb-pg { padding-top: 14mm; padding-bottom: 14mm; margin-bottom: 18px; border-bottom: 1px dashed rgba(255,255,255,0.15); }
    .eb-capa { padding: 0; }
  }
`;

function Kicker({ cor, children }: { cor: string; children: ReactNode }) {
  return <div style={{ ...mono(cor, 12), marginBottom: 8 }}>{children}</div>;
}

function TituloParte({ n, cor, titulo, sub }: { n: string; cor: string; titulo: ReactNode; sub?: ReactNode }) {
  return (
    <div className="eb-bloco" style={{ position: 'relative', padding: '22px 24px', borderRadius: 22, marginBottom: 22, overflow: 'hidden', background: `linear-gradient(135deg, ${cor}2e, rgba(8,14,34,0.9) 70%)`, border: `1px solid ${cor}55` }}>
      <span aria-hidden style={{ position: 'absolute', right: 18, top: -14, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 110, color: cor, opacity: 0.14, lineHeight: 1 }}>{n}</span>
      <Kicker cor={cor}>Parte {n}</Kicker>
      <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: '85%' }}>{titulo}</h2>
      {sub && <p style={{ ...txt, marginTop: 10, maxWidth: '88%' }}>{sub}</p>}
    </div>
  );
}

/* ─── Marcadores de página (para o sumário) ─────────────────────────
   Texto invisível que o gerador do PDF procura para saber em que página cai cada seção.
   Os números chegam pela URL (?pg=parte-1:3,caso-1:7,…) na segunda passada. */
const PAGINAS: Record<string, string> = (() => {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search).get('pg') ?? '';
  return Object.fromEntries(q.split(',').filter(Boolean).map(x => x.split(':') as [string, string]));
})();
const Marca = ({ id }: { id: string }) => (
  <span aria-hidden style={{ display: 'block', height: 0, fontSize: 4, lineHeight: 0, color: BG, overflow: 'visible' }}>{`@@${id}@@`}</span>
);

/* ─── Capa ─────────────────────────────────────────────────────────── */
function Capa() {
  const textura = CASOS.map(c => TEXTO[c.ref]?.completo ?? '').join('   ·   ');
  return (
    <section className="eb-capa" style={{ position: 'relative', height: '297mm', overflow: 'hidden', background: `radial-gradient(circle at 50% 34%, ${AZUL}38, transparent 42%), radial-gradient(ellipse 70% 40% at 0% 100%, ${OURO}24, transparent 60%), radial-gradient(ellipse 60% 40% at 100% 0%, #c084fc22, transparent 60%), linear-gradient(175deg, #071433, ${BG} 75%)` }}>
      {/* textura: o texto grego dos cinco versículos */}
      <div aria-hidden lang="grc" style={{ position: 'absolute', inset: '-10mm', transform: 'rotate(-8deg)', fontFamily: 'var(--font-garamond)', fontSize: 19, lineHeight: 2.1, color: '#93c5fd', opacity: 0.07, textAlign: 'justify', wordSpacing: 6 }}>
        {Array.from({ length: 9 }, () => textura).join('   ·   ')}
      </div>
      {/* moldura */}
      <div aria-hidden style={{ position: 'absolute', inset: '8mm', border: `1px solid ${OURO}55`, borderRadius: 18 }} />
      <div aria-hidden style={{ position: 'absolute', inset: '10mm', border: `1px solid ${OURO}22`, borderRadius: 14 }} />

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '17mm', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={mono('#fff', 11.5)}>BíbliaVisual · Teologia Exegética</span>
        <span style={{ ...mono('#0a0f1e', 11.5), background: OURO, padding: '5px 12px', borderRadius: 8 }}>E-book · Aula 01</span>
      </div>

      {/* selo central */}
      <div style={{ position: 'absolute', left: '50%', top: '36mm', transform: 'translateX(-50%)', width: '112mm', height: '112mm' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px solid ${AZUL}40`, background: `radial-gradient(circle, ${AZUL}26, transparent 68%)` }} />
        <div aria-hidden style={{ position: 'absolute', inset: '9mm', borderRadius: '50%', border: `2px solid ${OURO}70`, boxShadow: `0 0 60px ${OURO}30, inset 0 0 40px ${AZUL}30` }} />
        <div aria-hidden style={{ position: 'absolute', inset: '15mm', borderRadius: '50%', border: `1px dashed ${AZUL}70` }} />
        {CORES.map((c, i) => {
          const a = (-90 + i * 72) * Math.PI / 180;
          return <span key={c} aria-hidden style={{ position: 'absolute', left: `calc(50% + ${(Math.cos(a) * 52).toFixed(2)}mm - 4.5mm)`, top: `calc(50% + ${(Math.sin(a) * 52).toFixed(2)}mm - 4.5mm)`, width: '9mm', height: '9mm', borderRadius: '50%', background: c, boxShadow: `0 0 18px ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 12, color: '#0a0f1e' }}>{String(i + 1).padStart(2, '0')}</span>;
        })}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span lang="grc" style={{ fontFamily: 'var(--font-garamond)', fontSize: 92, lineHeight: 1, color: '#fff', textShadow: `0 0 30px ${AZUL}, 0 0 60px ${AZUL}80` }}>λόγος</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 17, fontWeight: 700, color: '#93c5fd', marginTop: 6 }}>lógos</span>
          <span style={{ fontSize: 15, fontStyle: 'italic', color: '#a7f3d0', marginTop: 2 }}>Verbo / Palavra · Jo 1.1</span>
        </div>
      </div>

      {/* título */}
      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '160mm', textAlign: 'center' }}>
        <div style={{ ...mono(OURO, 13), marginBottom: 12 }}>Grego Bíblico · Nível 1 · Por que estudar grego?</div>
        <h1 style={{ margin: 0, fontSize: 44, fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em', color: '#fff' }}>
          Todos leem o mesmo versículo.<br /><span style={{ color: AZUL }}>Nem todos enxergam o mesmo.</span>
        </h1>
        <p style={{ ...txt, fontSize: 16.5, margin: '16px auto 0', maxWidth: '150mm' }}>
          Dez motivos para estudar o grego do Novo Testamento e cinco versículos em que o original muda o que você enxerga.
        </p>
      </div>

      {/* crédito */}
      <div style={{ position: 'absolute', left: '17mm', right: '17mm', bottom: '47mm', textAlign: 'center' }}>
        <div style={{ ...mono(CINZA, 10.5), marginBottom: 4 }}>Elaboração e pesquisa</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>Prof. Dr. Fabio N. Miranda</div>
      </div>
      {/* os cinco casos */}
      <div style={{ position: 'absolute', left: '17mm', right: '17mm', bottom: '20mm', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 7 }}>
        {CASOS.map((c, i) => (
          <div key={c.ref} style={{ padding: '9px 9px 11px', borderRadius: 12, background: `linear-gradient(160deg, ${CORES[i]}30, rgba(8,14,34,0.85))`, border: `1px solid ${CORES[i]}70` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 15, color: CORES[i] }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: 13 }}>{FERRAMENTAS[i]?.ic}</span>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff', marginTop: 3 }}>{c.ref}</div>
            <div style={{ fontSize: 10.5, color: 'rgba(230,238,255,0.72)', marginTop: 2, lineHeight: 1.3 }}>{FERRAMENTAS[i]?.t}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Sumário e como ler ───────────────────────────────────────────── */
function Sumario() {
  const itens: [string, string, string, string][] = [
    ['01', 'Por que estudar o grego bíblico, e não só as traduções?', 'parte-1', AZUL],
    ['02', 'O que cada um enxerga: cinco versículos, dois leitores', 'parte-2', VERDE],
    ...CASOS.map((c, i) => [`2.${i + 1}`, `${c.ref} · ${FERRAMENTAS[i]?.t ?? ''}`, `caso-${i + 1}`, CORES[i]] as [string, string, string, string]),
    ['03', 'Síntese da aula', 'sintese', OURO],
    ['', 'Referências', 'referencias', CINZA],
    ['', 'Notas de rodapé', 'notas', CINZA],
    ['', 'Créditos · elaboração e pesquisa', 'autor', OURO],
  ];
  return (
    <section className="eb-pg">
      <Kicker cor={AZUL}>Sumário</Kicker>
      <h2 style={{ margin: '0 0 18px', fontSize: 32, fontWeight: 900, color: '#fff' }}>O que você vai estudar</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {itens.map(([n, t, id, c]) => {
          const sub = n.includes('.');
          return (
            <li key={t}>
              <a href={`#${id}`} style={{ display: 'flex', gap: 12, alignItems: 'baseline', textDecoration: 'none', padding: sub ? '6px 14px 6px 46px' : '11px 14px', borderRadius: 12, background: sub ? 'transparent' : `${c}14`, border: sub ? 'none' : `1px solid ${c}40` }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: sub ? 14 : 18, color: c, minWidth: 30 }}>{n}</span>
                <span style={{ fontSize: sub ? 15 : 17, fontWeight: sub ? 600 : 800, color: sub ? 'rgba(230,238,255,0.85)' : '#fff' }}>{t}</span>
                <span aria-hidden style={{ flex: 1, borderBottom: `2px dotted ${c}55`, transform: 'translateY(-4px)', minWidth: 20 }} />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: sub ? 15 : 17, color: c, minWidth: 30, textAlign: 'right' }}>{PAGINAS[id] ?? '00'}</span>
              </a>
            </li>
          );
        })}
      </ol>

      <div className="eb-bloco" style={{ marginTop: 26, padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Como ler cada palavra grega</Kicker>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div style={{ padding: '10px 18px', borderRadius: 14, background: 'rgba(0,0,0,0.3)' }}><Pal t="λόγος" size={40} /></div>
          <ol style={{ margin: 0, paddingLeft: 18, ...txt, fontSize: 15 }}>
            <li>1ª linha: a palavra em <b style={{ color: '#fff' }}>grego</b> (Nestle-Aland 28).</li>
            <li>2ª linha: a <b style={{ color: '#93c5fd' }}>transliteração</b>, para você pronunciar.</li>
            <li>3ª linha: a <b style={{ color: '#a7f3d0' }}>tradução em português</b> (ARA).</li>
          </ol>
        </div>
      </div>

      <div className="eb-bloco" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.35)' }}>
          <div style={mono(VERDE)}>💡 Em palavras simples</div>
          <p style={{ ...txt, fontSize: 14.5, marginTop: 6 }}>Explica cada caso numa linguagem acessível, para qualquer leitor.</p>
        </div>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.35)' }}>
          <div style={mono(AZUL)}>📖 Fundamento exegético</div>
          <p style={{ ...txt, fontSize: 14.5, marginTop: 6 }}>Mostra a gramática e as fontes que sustentam a explicação.</p>
        </div>
      </div>
    </section>
  );
}

/* ─── Parte 1 · Motivos ────────────────────────────────────────────── */
function Motivos() {
  return (
    <section id="parte-1" className="eb-pg">
      <Marca id="parte-1" />
      <TituloParte n="01" cor={AZUL} titulo="Por que estudar o grego bíblico, e não só as traduções?"
        sub="Com base em Andrew Naselli (Como entender e aplicar o Novo Testamento) e em outros exegetas: os motivos e os benefícios de ler o Novo Testamento na língua em que foi escrito." />
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {MOTIVOS_GREGO.map((m, i) => (
          <li key={m.t} className="eb-bloco" style={{ padding: '14px 15px', borderRadius: 16, background: `linear-gradient(155deg, ${m.c}22, rgba(8,14,34,0.95) 60%)`, border: `1px solid ${m.c}55` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: `${m.c}26`, border: `1px solid ${m.c}70` }}>{m.ic}</span>
              <span style={{ fontSize: 15.5, fontWeight: 900, color: '#fff', lineHeight: 1.25, flex: 1 }}>{m.t}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: m.c }}>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <p style={{ ...txt, fontSize: 13.5, lineHeight: 1.6 }}>
              <T t={m.d} cor={m.c} />
              <sup>{m.n.map((n, k) => <a key={n} href={`#mot-${n}`} className="eb-sup" style={{ color: m.c }}>{n}{k < m.n.length - 1 ? ',' : ''}</a>)}</sup>
            </p>
          </li>
        ))}
      </ol>
      <div className="eb-bloco" style={{ marginTop: 12, padding: '14px 16px', borderRadius: 16, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.4)', display: 'flex', gap: 12 }}>
        <span aria-hidden style={{ fontSize: 22 }}>⚖️</span>
        <p style={{ ...txt, fontSize: 14.5 }}>
          <b style={{ color: VERDE }}>Um equilíbrio necessário: </b><T t={EQUILIBRIO_GREGO.t} cor={VERDE} />
          <sup>{EQUILIBRIO_GREGO.n.map((n, k) => <a key={k} href={`#mot-${n}`} className="eb-sup" style={{ color: VERDE }}>{n}{k < EQUILIBRIO_GREGO.n.length - 1 ? ',' : ''}</a>)}</sup>
        </p>
      </div>
    </section>
  );
}

/* ─── Parte 2 · Abertura ───────────────────────────────────────────── */
function AberturaCasos() {
  return (
    <section id="parte-2" className="eb-pg">
      <Marca id="parte-2" />
      <TituloParte n="02" cor={VERDE} titulo={<>Todos leem o mesmo versículo.<br /><span style={{ color: AZUL }}>Nem todos enxergam o mesmo.</span></>}
        sub={<>Duas pessoas abrem João 1.1. Uma lê a tradução e vê uma palavra. A outra lê o grego e vê um território inteiro. A diferença entre elas não é inteligência. <b style={{ color: '#fff' }}>É saber onde olhar.</b></>} />
      <Kicker cor={VERDE}>Mapa da aula · a ferramenta que cada caso ensina</Kicker>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {CASOS.map((c, i) => (
          <a key={c.ref} href={`#caso-${i + 1}`} className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: '54px 1fr', gap: 14, alignItems: 'center', textDecoration: 'none', padding: '12px 16px', borderRadius: 16, background: `linear-gradient(120deg, ${CORES[i]}20, rgba(8,14,34,0.9) 70%)`, border: `1px solid ${CORES[i]}55` }}>
            <span style={{ width: 54, height: 54, borderRadius: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: `${CORES[i]}26`, border: `1px solid ${CORES[i]}80` }}>
              <span style={{ fontSize: 18 }}>{FERRAMENTAS[i]?.ic}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 13, color: CORES[i] }}>{String(i + 1).padStart(2, '0')}</span>
            </span>
            <span>
              <span style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
                <b style={{ fontSize: 18, color: '#fff' }}>{c.ref}</b>
                <span style={mono(CORES[i])}>{FERRAMENTAS[i]?.t}</span>
              </span>
              <span style={{ display: 'block', fontSize: 14, color: 'rgba(230,238,255,0.78)', marginTop: 4 }}>💭 {c.impressao}</span>
            </span>
          </a>
        ))}
      </div>
      <p style={{ ...txt, fontSize: 14.5, marginTop: 16, color: 'rgba(230,238,255,0.75)' }}>
        Em cada caso você verá: o que o leitor da tradução percebe, o que o leitor do grego enxerga, a explicação em palavras simples e com fundamento exegético, os infográficos, a diferença prática e as notas dos comentaristas.
      </p>
    </section>
  );
}

/* ─── Casos ────────────────────────────────────────────────────────── */
function Caso({ i }: { i: number }) {
  const c = CASOS[i];
  const cor = CORES[i] ?? AZUL;
  const n1 = i * 2 + 1, n2 = i * 2 + 2;
  const sup = (n: number) => <sup><a href={`#nota-${n}`} className="eb-sup">{n}</a></sup>;
  return (
    <section id={`caso-${i + 1}`} className="eb-pg">
      <Marca id={`caso-${i + 1}`} />
      <div className="eb-bloco" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderRadius: 20, marginBottom: 14, background: `linear-gradient(120deg, ${cor}33, rgba(8,14,34,0.9) 75%)`, border: `1px solid ${cor}66` }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 46, color: cor, lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</span>
        <div>
          <div style={mono(cor)}>Caso {String(i + 1).padStart(2, '0')} de {String(CASOS.length).padStart(2, '0')} · {FERRAMENTAS[i]?.ic} {FERRAMENTAS[i]?.t}</div>
          <h2 style={{ margin: '2px 0 0', fontSize: 32, fontWeight: 900, color: '#fff' }}>{c.ref}</h2>
        </div>
      </div>

      <div className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 12 }}>
        <div style={{ padding: '16px 18px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ ...mono(CINZA), marginBottom: 10 }}>Quem lê só a tradução</div>
          <p style={{ ...txt, fontSize: 17, color: '#fff', fontStyle: 'italic', marginBottom: 12 }}>{c.traducao}</p>
          <div style={{ display: 'flex', gap: 8, padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
            <span aria-hidden>💭</span><p style={{ ...txt, fontSize: 14.5, color: CINZA }}>{c.impressao}</p>
          </div>
        </div>
        <div style={{ position: 'relative', padding: '16px 18px', borderRadius: 18, background: `linear-gradient(150deg, ${cor}1f, rgba(8,14,34,0.96) 65%)`, border: `1px solid ${cor}55` }}>
          <div style={{ ...mono(cor), marginBottom: 10 }}>Quem lê o original</div>
          <span style={{ position: 'absolute', top: 14, right: 14, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6, color: '#0a0f1e', background: cor }}>NA28</span>
          <Pal t={c.original} size={32} destaques={TEXTO[c.ref]?.destaques ?? []} corDestaque={cor} />
        </div>
      </div>

      {TEXTO[c.ref] && (
        <div className="eb-bloco" style={{ marginTop: 12, padding: '12px 16px', borderRadius: 14, background: 'rgba(0,0,0,0.3)', border: `1px solid ${cor}30` }}>
          <div style={{ ...mono(CINZA, 11), marginBottom: 8 }}>Versículo completo · Nestle-Aland 28</div>
          <Pal t={TEXTO[c.ref].completo} size={21} destaques={TEXTO[c.ref].destaques} corDestaque={cor} cor="rgba(240,245,255,0.92)" />
        </div>
      )}

      <div className="eb-bloco"><Explica simples={c.simples} fundamento={<><T t={c.explic} />{sup(n1)}</>} /></div>

      <div style={{ marginTop: 8 }}><InfograficoCaso i={i} /></div>

      <div className="eb-bloco" style={{ marginTop: 14, padding: '14px 18px', borderRadius: 16, background: `linear-gradient(120deg, ${VERDE}1c, rgba(8,14,34,0.9) 70%)`, borderLeft: `5px solid ${VERDE}` }}>
        <div style={{ ...mono(VERDE), marginBottom: 6 }}>A diferença</div>
        <p style={{ ...txt, fontSize: 17, color: '#fff', fontWeight: 600 }}>{c.diferenca}{sup(n2)}</p>
      </div>

      <div style={{ marginTop: 14 }}>
        <div className="eb-rot" style={{ ...mono(OURO), marginBottom: 8 }}>Notas · comentaristas</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {c.notas.map((n, k) => (
            <div key={k} id={`nota-${i * 2 + k + 1}`} className="eb-bloco" style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: `1px solid ${OURO}30` }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 8, flexWrap: 'wrap' }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 12.5, color: '#0a0f1e', background: OURO }}>{i * 2 + k + 1}</span>
                <b style={{ fontSize: 16, color: '#fff' }}>{n.autor}</b>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: CINZA }}>({n.cit})</span>
              </div>
              <div style={{ ...mono(AZUL, 10.5), marginBottom: 3 }}>Interpretação</div>
              <p style={{ ...txt, fontSize: 13.5, lineHeight: 1.6, marginBottom: 8 }}><T t={n.interp} /></p>
              <div style={{ ...mono(VERDE, 10.5), marginBottom: 3 }}>Aplicação</div>
              <p style={{ ...txt, fontSize: 13.5, lineHeight: 1.6 }}><T t={n.aplic} /></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Síntese ──────────────────────────────────────────────────────── */
function Sintese() {
  return (
    <section id="sintese" className="eb-pg">
      <Marca id="sintese" />
      <TituloParte n="03" cor={OURO} titulo="Síntese da aula" sub="Cinco versículos, cinco ferramentas. Revise o que muda quando você lê o grego." />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {CASOS.map((c, i) => (
          <div key={c.ref} className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: '150px 1fr', borderRadius: 16, overflow: 'hidden', border: `1px solid ${CORES[i]}55` }}>
            <div style={{ padding: '9px 14px', background: `${CORES[i]}26` }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 20, color: CORES[i] }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ fontWeight: 900, fontSize: 15.5, color: '#fff' }}>{c.ref}</div>
              <div style={{ fontSize: 12, color: 'rgba(230,238,255,0.78)', marginTop: 4 }}>{FERRAMENTAS[i]?.ic} {FERRAMENTAS[i]?.t}</div>
            </div>
            <div style={{ padding: '9px 16px', background: 'rgba(8,14,34,0.7)' }}>
              <div style={{ marginBottom: 6 }}><Pal t={c.original} size={19} destaques={TEXTO[c.ref]?.destaques ?? []} corDestaque={CORES[i]} /></div>
              <p style={{ ...txt, fontSize: 13.5, lineHeight: 1.55 }}><b style={{ color: VERDE }}>A diferença: </b>{c.diferenca}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="eb-bloco" style={{ marginTop: 12, padding: '12px 20px', borderRadius: 18, textAlign: 'center', background: `radial-gradient(ellipse at 50% 0%, ${AZUL}30, rgba(8,14,34,0.9) 70%)`, border: `1px solid ${AZUL}55` }}>
        <div style={{ ...mono(AZUL), marginBottom: 6 }}>Próxima aula</div>
        <p style={{ ...txt, fontSize: 18, color: '#fff', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Pal t="λόγος" size="1.2em" cor={AZUL} trCor={AZUL} /> Toda tradução é uma escolha
        </p>
      </div>
    </section>
  );
}

/* ─── Referências e notas ──────────────────────────────────────────── */
function Referencias() {
  const item: CSSProperties = { fontSize: 12.5, lineHeight: 1.55, color: 'rgba(230,238,255,0.84)', overflowWrap: 'anywhere' };
  return (
    <section id="referencias" className="eb-pg">
      <Marca id="referencias" />
      <Kicker cor={OURO}>Referências · ABNT NBR 6023</Kicker>
      <h2 style={{ margin: '0 0 12px', fontSize: 26, fontWeight: 900, color: '#fff' }}>Obras citadas nos casos</h2>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {REFERENCIAS.map(r => <li key={r} style={{ ...item, paddingLeft: 12, borderLeft: `2px solid ${OURO}50` }}>{r}</li>)}
      </ul>

      <Marca id="notas" />
      <div id="notas" style={{ ...mono(AZUL, 12), margin: '24px 0 8px', breakAfter: 'avoid' }}>Notas de rodapé · Parte 01 (motivos)</div>
      <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {NOTAS_GREGO.map((n, i) => (
          <li key={i} id={`mot-${i + 1}`} className="eb-bloco" style={{ display: 'flex', gap: 10 }}>
            <span style={{ flexShrink: 0, minWidth: 20, fontWeight: 900, color: AZUL, fontSize: 12.5 }}>{i + 1}</span>
            <span style={item}>{n}</span>
          </li>
        ))}
      </ol>
      <p style={{ marginTop: 22, fontSize: 12, color: CINZA, textAlign: 'center' }}>
        Texto grego: Nestle-Aland, Novum Testamentum Graece, 28. ed. · Tradução: Almeida Revista e Atualizada · BíbliaVisual · Teologia Exegética · Grego Bíblico · Nível 1 · Aula 01
      </p>
    </section>
  );
}

/* ─── Créditos: elaboração e pesquisa ──────────────────────────────── */
function SobreAutor() {
  const P = PROFESSOR;
  const ficha: [string, string][] = [
    ['Obra', 'Aula 01 · Por que estudar grego? Todos leem o mesmo versículo, nem todos enxergam o mesmo'],
    ['Série', 'Teologia Exegética · Grego Bíblico · Nível 1'],
    ['Elaboração e pesquisa', 'Prof. Dr. Fabio N. Miranda'],
    ['Texto grego', 'Nestle-Aland, Novum Testamentum Graece, 28. ed.'],
    ['Tradução', 'Almeida Revista e Atualizada (ARA)'],
    ['Projeto', 'Bíblia Visual Expositiva · bibliavisual.fabionmiranda.com'],
  ];
  return (
    <section id="autor" className="eb-pg">
      <Marca id="autor" />
      <Kicker cor={OURO}>Créditos · elaboração e pesquisa</Kicker>
      <div className="eb-bloco" style={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: '44mm 1fr', gap: 20, alignItems: 'center', padding: '22px 24px', borderRadius: 22, background: `radial-gradient(ellipse 60% 90% at 0% 0%, ${AZUL}30, transparent 60%), linear-gradient(135deg, ${OURO}18, rgba(8,14,34,0.95) 65%)`, border: `1px solid ${OURO}60` }}>
        <div style={{ width: '44mm', height: '44mm', borderRadius: '50%', padding: 4, background: `conic-gradient(${AZUL}, ${VERDE}, ${OURO}, #c084fc, ${AZUL})`, boxShadow: `0 0 30px ${AZUL}50` }}>
          <img src={P.foto} alt={P.nome} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block', border: `3px solid ${BG}` }} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>{P.nome}</h2>
          <div style={{ ...mono(OURO, 12), marginTop: 6 }}>{P.titulo}</div>
          <p style={{ ...txt, fontSize: 15, marginTop: 12 }}>{P.resumo}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
        <div className="eb-bloco" style={{ padding: '16px 18px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${AZUL}45` }}>
          <Kicker cor={AZUL}>Formação acadêmica</Kicker>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, position: 'relative' }}>
            {P.formacao.map((f, i) => (
              <li key={f.grau + f.area} style={{ position: 'relative', paddingLeft: 22, paddingBottom: i < P.formacao.length - 1 ? 12 : 0 }}>
                <span aria-hidden style={{ position: 'absolute', left: 0, top: 5, width: 11, height: 11, borderRadius: '50%', background: [OURO, AZUL, VERDE, '#c084fc'][i % 4] }} />
                {i < P.formacao.length - 1 && <span aria-hidden style={{ position: 'absolute', left: 5, top: 17, bottom: 0, width: 1, background: 'rgba(255,255,255,0.18)' }} />}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700, color: CINZA }}>{f.periodo}</div>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: '#fff' }}>{f.grau} <span style={{ fontWeight: 600, color: 'rgba(230,238,255,0.8)' }}>· {f.area}</span></div>
              </li>
            ))}
          </ol>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="eb-bloco" style={{ padding: '16px 18px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${VERDE}45` }}>
            <Kicker cor={VERDE}>Atuação</Kicker>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, ...txt, fontSize: 14.5 }}>{P.atuacao.map(a => <li key={a} style={{ display: 'flex', gap: 8 }}><span aria-hidden style={{ color: VERDE, fontWeight: 900 }}>✓</span><span>{a}</span></li>)}</ul>
          </div>
          <div className="eb-bloco" style={{ padding: '16px 18px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(192,132,252,0.45)' }}>
            <Kicker cor="#c084fc">Publicação recente</Kicker>
            {P.publicacoes.map(p => <p key={p} style={{ ...txt, fontSize: 13.5, lineHeight: 1.6 }}>{p}</p>)}
          </div>
        </div>
      </div>

      <div className="eb-bloco" style={{ marginTop: 14, padding: '16px 18px', borderRadius: 18, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Ficha da obra</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: '48mm 1fr', rowGap: 6, columnGap: 14 }}>
          {ficha.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <span style={{ ...mono(CINZA, 10.5), paddingTop: 3 }}>{k}</span>
              <span style={{ fontSize: 14.5, color: '#fff', lineHeight: 1.5 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ ...txt, fontSize: 13.5, color: CINZA, marginTop: 12 }}>Contato: {P.contato} · Material de estudo para uso pessoal e eclesiástico.</p>
      </div>
    </section>
  );
}

export default function GregoAula01EbookPage() {
  return (
    <div className="eb sem-justificar" lang="pt-BR">
      <style>{CSS + CSS_GRAFICOS}</style>
      <Capa />
      <Sumario />
      <Motivos />
      <GlosaProvider>
        <AberturaCasos />
        {CASOS.map((_, i) => <Caso key={i} i={i} />)}
        <Sintese />
      </GlosaProvider>
      <Referencias />
      <SobreAutor />
    </div>
  );
}
