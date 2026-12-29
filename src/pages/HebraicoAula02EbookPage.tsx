import type { CSSProperties, ReactNode } from 'react';
import { FAM, FIN, NOTAS_A02, TRACOS, FS } from '../data/hebraicoAula02';
import { ESTUDO } from '../data/hebraicoAula02Estudo';
import {
  BG, OURO, AZUL, VERDE, ROXO, ROSA, CINZA, COR_FAM, FONTE_HE, FONTE_LETRA, mono, txt,
  LETRAS, POR_CH, NOME_FAM, VERS, VERSO, PalavraHe, Versiculo, Legenda, NaoBiblico, type Letra,
} from '../components/hebraicoAula02/base';
import { ParaFixar, CSS_A02 } from './HebraicoAula02Page';
import { PROFESSOR } from '../data/professor';

/* E-book da Aula 02 de Hebraico (versão para impressão / PDF em A4).
   Mesmo conteúdo da página da aula, sem interação: as 27 formas com a ordem dos traços,
   o estudo do álef, os versículos da aula (BHS), “Para fixar” e as referências.
   O PDF publicado em /ebooks/ebook-aula-02-hebraico.pdf é gerado a partir desta rota
   por scripts/gerar_ebook_hebraico_aula02.py (duas passadas: sumário com páginas e rodapé numerado). */

const CSS = `
  @page { size: A4; margin: 14mm 0 14mm; }
  @page :first { margin: 0; }
  html, body { background: ${BG} !important; }
  #root > *:not(.eb) { display: none !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .eb { width: 210mm; margin: 0 auto; color: rgba(255,255,255,0.92); }
  .eb-pg { padding: 0 15mm; break-before: page; }
  .eb-capa { break-before: auto; }
  .eb-bloco { break-inside: avoid; }
  .eb h2, .eb h3 { break-after: avoid; }
  .eb a { color: inherit; }
  .eb-fichas { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .eb-fixar .a2-fixar { grid-template-columns: 1fr 1fr; }
  .eb-fixar .a2-fixar > div, .eb-grade > * { break-inside: avoid; }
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
    <div className="eb-bloco" style={{ position: 'relative', padding: '22px 24px', borderRadius: 22, marginBottom: 18, overflow: 'hidden', background: `linear-gradient(135deg, ${cor}2e, rgba(8,14,34,0.9) 70%)`, border: `1px solid ${cor}55` }}>
      <span aria-hidden style={{ position: 'absolute', right: 18, top: -14, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 110, color: cor, opacity: 0.14, lineHeight: 1 }}>{n}</span>
      <Kicker cor={cor}>Parte {n}</Kicker>
      <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: '85%' }}>{titulo}</h2>
      {sub && <p style={{ ...txt, fontSize: 15.5, marginTop: 10, maxWidth: '88%' }}>{sub}</p>}
    </div>
  );
}

function Sub({ n, cor, children }: { n: string; cor: string; children: ReactNode }) {
  return (
    <h3 style={{ display: 'flex', gap: 10, alignItems: 'baseline', margin: '22px 0 10px', fontSize: 21, fontWeight: 900, color: '#fff' }}>
      <span style={{ fontFamily: 'var(--font-display)', color: cor }}>{n}</span>{children}
    </h3>
  );
}

/* ─── Marcadores de página (para o sumário) ─────────────────────────── */
const PAGINAS: Record<string, string> = (() => {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search).get('pg') ?? '';
  return Object.fromEntries(q.split(',').filter(Boolean).map(x => x.split(':') as [string, string]));
})();
const Marca = ({ id }: { id: string }) => (
  <span aria-hidden style={{ display: 'block', height: 0, fontSize: 4, lineHeight: 0, color: BG, overflow: 'visible' }}>{`@@${id}@@`}</span>
);

/* ─── Ordem dos traços (SVG estático) ──────────────────────────────── */
function Tracos({ l, cor, size = 120 }: { l: Letra; cor: string; size?: number }) {
  const tr = TRACOS[l.key] ?? [];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`Ordem dos traços de ${l.nome}`}
      style={{ flexShrink: 0, borderRadius: 12, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}>
      <defs>
        <marker id={`seta-${l.key}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={cor} />
        </marker>
      </defs>
      <line x1="4" x2="96" y1="26" y2="26" stroke="rgba(203,213,225,0.35)" strokeWidth="0.5" />
      <line x1="4" x2="96" y1="74" y2="74" stroke="rgba(203,213,225,0.35)" strokeWidth="0.5" strokeDasharray="1.6 1.2" />
      <text x="50" y="74" textAnchor="middle" fontFamily={FONTE_LETRA} fontSize={FS} fill="rgba(148,163,184,0.38)" direction="rtl">{l.ch}</text>
      {tr.map((t, k) => (
        <polyline key={k} points={t.map(p => p.join(',')).join(' ')} fill="none" stroke={cor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" markerEnd={`url(#seta-${l.key})`} />
      ))}
      {tr.map((t, k) => (
        <g key={`n${k}`}>
          <circle cx={t[0][0]} cy={t[0][1]} r="4.2" fill="#fff" />
          <text x={t[0][0]} y={t[0][1] + 1.6} textAnchor="middle" fontSize="5" fontWeight="800" fill="#0a0f1e" fontFamily="sans-serif">{k + 1}</text>
        </g>
      ))}
    </svg>
  );
}

/* ─── Capa ─────────────────────────────────────────────────────────── */
function Capa() {
  const textura = VERS.map(v => v.palavras.map(p => p.txt + p.suf).join(' ')).join('   ·   ');
  const anel = LETRAS.filter(l => !Object.values(FIN).includes(l.key));
  return (
    <section className="eb-capa" style={{ position: 'relative', height: '297mm', overflow: 'hidden', background: `radial-gradient(circle at 50% 34%, ${OURO}30, transparent 42%), radial-gradient(ellipse 70% 40% at 0% 100%, ${AZUL}22, transparent 60%), radial-gradient(ellipse 60% 40% at 100% 0%, ${ROXO}22, transparent 60%), linear-gradient(175deg, #140f05, #0b1124 40%, ${BG} 80%)` }}>
      <div aria-hidden lang="he" dir="rtl" style={{ position: 'absolute', inset: '-10mm', transform: 'rotate(-8deg)', fontFamily: FONTE_HE, fontSize: 21, lineHeight: 2.1, color: '#fcd34d', opacity: 0.07, textAlign: 'justify', wordSpacing: 6 }}>
        {Array.from({ length: 4 }, () => textura).join('   ·   ')}
      </div>
      <div aria-hidden style={{ position: 'absolute', inset: '8mm', border: `1px solid ${OURO}55`, borderRadius: 18 }} />
      <div aria-hidden style={{ position: 'absolute', inset: '10mm', border: `1px solid ${OURO}22`, borderRadius: 14 }} />

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '17mm', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={mono('#fff', 11.5)}>BíbliaVisual · Teologia Exegética</span>
        <span style={{ ...mono('#0a0f1e', 11.5), background: OURO, padding: '5px 12px', borderRadius: 8 }}>E-book · Aula 02</span>
      </div>

      {/* anel com as 22 letras, em ordem, começando no topo e seguindo da direita para a esquerda */}
      <div style={{ position: 'absolute', left: '50%', top: '34mm', transform: 'translateX(-50%)', width: '118mm', height: '118mm' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px solid ${OURO}40`, background: `radial-gradient(circle, ${OURO}22, transparent 68%)` }} />
        <div aria-hidden style={{ position: 'absolute', inset: '14mm', borderRadius: '50%', border: `2px solid ${OURO}70`, boxShadow: `0 0 60px ${OURO}30` }} />
        {anel.map((l, i) => {
          const a = (-90 - i * (360 / anel.length)) * Math.PI / 180;
          return (
            <span key={l.key} lang="he" style={{ position: 'absolute', left: `calc(50% + ${(Math.cos(a) * 51).toFixed(2)}mm - 5mm)`, top: `calc(50% + ${(Math.sin(a) * 51).toFixed(2)}mm - 5mm)`, width: '10mm', height: '10mm', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTE_LETRA, fontSize: 21, color: i === 0 ? '#0a0f1e' : '#fff', background: i === 0 ? OURO : `${COR_FAM[l.fam]}30`, border: `1px solid ${COR_FAM[l.fam]}90`, borderRadius: '50%' }}>{l.ch}</span>
          );
        })}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 120, lineHeight: 1.05, color: '#fff', textShadow: `0 0 30px ${OURO}, 0 0 60px ${OURO}80` }}>א</span>
          <span style={{ ...mono('#fcd34d', 12), marginTop: 4 }}>álef · 1 de 22</span>
        </div>
      </div>

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '162mm', textAlign: 'center' }}>
        <div style={{ ...mono(OURO, 13), marginBottom: 12 }}>Hebraico Bíblico · Nível 1 · Alfabeto e escrita</div>
        <h1 style={{ margin: 0, fontSize: 44, fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em', color: '#fff' }}>
          22 letras e 5 formas finais.<br /><span style={{ color: OURO }}>Aprenda a ler, escrevendo.</span>
        </h1>
        <p style={{ ...txt, fontSize: 16.5, margin: '16px auto 0', maxWidth: '150mm' }}>
          A ficha de cada letra com a ordem dos traços, o estudo do álef em palavras reais da BHS, os versículos da aula em interlinear e o essencial para fixar.
        </p>
      </div>

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', bottom: '47mm', textAlign: 'center' }}>
        <div style={{ ...mono(CINZA, 10.5), marginBottom: 4 }}>Elaboração e pesquisa</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>Prof. Dr. Fabio N. Miranda</div>
      </div>
      <div style={{ position: 'absolute', left: '17mm', right: '17mm', bottom: '20mm', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
        {FAM.map(([id, nome]) => (
          <div key={id} style={{ padding: '7px 9px', borderRadius: 10, background: `linear-gradient(160deg, ${COR_FAM[id]}30, rgba(8,14,34,0.85))`, border: `1px solid ${COR_FAM[id]}70` }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: '#fff' }}>{nome}</div>
            <div lang="he" dir="rtl" style={{ fontFamily: FONTE_LETRA, fontSize: 17, color: COR_FAM[id], textAlign: 'left', letterSpacing: 4 }}>{LETRAS.filter(l => l.fam === id).map(l => l.ch).join('')}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Sumário ──────────────────────────────────────────────────────── */
function Sumario() {
  const itens: [string, string, string, string][] = [
    ['01', 'As 27 formas: ficha e ordem dos traços', 'parte-1', OURO],
    ['02', 'O álef no texto da BHS', 'parte-2', AZUL],
    ['03', 'Os versículos da aula em interlinear', 'parte-3', VERDE],
    ['04', 'Para fixar', 'parte-4', ROXO],
    ['', 'Notas e referências (ABNT)', 'referencias', CINZA],
    ['', 'Créditos · elaboração e pesquisa', 'autor', OURO],
  ];
  return (
    <section className="eb-pg">
      <Kicker cor={OURO}>Sumário</Kicker>
      <h2 style={{ margin: '0 0 18px', fontSize: 32, fontWeight: 900, color: '#fff' }}>O que você vai estudar</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {itens.map(([n, t, id, c]) => (
          <li key={t}>
            <a href={`#${id}`} style={{ display: 'flex', gap: 12, alignItems: 'baseline', textDecoration: 'none', padding: '11px 14px', borderRadius: 12, background: `${c}14`, border: `1px solid ${c}40` }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 18, color: c, minWidth: 30 }}>{n}</span>
              <span style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>{t}</span>
              <span aria-hidden style={{ flex: 1, borderBottom: `2px dotted ${c}55`, transform: 'translateY(-4px)', minWidth: 20 }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 17, color: c, minWidth: 30, textAlign: 'right' }}>{PAGINAS[id] ?? '00'}</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="eb-bloco" style={{ marginTop: 24, padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}>
        <Kicker cor={OURO}>Como estudar com este e-book</Kicker>
        <ol style={{ margin: 0, paddingLeft: 20, ...txt, fontSize: 15 }}>
          <li>Leia a ficha da letra e observe os <b style={{ color: '#fff' }}>números brancos</b>: eles indicam onde começa cada traço; a seta mostra o sentido.</li>
          <li>Copie a letra no papel, entre a <b style={{ color: '#fff' }}>linha superior</b> e a <b style={{ color: '#fff' }}>base</b>, repetidas vezes, até escrever sem olhar.</li>
          <li>Procure a letra na palavra de exemplo e nos versículos da Parte 03. O hebraico se lê <b style={{ color: OURO }}>da direita para a esquerda ←</b>.</li>
          <li>Abaixo de cada palavra: transliteração didática (em amarelo) e glosa da ARA (em verde).</li>
        </ol>
      </div>

    </section>
  );
}

/* ─── Parte 1 · Fichas das 27 formas ───────────────────────────────── */
function Ficha({ l }: { l: Letra }) {
  const cor = COR_FAM[l.fam];
  const ex = VERSO[l.exemplo[0]]?.palavras[l.exemplo[1]];
  const linha = (rot: string, v: ReactNode) => (
    <div style={{ display: 'flex', gap: 6, fontSize: 12.5, lineHeight: 1.45 }}><span style={{ ...mono(CINZA, 9.5), minWidth: 56, paddingTop: 2 }}>{rot}</span><span style={{ color: '#fff' }}>{v}</span></div>
  );
  return (
    <div className="eb-bloco" style={{ padding: 12, borderRadius: 16, background: `linear-gradient(150deg, ${cor}1c, rgba(8,14,34,0.95) 60%)`, border: `1px solid ${cor}55` }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <Tracos l={l} cor={cor} size={104} />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 34, lineHeight: 1, color: cor }}>{l.ch}</span>
            <span style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>{l.nome}</span>
          </div>
          <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 1 }}>
            {linha('SBL', <span style={{ fontFamily: 'var(--font-mono)' }}>{l.sbl}</span>)}
            {linha('Som', l.som)}
            {linha('Valor', <b style={{ color: cor }}>{l.valor}</b>)}
            {linha('Família', NOME_FAM[l.fam])}
          </div>
        </div>
      </div>
      <p style={{ ...txt, fontSize: 12.5, lineHeight: 1.5, marginTop: 8 }}><b style={{ color: cor }}>Observe: </b>{l.nota}</p>
      {l.conf && <p style={{ ...txt, fontSize: 12.5, lineHeight: 1.5, marginTop: 4 }}><b style={{ color: ROSA }}>Não confunda: </b>{[...l.conf].map(c => POR_CH[c]).filter(Boolean).map(x => <span key={x.key} style={{ marginRight: 8 }}><bdi lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: '1.3em' }}>{x.ch}</bdi> {x.nome}</span>)}</p>}
      {ex && <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}><PalavraHe p={ex} size={24} ch={l.ch} cor={cor} comRef /></div>}
    </div>
  );
}

function Parte1() {
  return (
    <section id="parte-1" className="eb-pg">
      <Marca id="parte-1" />
      <TituloParte n="01" cor={OURO} titulo="As 27 formas: ficha e ordem dos traços"
        sub="As 22 letras, em ordem, com as 5 formas finais logo depois da forma normal. Cada ficha traz a ordem dos traços, o som, a transliteração acadêmica (SBL), o valor numérico e uma palavra de exemplo da BHS." />
      <p style={{ ...txt, fontSize: 13.5, color: CINZA, marginBottom: 10 }}>
        O nome tradicional de cada letra (por exemplo, <bdi lang="he" style={{ fontFamily: FONTE_HE }}>{LETRAS[0].nomeHe}</bdi>) <NaoBiblico /> identifica a letra, mas não é citação do texto bíblico. A ordem dos traços é uma convenção didática sobre a forma tipográfica.
      </p>
      <div className="eb-bloco" style={{ marginBottom: 12, padding: '16px 20px', borderRadius: 18, background: 'rgba(0,0,0,0.25)', border: `1px solid ${OURO}35` }}>
        <Kicker cor={OURO}>As famílias de traço</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {FAM.map(([id, nome, crit]) => (
            <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 12, background: `${COR_FAM[id]}12`, border: `1px solid ${COR_FAM[id]}45` }}>
              <span lang="he" dir="rtl" style={{ fontFamily: FONTE_LETRA, fontSize: 24, color: COR_FAM[id], minWidth: 70, textAlign: 'center' }}>{LETRAS.filter(l => l.fam === id).map(l => l.ch).join(' ')}</span>
              <span style={{ fontSize: 14 }}><b style={{ color: '#fff' }}>{nome}</b><br /><span style={{ color: CINZA }}>{crit}</span></span>
            </div>
          ))}
        </div>
      </div>
      <div className="eb-fichas eb-grade">
        {LETRAS.map(l => <Ficha key={l.key} l={l} />)}
      </div>
    </section>
  );
}

/* ─── Parte 2 · O álef no texto ────────────────────────────────────── */
function Parte2() {
  const e = ESTUDO.alef;
  const pal = (r: [string, number]) => VERSO[r[0]]?.palavras[r[1]];
  const caixa: CSSProperties = { padding: '14px 16px', borderRadius: 16, background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.12)' };
  return (
    <section id="parte-2" className="eb-pg">
      <Marca id="parte-2" />
      <TituloParte n="02" cor={AZUL} titulo={<>O álef (<bdi lang="he" style={{ fontFamily: FONTE_LETRA }}>א</bdi>) no texto da BHS</>}
        sub="O estudo completo da primeira letra: identidade, forma e pronúncia, sinais vocálicos, uma palavra comentada e os erros mais comuns." />

      {e.identidade && (
        <div className="eb-bloco">
          <Sub n="2.1" cor={AZUL}>Identidade e função</Sub>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {e.identidade.ficha.map(([r, v]) => <div key={r} style={{ ...caixa, padding: '8px 10px' }}><div style={mono(CINZA, 9.5)}>{r}</div><div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{v}</div></div>)}
          </div>
          <p style={{ ...txt, fontSize: 15, marginTop: 10 }}>{e.identidade.texto}</p>
        </div>
      )}

      {e.forma && (
        <>
          <div className="eb-bloco">
            <Sub n="2.2" cor={AZUL}>Forma e pronúncia</Sub>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div dir="rtl" style={{ display: 'flex', gap: 10 }}>
                {e.forma.comparar.map((x, k) => (
                  <div key={x.ch} dir="ltr" style={{ ...caixa, textAlign: 'center', padding: '4px 16px 8px', borderColor: k === 0 ? AZUL : 'rgba(255,255,255,0.15)' }}>
                    <span lang="he" style={{ display: 'block', fontFamily: FONTE_LETRA, fontSize: 64, lineHeight: 1.2, color: '#fff' }}>{x.ch}</span>
                    <span style={mono(k === 0 ? AZUL : CINZA, 11)}>{x.nome}</span>
                  </div>
                ))}
              </div>
              <p style={{ ...txt, fontSize: 15 }}>{e.forma.texto}</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 10 }}>
            {e.forma.pronuncia.map((c, k) => (
              <div key={c.titulo} className="eb-bloco" style={{ ...caixa, borderColor: `${[AZUL, VERDE, ROSA][k]}55` }}>
                <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', marginBottom: 4 }}>{c.titulo}</div>
                <p style={{ ...txt, fontSize: 13, lineHeight: 1.55 }}>{c.texto}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4, marginTop: 6 }}>
                  {c.exemplos.map(r => { const p = pal(r); return p ? <PalavraHe key={r.join()} p={p} size={22} ch="א" cor={AZUL} comRef /> : null; })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {e.sinais && (
        <div style={{ marginTop: 6 }}>
          <Sub n="2.3" cor={AZUL}>Letra e sinais (niqqud)</Sub>
          <p style={{ ...txt, fontSize: 15, marginBottom: 8 }}>Na escrita vocalizada, os sinais vocálicos (niqqud) não são letras novas; a consoante permanece, o sinal orienta a leitura.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {e.sinais.cartoes.map(s => (
              <div key={s.nome} className="eb-bloco" style={{ ...caixa, display: 'flex', gap: 10, alignItems: 'center', padding: '8px 12px' }}>
                <div style={{ textAlign: 'center', minWidth: 54 }}>
                  <span lang="he" style={{ display: 'block', fontFamily: FONTE_HE, fontSize: 40, lineHeight: 1.3, color: '#fff' }}>{s.forma}</span>
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 900, color: AZUL }}>{s.nome} <span style={{ fontWeight: 600, color: 'rgba(230,238,255,0.8)' }}>· {s.descricao}</span></div>
                  <div style={{ fontSize: 13, color: '#fcd34d' }}>Leitura: {s.leitura}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                    {s.ocorrencias.map(({ ref: [o, i, g] }) => { const p = pal([o, i]); return p ? <PalavraHe key={`${o}${i}`} p={p} size={22} cor={AZUL} estado={k => (k === g ? 'ok' : undefined)} comRef /> : null; })}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ ...txt, fontSize: 13, color: CINZA, marginTop: 6 }}>As letras com sinal isolado (אֶ, אָ, אֱ…) são formas didáticas, não texto bíblico. Nas palavras, o grupo destacado em azul mostra onde está o sinal.</p>
          {e.sinais.nota && <p style={{ ...txt, fontSize: 14, fontStyle: 'italic', marginTop: 6 }}>{e.sinais.nota}</p>}
          {e.sinais.gutural && (
            <div className="eb-bloco" style={{ ...caixa, marginTop: 8, borderColor: `${ROSA}60` }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', marginBottom: 4 }}>{e.sinais.gutural.titulo}</div>
              <p style={{ ...txt, fontSize: 14 }}>{e.sinais.gutural.texto}</p>
            </div>
          )}
        </div>
      )}

      {e.palavra && (() => {
        const w = e.palavra; const p = pal(w.ref);
        return p ? (
          <div className="eb-bloco">
            <Sub n="2.4" cor={AZUL}>Palavra comentada</Sub>
            <div style={{ ...caixa, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <PalavraHe p={p} size={52} ch="א" cor={AZUL} comRef />
                <div style={{ fontSize: 14, marginTop: 4 }}><b style={{ fontFamily: 'var(--font-mono)', color: '#fcd34d' }}>{w.didatica}</b> · <span style={{ color: CINZA }}>{w.sbl}</span></div>
              </div>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {w.segmentos.map(s => <li key={s.rot} style={{ ...txt, fontSize: 13.5, lineHeight: 1.5 }}><b style={{ fontFamily: 'var(--font-mono)', color: AZUL, marginRight: 6 }}>{s.rot}</b>{s.texto}</li>)}
              </ul>
            </div>
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, ...txt, fontSize: 13.5 }}>{w.notas.map(n => <li key={n}>{n}</li>)}</ul>
          </div>
        ) : null;
      })()}

      {e.erros && (
        <div className="eb-bloco">
          <Sub n="2.5" cor={ROSA}>Erros e consulta</Sub>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {e.erros.map(x => {
              const p = x.ref ? pal(x.ref) : undefined;
              return (
                <div key={x.titulo} style={{ ...caixa, borderColor: `${ROSA}55`, display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ minWidth: 70, textAlign: 'center' }}>
                    {x.forma && <span lang="he" dir="rtl" style={{ fontFamily: FONTE_HE, fontSize: 34, color: '#fff' }}>{x.forma}</span>}
                    {p && <PalavraHe p={p} size={22} />}
                  </div>
                  <div><div style={{ fontSize: 14.5, fontWeight: 900, color: '#fff' }}>{x.titulo}</div><p style={{ ...txt, fontSize: 13.5 }}>{x.texto}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

/* ─── Parte 3 · Versículos ─────────────────────────────────────────── */
function Parte3() {
  return (
    <section id="parte-3" className="eb-pg">
      <Marca id="parte-3" />
      <TituloParte n="03" cor={VERDE} titulo="Os versículos da aula em interlinear"
        sub={`${VERS.length} versículos da BHS, com acentos, usados nos exercícios. Leia da direita para a esquerda e procure as letras que você já estudou.`} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {VERS.map(v => <div key={v.osis} className="eb-bloco"><Versiculo v={v} size={22} cor={VERDE} /></div>)}
      </div>
      <div className="eb-bloco"><Legenda /></div>
    </section>
  );
}

/* ─── Parte 4 · Para fixar ─────────────────────────────────────────── */
function Parte4() {
  return (
    <section id="parte-4" className="eb-pg eb-fixar">
      <Marca id="parte-4" />
      <TituloParte n="04" cor={ROXO} titulo="Para fixar: cinco coisas para não esquecer" />
      <ParaFixar n={4} />
    </section>
  );
}

/* ─── Referências ──────────────────────────────────────────────────── */
function Referencias() {
  return (
    <section id="referencias" className="eb-pg">
      <Marca id="referencias" />
      <Kicker cor={OURO}>Notas e referências (ABNT)</Kicker>
      <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {NOTAS_A02.map((n, i) => (
          <li key={i} id={`nota-a2-${i + 1}`} style={{ display: 'flex', gap: 10, breakInside: 'avoid' }}>
            <span style={{ flexShrink: 0, minWidth: 22, fontWeight: 900, color: OURO, fontSize: 14 }}>{i + 1}</span>
            <span style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(230,238,255,0.86)', overflowWrap: 'anywhere' }}>{n}</span>
          </li>
        ))}
      </ol>
      <p style={{ ...txt, fontSize: 13.5, color: CINZA, marginTop: 16, padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)' }}>
        Texto hebraico: Biblia Hebraica Stuttgartensia (BHS), Códice de Leningrado B19ᴬ, com consoantes, sinais vocálicos e acentos. Glosas conforme a ARA; transliteração didática em português e acadêmica (SBL) nas fichas.
      </p>
    </section>
  );
}

/* ─── Créditos ─────────────────────────────────────────────────────── */
function SobreAutor() {
  const P = PROFESSOR;
  const ficha: [string, string][] = [
    ['Obra', 'Aula 02 · Alfabeto e escrita: 22 letras e 5 formas finais'],
    ['Série', 'Teologia Exegética · Hebraico Bíblico · Nível 1'],
    ['Elaboração e pesquisa', 'Prof. Dr. Fabio N. Miranda'],
    ['Texto hebraico', 'Biblia Hebraica Stuttgartensia, 5. ed.'],
    ['Tradução', 'Almeida Revista e Atualizada (ARA)'],
    ['Projeto', 'Bíblia Visual Expositiva · bibliavisual.fabionmiranda.com'],
  ];
  return (
    <section id="autor" className="eb-pg">
      <Marca id="autor" />
      <Kicker cor={OURO}>Créditos · elaboração e pesquisa</Kicker>
      <div className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: '44mm 1fr', gap: 20, alignItems: 'center', padding: '22px 24px', borderRadius: 22, background: `radial-gradient(ellipse 60% 90% at 0% 0%, ${OURO}26, transparent 60%), linear-gradient(135deg, ${ROSA}14, rgba(8,14,34,0.95) 65%)`, border: `1px solid ${OURO}60` }}>
        <div style={{ width: '44mm', height: '44mm', borderRadius: '50%', padding: 4, background: `conic-gradient(${OURO}, ${ROSA}, ${ROXO}, ${AZUL}, ${VERDE}, ${OURO})` }}>
          <img src={P.foto} alt={P.nome} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block', border: `3px solid ${BG}` }} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>{P.nome}</h2>
          <div style={{ ...mono(OURO, 12), marginTop: 6 }}>{P.titulo}</div>
          <p style={{ ...txt, fontSize: 15, marginTop: 12 }}>{P.resumo}</p>
        </div>
      </div>
      <div className="eb-bloco" style={{ marginTop: 14, padding: '16px 18px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${AZUL}45` }}>
        <Kicker cor={AZUL}>Formação acadêmica</Kicker>
        {P.formacao.map(f => <div key={f.grau + f.area} style={{ fontSize: 15, color: '#fff', marginBottom: 4 }}><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: CINZA, marginRight: 8 }}>{f.periodo}</span>{f.grau} · {f.area}</div>)}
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

export default function HebraicoAula02EbookPage() {
  return (
    <div className="eb a2 sem-justificar" lang="pt-BR">
      <style>{CSS_A02 + CSS}</style>
      <Capa />
      <Sumario />
      <Parte1 />
      <Parte2 />
      <Parte3 />
      <Parte4 />
      <Referencias />
      <SobreAutor />
    </div>
  );
}

