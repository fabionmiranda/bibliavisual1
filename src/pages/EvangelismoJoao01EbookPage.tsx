import type { ReactNode } from 'react';
import { JOAO } from '../data/evangelismoJoao';
import { JOAO_INTRO_PERICOPES } from '../data/evangelismoJoaoIntro';
import { JOAO_QUIASMAS } from '../data/evangelismoJoaoQuiasmas';
import { JOAO_CHAVES, rotuloPonto, separarFaixa } from '../data/evangelismoJoaoChaves';
import { JOAO_REDENCAO } from '../data/evangelismoJoaoRedencao';
import { PROFESSOR } from '../data/professor';
import {
  BG, OURO, CIANO, AZUL, VERDE, ROSA, ROXO, LARANJA, CINZA, TEXTO, SUAVE, FONTE, GREGO, a, CSS_EBOOK, PAGINAS,
  corpo, kicker, Kicker, P, M, Gr, TituloParte, H3, Caixa, Versiculo, criarNotas, Referencias as ReferenciasBase, SobreAutor as SobreAutorBase,
} from '../components/ebookEvangelismo/base';

/* E-book evangelístico de João 1.1-18 (versão para impressão / PDF em A4).
   O PDF publicado em /ebooks/ebook-evangelismo-joao-1-1-18.pdf é gerado a partir desta rota
   por scripts/gerar_ebook_evangelismo_joao.py 1 (duas passadas: sumário com páginas e rodapé numerado). */

const P1 = JOAO.flatMap(s => s.pericopes).find(p => p.n === 1)!;
const INTRO = JOAO_INTRO_PERICOPES[1];
const QUIASMA = JOAO_QUIASMAS[1][0];
const CHAVE = JOAO_CHAVES[1];
const REDENCAO = JOAO_REDENCAO[1];
const { Nota, lista: NOTAS, limpar } = criarNotas();

// ─── Texto bíblico: tradução de trabalho a partir do grego ────────────
const TEXTO_BIBLICO: [number, string][] = [
  [1, 'No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.'],
  [2, 'Ele estava no princípio com Deus.'],
  [3, 'Todas as coisas vieram a existir por meio dele, e sem ele nada do que veio a existir existiu.'],
  [4, 'Nele estava a vida, e a vida era a luz dos homens.'],
  [5, 'A luz brilha nas trevas, e as trevas não a dominaram.'],
  [6, 'Houve um homem enviado da parte de Deus; seu nome era João.'],
  [7, 'Ele veio como testemunha, para testemunhar a respeito da luz, a fim de que todos cressem por meio dele.'],
  [8, 'Ele não era a luz, mas veio para testemunhar a respeito da luz.'],
  [9, 'A verdadeira luz, que ilumina todo homem, estava vindo ao mundo.'],
  [10, 'Ele estava no mundo, e o mundo veio a existir por meio dele, mas o mundo não o conheceu.'],
  [11, 'Veio para o que era seu, e os seus não o receberam.'],
  [12, 'Mas a todos quantos o receberam deu o direito de se tornarem filhos de Deus: aos que creem no seu nome,'],
  [13, 'os quais não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus.'],
  [14, 'E o Verbo se fez carne e habitou entre nós, e vimos a sua glória, glória como a do Unigênito vindo do Pai, cheio de graça e de verdade.'],
  [15, 'João testemunha a respeito dele e clama: “Este era aquele de quem eu disse: o que vem depois de mim passou à minha frente, porque existia antes de mim”.'],
  [16, 'Pois da sua plenitude todos nós recebemos, e graça sobre graça.'],
  [17, 'Porque a Lei foi dada por meio de Moisés; a graça e a verdade vieram por meio de Jesus Cristo.'],
  [18, 'Ninguém jamais viu a Deus; o Deus unigênito, que está junto ao seio do Pai, foi quem o revelou.'],
];
// Cor de cada versículo conforme o par do quiasma (A=1-2, B=3, C=4-5, D=6-7, E=8-9, F=10-11 | F'=12-13, E'=14, D'=15, C'=16, B'=17, A'=18)
const CORES_PAR = [OURO, CIANO, VERDE, ROXO, LARANJA, ROSA];
const PAR_DO_VERSO: Record<number, number> = { 1: 0, 2: 0, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 4, 9: 4, 10: 5, 11: 5, 12: 5, 13: 5, 14: 4, 15: 3, 16: 2, 17: 1, 18: 0 };

// ─── Infográficos ─────────────────────────────────────────────────────
function GraficoPalavras() {
  const dados: [string, string, number, string][] = [
    ['Deus', 'θεός', 8, OURO], ['luz', 'φῶς', 6, '#fcd34d'], ['Verbo', 'λόγος', 4, CIANO], ['mundo', 'κόσμος', 4, AZUL],
    ['graça', 'χάρις', 4, VERDE], ['testemunho', 'μαρτυρ-', 4, ROXO], ['vida', 'ζωή', 2, LARANJA], ['verdade', 'ἀλήθεια', 2, ROSA], ['glória', 'δόξα', 2, '#f472b6'],
  ];
  const max = 8, larg = 300, alt = 30;
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.3)}` }}>
      <Kicker cor={OURO}>Infográfico · As palavras que João repete</Kicker>
      <svg viewBox={`0 0 520 ${dados.length * alt + 10}`} width="100%" role="img" aria-label="Frequência das palavras-chave em João 1.1-18">
        {dados.map(([pt, gr, n, cor], i) => {
          const y = i * alt + 4;
          return (
            <g key={pt}>
              <text x="0" y={y + 17} fill="#fff" fontFamily={FONTE} fontSize="14" fontWeight="800">{pt}</text>
              <text x="92" y={y + 17} fill={CINZA} fontFamily={GREGO} fontStyle="italic" fontSize="13">{gr}</text>
              <rect x="170" y={y + 3} width={larg} height="18" rx="9" fill="rgba(255,255,255,0.06)" />
              <rect x="170" y={y + 3} width={(n / max) * larg} height="18" rx="9" fill={cor} />
              <text x={170 + (n / max) * larg + 8} y={y + 17} fill={cor} fontFamily={FONTE} fontSize="14" fontWeight="900">{n}×</text>
            </g>
          );
        })}
      </svg>
      <figcaption style={{ fontSize: 12.5, color: CINZA, marginTop: 6 }}>Ocorrências no texto grego de João 1.1-18. “Testemunho” reúne o substantivo e o verbo (μαρτυρία, μαρτυρέω).</figcaption>
    </figure>
  );
}

function EscadaQuiasma() {
  const pontoDe = (r: string) => (['A', 'B'].includes(r[0]) ? 0 : ['C', 'D', 'E'].includes(r[0]) ? 1 : 2);
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.3)}` }}>
      <Kicker cor={OURO}>Infográfico · O prólogo em espelho (quiasma)</Kicker>
      <div style={{ display: 'grid', gap: 5 }}>
        {QUIASMA.elementos.map(el => {
          const d = el.rotulo.charCodeAt(0) - 65;
          const cor = CORES_PAR[d];
          const centro = d === 5;
          const pt = pontoDe(el.rotulo);
          return (
            <div key={el.rotulo} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, marginLeft: `${d * 7}mm`, display: 'flex', gap: 8, alignItems: 'baseline', padding: '5px 10px', borderRadius: 9, borderLeft: `4px solid ${cor}`, background: centro ? a(OURO, 0.2) : a(cor, 0.08), boxShadow: centro ? `0 0 0 1px ${a(OURO, 0.6)}` : undefined }}>
                <span style={{ fontWeight: 900, color: cor, minWidth: 18, fontSize: 14 }}>{el.rotulo.replace("'", '′')}</span>
                <span style={{ fontSize: 12.5, color: '#fff', lineHeight: 1.35 }}><b style={{ color: cor }}>{el.ref}</b> · {el.texto}</span>
              </div>
              <span style={{ width: '15mm', flexShrink: 0, textAlign: 'center', fontSize: 10.5, fontWeight: 900, letterSpacing: '0.08em', color: '#0A1628', background: [OURO, CIANO, ROSA][pt], borderRadius: 99, padding: '2px 0' }}>
                PONTO {['I', 'II', 'III'][pt]}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption style={{ fontSize: 12.5, color: CINZA, marginTop: 10, lineHeight: 1.5 }}>
        Os pares de mesma letra se correspondem (A–A′, B–B′…). O centro, F–F′ (1.10-13), é a ênfase do texto: rejeitar ou receber o Verbo. À direita, o ponto do esboço que cada par alimenta.
      </figcaption>
    </figure>
  );
}

function LinhaDoTempo() {
  const marcos: [string, string, string, string][] = [
    ['Eternidade', '1.1-2', 'O Verbo já era, com Deus e como Deus.', OURO],
    ['Criação', '1.3', 'Tudo veio a existir por meio dele.', VERDE],
    ['Testemunho', '1.6-8', 'João é enviado para apontar para a luz.', ROXO],
    ['Encarnação', '1.14', 'O Verbo se fez carne e habitou entre nós.', LARANJA],
    ['Hoje', '1.12', 'Quem o recebe é feito filho de Deus.', ROSA],
    ['Para sempre', '1.18', 'Por meio dele conhecemos o Pai.', CIANO],
  ];
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(CIANO, 0.3)}` }}>
      <Kicker cor={CIANO}>Infográfico · Do princípio a você</Kicker>
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, paddingTop: 30 }}>
        <div aria-hidden style={{ position: 'absolute', left: '8%', right: '8%', top: 13, height: 4, borderRadius: 2, background: `linear-gradient(90deg, ${OURO}, ${VERDE}, ${ROXO}, ${LARANJA}, ${ROSA}, ${CIANO})` }} />
        {marcos.map(([t, r, d, cor], i) => (
          <div key={t} style={{ position: 'relative', textAlign: 'center' }}>
            <span aria-hidden style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', width: 20, height: 20, borderRadius: '50%', background: cor, border: `4px solid ${BG}`, boxShadow: `0 0 0 2px ${cor}` }} />
            <div style={{ fontSize: 10.5, fontWeight: 900, color: cor, letterSpacing: '0.06em' }}>{i + 1}. {t.toUpperCase()}</div>
            <div style={{ fontSize: 11, color: CINZA, fontWeight: 700 }}>Jo {r}</div>
            <div style={{ fontSize: 11.5, color: TEXTO, lineHeight: 1.4, marginTop: 4 }}>{d}</div>
          </div>
        ))}
      </div>
    </figure>
  );
}

function EraVeioASer() {
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {[
        { gr: 'ἦν', pt: 'era', cor: OURO, tit: 'O que sempre existiu', txt: 'Usado para o Verbo: “No princípio era o Verbo” (1.1-2). Não há um começo para Ele; quando tudo começou, Ele já era.', vs: '1.1 · 1.2 · 1.4 · 1.9 · 1.10' },
        { gr: 'ἐγένετο', pt: 'veio a ser', cor: CIANO, tit: 'O que começou a existir', txt: 'Usado para a criação (1.3), para João (1.6) — e, de forma espantosa, para o próprio Verbo ao tomar a nossa carne (1.14).', vs: '1.3 · 1.6 · 1.10 · 1.14 · 1.17' },
      ].map(x => (
        <div key={x.gr} style={{ padding: '16px 18px', borderRadius: 16, background: a(x.cor, 0.08), border: `1px solid ${a(x.cor, 0.4)}` }}>
          <div style={{ fontFamily: GREGO, fontSize: 40, color: x.cor, lineHeight: 1 }}>{x.gr}</div>
          <div style={{ ...kicker(x.cor, 11), marginTop: 6 }}>“{x.pt}” · {x.tit}</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.6, color: TEXTO, marginTop: 8 }}>{x.txt}</div>
          <div style={{ fontSize: 11.5, color: CINZA, marginTop: 8 }}>Em: Jo {x.vs}</div>
        </div>
      ))}
      <figcaption style={{ gridColumn: '1 / -1', fontSize: 12.5, color: CINZA, lineHeight: 1.5 }}>
        O contraste entre os dois verbos é a chave do prólogo: o Eterno, que <b style={{ color: OURO }}>era</b>, <b style={{ color: CIANO }}>veio a ser</b> carne — sem deixar de ser Deus.
      </figcaption>
    </figure>
  );
}

function FluxoReceber() {
  const passos: [string, string, string][] = [
    ['Receber', 'λαμβάνω', 'Acolher Jesus como Ele é: o Verbo, Deus feito homem.'],
    ['Crer no seu nome', 'πιστεύω', 'Confiar a vida inteira ao que o nome dele revela.'],
    ['Receber o direito', 'ἐξουσία', 'Uma autorização que não conquistamos: é dada.'],
    ['Ser filho de Deus', 'τέκνα θεοῦ', 'Um novo nascimento, uma nova família, uma nova herança.'],
  ];
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(ROSA, 0.35)}` }}>
      <Kicker cor={ROSA}>Infográfico · O caminho de João 1.12</Kicker>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, alignItems: 'stretch' }}>
        {passos.map(([t, g, d], i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1, height: '100%', padding: '12px 12px', borderRadius: 14, background: a([AZUL, VERDE, OURO, ROSA][i], 0.12), border: `1px solid ${a([AZUL, VERDE, OURO, ROSA][i], 0.5)}` }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: [AZUL, VERDE, OURO, ROSA][i] }}>{i + 1}</div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', lineHeight: 1.25 }}>{t}</div>
              <div style={{ fontFamily: GREGO, fontStyle: 'italic', color: '#fcd34d', fontSize: 13 }}>{g}</div>
              <div style={{ fontSize: 12, color: SUAVE, lineHeight: 1.45, marginTop: 6 }}>{d}</div>
            </div>
            {i < 3 && <span aria-hidden style={{ color: CINZA, fontSize: 18, padding: '0 3px' }}>›</span>}
          </div>
        ))}
      </div>
    </figure>
  );
}

function NaoMasDeDeus() {
  const nao = [['Não do sangue', 'Não é herança de família nem de raça.'], ['Nem da vontade da carne', 'Não é fruto de desejo ou esforço humano.'], ['Nem da vontade do homem', 'Não é decisão de líder, igreja ou religião.']];
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.35)}` }}>
      <Kicker cor={OURO}>Infográfico · De onde vem o novo nascimento (1.13)</Kicker>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {nao.map(([t, d]) => (
          <div key={t} style={{ padding: '12px 14px', borderRadius: 14, background: a(ROSA, 0.08), border: `1px dashed ${a(ROSA, 0.5)}` }}>
            <div style={{ fontSize: 14, fontWeight: 900, color: ROSA }}>✕ {t}</div>
            <div style={{ fontSize: 12.5, color: SUAVE, marginTop: 4, lineHeight: 1.45 }}>{d}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', color: OURO, fontSize: 22, margin: '6px 0' }}>▼</div>
      <div style={{ padding: '14px 18px', borderRadius: 14, textAlign: 'center', background: `linear-gradient(135deg, ${a(OURO, 0.3)}, ${a(OURO, 0.1)})`, border: `1px solid ${OURO}` }}>
        <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>✓ mas de Deus</div>
        <div style={{ fontSize: 13.5, color: TEXTO, marginTop: 4 }}>“Pela graça sois salvos, mediante a fé; e isto não vem de vós; é dom de Deus” (Ef 2.8).</div>
      </div>
    </figure>
  );
}

function RodaRedencao() {
  const fases = [
    { nome: 'Criação', emoji: '🌱', cor: VERDE },
    { nome: 'Queda', emoji: '💔', cor: ROSA },
    { nome: 'Redenção', emoji: '✝️', cor: OURO },
    { nome: 'Glorificação', emoji: '👑', cor: CIANO },
  ];
  return (
    <figure className="eb-bloco" style={{ margin: '16px 0', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(CIANO, 0.3)}` }}>
      <Kicker cor={CIANO}>Infográfico · A história da redenção em João 1.1-18</Kicker>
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
              <div style={{ ...kicker(f.cor, 11) }}>{i + 1}. {f.emoji} {f.nome}</div>
              <div style={{ fontSize: 13.5, color: TEXTO, lineHeight: 1.5, marginTop: 2 }}>{REDENCAO[i]}</div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

// ─── Capa ─────────────────────────────────────────────────────────────
function Capa() {
  const textura = 'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος · καὶ ὁ λόγος σὰρξ ἐγένετο καὶ ἐσκήνωσεν ἐν ἡμῖν · τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει';
  return (
    <section className="eb-capa" style={{ position: 'relative', height: '297mm', overflow: 'hidden', background: `radial-gradient(circle at 50% 36%, ${a(OURO, 0.3)}, transparent 40%), radial-gradient(ellipse 70% 40% at 0% 100%, ${a(CIANO, 0.18)}, transparent 60%), radial-gradient(ellipse 60% 40% at 100% 0%, ${a(ROXO, 0.16)}, transparent 60%), linear-gradient(175deg, #0d1426, ${BG} 60%)` }}>
      <div aria-hidden lang="grc" style={{ position: 'absolute', inset: '-10mm', transform: 'rotate(-8deg)', fontFamily: GREGO, fontSize: 20, lineHeight: 2.1, color: '#fcd34d', opacity: 0.07, wordSpacing: 6 }}>
        {Array.from({ length: 9 }, () => textura).join('   ·   ')}
      </div>
      <div aria-hidden style={{ position: 'absolute', inset: '8mm', border: `1px solid ${a(OURO, 0.35)}`, borderRadius: 18 }} />
      <div aria-hidden style={{ position: 'absolute', inset: '10mm', border: `1px solid ${a(OURO, 0.14)}`, borderRadius: 14 }} />

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '17mm', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={kicker('#fff', 11.5)}>BíbliaVisual · Formação em Evangelismo</span>
        <span style={{ ...kicker('#0A1628', 11.5), background: OURO, padding: '5px 12px', borderRadius: 8 }}>E-book · João 1.1-18</span>
      </div>

      {/* Luz que irradia do centro */}
      <svg aria-hidden viewBox="0 0 400 400" style={{ position: 'absolute', left: '50%', top: '30mm', transform: 'translateX(-50%)', width: '130mm', height: '130mm' }}>
        {Array.from({ length: 36 }, (_, i) => {
          const ang = (i * 10) * Math.PI / 180;
          return <line key={i} x1={200 + 70 * Math.cos(ang)} y1={200 + 70 * Math.sin(ang)} x2={200 + (i % 2 ? 160 : 195) * Math.cos(ang)} y2={200 + (i % 2 ? 160 : 195) * Math.sin(ang)} stroke={i % 3 ? a(OURO, 0.35) : a(CIANO, 0.4)} strokeWidth={i % 2 ? 1 : 2} />;
        })}
        <circle cx="200" cy="200" r="66" fill={a(OURO, 0.12)} stroke={a(OURO, 0.8)} strokeWidth="2" />
        <circle cx="200" cy="200" r="88" fill="none" stroke={a(OURO, 0.3)} strokeWidth="1" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '78mm', textAlign: 'center' }}>
        <div lang="grc" style={{ fontFamily: GREGO, fontSize: 64, color: '#fff', lineHeight: 1, textShadow: `0 0 28px ${OURO}, 0 0 60px ${a(OURO, 0.5)}` }}>ὁ λόγος</div>
        <div style={{ ...kicker('#fcd34d', 12), marginTop: 10 }}>o Verbo · João 1.1</div>
      </div>

      <div style={{ position: 'absolute', left: '17mm', right: '17mm', top: '170mm', textAlign: 'center' }}>
        <div style={{ ...kicker(OURO, 13), marginBottom: 12 }}>Pregando o Novo Testamento · Evangelho de João · Perícope 1</div>
        <h1 style={{ margin: 0, fontSize: 50, fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#fff' }}>
          O Verbo se fez carne
        </h1>
        <p style={{ fontSize: 21, fontWeight: 700, color: OURO, margin: '12px 0 0' }}>
          O Deus eterno se tornou homem para que pecadores pudessem se tornar filhos de Deus.
        </p>
        <p style={{ ...corpo, fontSize: 15.5, margin: '16px auto 0', maxWidth: '150mm', color: SUAVE, textAlign: 'center' }}>
          Um estudo para ler, pregar e compartilhar: o texto em espelho, o esboço homilético, a história da redenção e um roteiro prático para anunciar o evangelho.
        </p>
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
const PARTES: [string, string, string, string][] = [
  ['01', 'Antes de começar: a pergunta que abre a porta', 'parte-1', ROXO],
  ['02', 'O texto: João 1.1-18', 'parte-2', OURO],
  ['03', 'A arquitetura do prólogo', 'parte-3', CIANO],
  ['04', 'O Verbo que revela', 'parte-4', OURO],
  ['05', 'O Verbo que ilumina', 'parte-5', LARANJA],
  ['06', 'O Verbo que adota', 'parte-6', ROSA],
  ['07', 'Cristo e a grande história', 'parte-7', VERDE],
  ['08', 'Da página para a vida: evangelizando com João 1', 'parte-8', AZUL],
  ['09', 'O convite, a oração e o que fixar', 'parte-9', OURO],
  ['', 'Notas e referências (ABNT)', 'referencias', CINZA],
  ['', 'Créditos · elaboração e pesquisa', 'autor', OURO],
];
function Sumario() {
  return (
    <section className="eb-pg">
      <Kicker cor={OURO}>Sumário</Kicker>
      <h2 style={{ margin: '0 0 18px', fontSize: 32, fontWeight: 900, color: '#fff' }}>O caminho deste e-book</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
        {PARTES.map(([n, t, id, c]) => (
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

// ─── Parte 1 · A pergunta ─────────────────────────────────────────────
function Parte1() {
  return (
    <section id="parte-1" className="eb-pg">
      <TituloParte id="parte-1" n="01" cor={ROXO} titulo="Antes de começar: a pergunta que abre a porta" sub="Todo bom anúncio começa tocando o coração. João 1 começa tocando a eternidade." />
      <div className="eb-bloco" style={{ padding: '26px 28px', borderRadius: 20, background: `linear-gradient(135deg, ${a(ROXO, 0.22)}, ${a(AZUL, 0.1)})`, border: `1px solid ${a(ROXO, 0.5)}` }}>
        <div style={{ ...kicker(ROXO), marginBottom: 10 }}>❓ Pergunte, olhando nos olhos</div>
        <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.35, color: '#fff' }}>“{INTRO.gancho!.pergunta}”</div>
        <div style={{ fontSize: 13.5, color: SUAVE, marginTop: 12 }}>⏸️ Faça uma pausa. Deixe a pergunta tocar o coração e ouça a resposta antes de abrir o texto.</div>
      </div>
      <H3 cor={OURO}>📖 A ponte para o texto</H3>
      <P>{INTRO.gancho!.ponte}</P>
      <P capitular>
        Há perguntas que ninguém faz em voz alta, mas que todos carregam por dentro. Uma delas é esta: <M>se Deus me visse de perto, Ele ficaria?</M> O medo de ser visto por inteiro é tão antigo quanto o Éden, quando o homem, depois de pecar, se escondeu entre as árvores do jardim (Gn 3.8). Desde então, a humanidade vive entre a saudade de Deus e o medo dele.
      </P>
      <P>
        O Evangelho de João foi escrito para responder a esse medo. Ele não começa com uma regra, nem com um conselho, nem com uma lista do que devemos fazer para alcançar a Deus. Ele começa com Deus vindo até nós. E faz isso com uma solenidade que lembra a primeira página da Bíblia: “No princípio…”.
      </P>
      <Caixa tipo="refletir">
        Se alguém lhe perguntasse hoje “quem é Jesus para você?”, a sua resposta seria uma opinião, uma tradição de família… ou uma convicção que nasceu da leitura da Escritura?
      </Caixa>
      <Caixa tipo="palavra">
        Sem a Palavra é impossível conhecer a Deus: “a fé vem pela pregação, e a pregação, pela palavra de Cristo” (Rm 10.17). Por isso, antes de falar <i>sobre</i> Jesus, abra o texto que fala <i>dele</i>. É a Escritura que nos torna “sábios para a salvação pela fé em Cristo Jesus” (2Tm 3.15).
      </Caixa>
    </section>
  );
}

// ─── Parte 2 · O texto ────────────────────────────────────────────────
function Parte2() {
  return (
    <section id="parte-2" className="eb-pg">
      <TituloParte id="parte-2" n="02" cor={OURO} titulo="O texto: João 1.1-18" sub="Leia devagar, de preferência em voz alta. As cores indicam os pares do espelho que você vai conhecer na Parte 03." />
      <div style={{ padding: '18px 22px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.3)}` }}>
        {TEXTO_BIBLICO.map(([v, t]) => {
          const cor = CORES_PAR[PAR_DO_VERSO[v]];
          const centro = v >= 10 && v <= 13;
          return (
            <p key={v} className="eb-bloco" style={{ margin: '0 0 7px', fontSize: 15.5, lineHeight: 1.65, color: '#fff', paddingLeft: 10, borderLeft: `3px solid ${cor}`, background: centro ? a(ROSA, 0.08) : undefined }}>
              <sup style={{ color: cor, fontWeight: 900, marginRight: 6, fontSize: 11 }}>{v}</sup>{t}
            </p>
          );
        })}
        <div style={{ fontSize: 12, color: CINZA, marginTop: 10 }}>Tradução de trabalho a partir do texto grego, preparada para este estudo. Compare com a sua Bíblia.</div>
      </div>
      <GraficoPalavras />
      <P>
        Repare no que o gráfico revela. A palavra mais repetida não é “homem”, nem “religião”, nem “esforço”: é <M>Deus</M>. Logo em seguida vem <M cor={CIANO}>luz</M>. João escreve como quem quer acender uma lâmpada num quarto escuro: o assunto do prólogo é Deus se mostrando, e a resposta que ele espera é que vejamos e creiamos.
      </P>
    </section>
  );
}

// ─── Parte 3 · Arquitetura ────────────────────────────────────────────
function Parte3() {
  return (
    <section id="parte-3" className="eb-pg">
      <TituloParte id="parte-3" n="03" cor={CIANO} titulo="A arquitetura do prólogo" sub="João escreveu em espelho. Entender o desenho é entender a mensagem." />
      <P capitular>
        Os escritores bíblicos não organizavam as ideias como nós, em tópicos numerados. Muitas vezes construíam o texto como um espelho: diziam algo, desenvolviam, chegavam a um centro e depois voltavam, em ordem inversa, aos mesmos temas. Esse recurso se chama <M cor={CIANO}>quiasma</M>, por causa da letra grega χ (chi), cujos braços se cruzam.<Nota id="literary-structure" texto="A estrutura quiástica de João 1.1-18 segue a análise publicada em Literary Structure of the Bible." /> No quiasma, <b style={{ color: '#fff' }}>o centro é o coração</b>.
      </P>
      <EscadaQuiasma />
      <P>
        Observe como o prólogo começa e termina no mesmo lugar: o Verbo <b style={{ color: '#fff' }}>junto de Deus</b> (1.1) e o Filho <b style={{ color: '#fff' }}>junto ao seio do Pai</b> (1.18). Entre essas duas pontas, os temas se correspondem — a criação por meio dele e a graça por meio dele; a vida e a plenitude; o testemunho de João, duas vezes; a luz que vem ao mundo e o Verbo que se faz carne. E no centro, como o ponto para onde tudo converge, está a decisão humana: <M cor={ROSA}>uns o rejeitam, outros o recebem</M> (1.10-13).
      </P>
      <Caixa tipo="grego" titulo="Para o pregador · A palavra-chave">
        A palavra-chave do sermão nasce da estrutura: <b style={{ color: '#fff' }}>3 {CHAVE.plural}</b>. Caminhando das bordas para o centro do espelho, o Verbo <b style={{ color: OURO }}>revela</b> (A–B), <b style={{ color: CIANO }}>ilumina</b> (C–E) e <b style={{ color: ROSA }}>adota</b> (F–F′). <i>“{CHAVE.transicao}”</i>
      </Caixa>
      <div className="eb-bloco" style={{ marginTop: 14, padding: '16px 20px', borderRadius: 18, background: a(AZUL, 0.08), border: `1px solid ${a(AZUL, 0.4)}` }}>
        <Kicker cor={AZUL}>📝 Esboço homilético · 🔑 3 {CHAVE.plural}</Kicker>
        {P1.esboco.map((e, i) => {
          const { texto, faixa } = separarFaixa(e);
          return (
            <div key={e} style={{ display: 'flex', gap: 12, alignItems: 'baseline', padding: '7px 0', borderTop: i ? `1px solid ${a(AZUL, 0.2)}` : undefined }}>
              <span style={{ fontWeight: 900, color: OURO, minWidth: 26, fontSize: 18 }}>{['I', 'II', 'III'][i]}</span>
              <span style={{ fontSize: 15, color: '#fff', lineHeight: 1.5 }}>
                <span style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.08em', color: BG, background: AZUL, padding: '2px 8px', borderRadius: 99, marginRight: 8 }}>{rotuloPonto(CHAVE, i).toUpperCase()}</span>
                {texto} <span style={{ color: CINZA }}>({faixa} · <b style={{ color: OURO }}>🔑 {CHAVE.versiculos[i]}</b>)</span>
              </span>
            </div>
          );
        })}
      </div>
      <div className="eb-bloco" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ padding: '14px 16px', borderRadius: 14, background: a(OURO, 0.08), border: `1px solid ${a(OURO, 0.35)}` }}>
          <div style={kicker(OURO, 11)}>✝️ Tema da mensagem</div>
          <div style={{ fontSize: 15, fontStyle: 'italic', color: '#fff', lineHeight: 1.55, marginTop: 6 }}>{P1.ideia}</div>
        </div>
        <div style={{ padding: '14px 16px', borderRadius: 14, background: a(ROSA, 0.08), border: `1px solid ${a(ROSA, 0.35)}` }}>
          <div style={kicker(ROSA, 11)}>💔 Condição decaída</div>
          <div style={{ fontSize: 15, color: '#fff', lineHeight: 1.55, marginTop: 6 }}>{P1.condicao}</div>
        </div>
      </div>
    </section>
  );
}

// ─── Parte 4 · O Verbo que revela ─────────────────────────────────────
function Parte4() {
  return (
    <section id="parte-4" className="eb-pg">
      <TituloParte id="parte-4" n="04" cor={OURO} titulo={<>I · O Verbo que <span style={{ color: OURO }}>revela</span></>} sub="O Filho eterno nos mostra o Pai (1.1-3 e 1.17-18) · 🔑 1.18" />
      <Versiculo refx="João 1.18">Ninguém jamais viu a Deus; o Deus unigênito, que está junto ao seio do Pai, foi quem o revelou.</Versiculo>
      <P capitular>
        “No princípio era o Verbo.” Com essas palavras, João nos leva para antes da primeira manhã do mundo. Gênesis começa com “No princípio, criou Deus”; João começa um passo atrás: <M>antes de qualquer coisa ser criada, o Verbo já era</M>. Ele não começou a existir em Belém. Belém foi o lugar onde o Eterno entrou no tempo.
      </P>
      <P>
        Por que João chama Jesus de “Verbo”, isto é, de “Palavra”? Porque a palavra é o meio pelo qual alguém se faz conhecer. Você só conhece de verdade o que está no coração de uma pessoa quando ela fala. No Antigo Testamento, Deus criou pela sua palavra (“Disse Deus: haja luz”) e se revelou pela sua palavra aos profetas.<Nota id="carson-joao" texto="Para o pano de fundo veterotestamentário do termo “Verbo” (a palavra criadora e reveladora de Deus), ver o comentário de Carson a João 1.1-18." /> João anuncia que essa Palavra, agora, tem rosto e nome: <b style={{ color: '#fff' }}>Jesus Cristo</b>.
      </P>
      <EraVeioASer />
      <Caixa tipo="grego">
        Em 1.1, João diz três coisas sobre o Verbo: Ele <b style={{ color: '#fff' }}>era</b> (eternidade), <b style={{ color: '#fff' }}>estava com Deus</b> (<Gr>πρὸς τὸν θεόν</Gr>, “voltado para Deus”, em comunhão pessoal com o Pai) e <b style={{ color: '#fff' }}>era Deus</b> (<Gr>θεὸς ἦν ὁ λόγος</Gr>). Na última frase, <Gr>θεός</Gr> vem antes do verbo para dar ênfase e sem artigo para não confundir as pessoas: o Verbo é plenamente Deus, mas não é o Pai.
      </Caixa>
      <P>
        E o versículo 18 fecha o espelho com uma palavra preciosa: o Filho “o revelou”. O verbo grego é <Gr>ἐξηγήσατο</Gr>, de onde vem a nossa palavra <M>exegese</M>. Jesus é a exegese de Deus. Quer saber como Deus é? Olhe para Jesus tocando o leproso, chorando diante do túmulo de um amigo, perdoando a mulher que todos queriam apedrejar, orando pelos que o crucificavam.
      </P>
      <Caixa tipo="ilustracao">
        Muitos de nós conhecemos a voz de um parente distante apenas pelo telefone. Mas o dia em que ele chega e atravessa a porta é outra coisa: agora vemos o rosto, o jeito de sorrir, o abraço. Deus falou “muitas vezes e de muitas maneiras” pelos profetas; “nestes últimos dias, nos falou pelo Filho” (Hb 1.1-2).
      </Caixa>
      <Caixa tipo="aplicacao">
        Quando alguém disser “eu acredito em Deus, mas não sei como Ele é”, não comece por argumentos. Abra João 1.18 e diga: “Ninguém jamais viu a Deus — mas Jesus o mostrou. Vamos ler juntos quem Jesus é?”
      </Caixa>
      <div className="eb-bloco" style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: `1px dashed ${a(OURO, 0.4)}`, fontSize: 14, color: SUAVE }}>
        <b style={{ color: OURO }}>Transição →</b> O Verbo que revela o Pai não ficou distante. Ele veio ao nosso mundo escuro como luz — e é isso que o próximo par do espelho nos mostra.
      </div>
    </section>
  );
}

// ─── Parte 5 · O Verbo que ilumina ────────────────────────────────────
function Parte5() {
  return (
    <section id="parte-5" className="eb-pg">
      <TituloParte id="parte-5" n="05" cor={LARANJA} titulo={<>II · O Verbo que <span style={{ color: LARANJA }}>ilumina</span></>} sub="A luz verdadeira vem ao mundo e se faz carne (1.4-9 e 1.14-16) · 🔑 1.14" />
      <Versiculo refx="João 1.14" cor={LARANJA}>E o Verbo se fez carne e habitou entre nós, e vimos a sua glória, glória como a do Unigênito vindo do Pai, cheio de graça e de verdade.</Versiculo>
      <P capitular>
        “A vida estava nele, e a vida era a luz dos homens.” A primeira coisa que Deus criou foi a luz; a primeira coisa que João diz sobre a obra do Verbo no mundo é que Ele é luz. E então vem uma frase que ecoa como esperança para todo coração cansado: <M cor={LARANJA}>“A luz brilha nas trevas, e as trevas não a dominaram”</M> (1.5). O verbo está no presente: a luz <i>brilha</i>. Nenhuma escuridão — nem a do mundo, nem a sua — consegue apagá-la.
      </P>
      <LinhaDoTempo />
      <P>
        Entre os dois lados desse par, aparece duas vezes João Batista (1.6-8 e 1.15). Ele é a testemunha: “não era a luz, mas veio para testemunhar a respeito da luz”. Aqui está um retrato do evangelista. <b style={{ color: '#fff' }}>Nós não somos a luz. Somos testemunhas da luz.</b> A nossa missão não é atrair as pessoas para nós, mas apontar para Cristo, “a fim de que todos cressem por meio dele” (1.7).
      </P>
      <Caixa tipo="grego">
        “Habitou entre nós” traduz <Gr>ἐσκήνωσεν</Gr>, literalmente <b style={{ color: '#fff' }}>“armou a sua tenda”</b>. Todo leitor judeu se lembrava do tabernáculo no deserto, a tenda onde a glória de Deus habitava no meio do povo (Êx 40.34). Agora a glória de Deus armou a sua tenda num corpo humano.<Nota id="hendriksen-joao" texto="Sobre a imagem do tabernáculo em João 1.14 e a glória “cheia de graça e de verdade”, ver o comentário de Hendriksen ao versículo." /> E “carne” (<Gr>σάρξ</Gr>) é uma palavra forte: fraqueza, cansaço, fome, dor. Deus não fingiu ser homem; tornou-se homem.
      </Caixa>
      <P>
        E como foi essa glória que os discípulos viram? “Cheia de graça e de verdade.” A verdade sem graça esmaga; a graça sem verdade engana. Em Jesus, as duas se abraçam. Ele diz a verdade sobre o nosso pecado — e oferece a graça que o perdoa. Por isso João acrescenta: “da sua plenitude todos nós recebemos, e <M>graça sobre graça</M>” (1.16), como ondas que chegam à praia uma depois da outra.
      </P>
      <Caixa tipo="ilustracao">
        Em noites de apagão, as pessoas descobrem o valor de uma única vela. Ninguém discute a teoria da luz; todos se aproximam dela. O mundo vive um apagão espiritual — e a luz verdadeira já chegou.
      </Caixa>
      <Caixa tipo="aplicacao">
        Seja uma testemunha, não um holofote. Ao compartilhar a sua fé, fale menos de você e mais de Cristo. Uma boa pergunta para começar: “Em que área da sua vida você sente que está no escuro?”
      </Caixa>
      <div className="eb-bloco" style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: `1px dashed ${a(LARANJA, 0.5)}`, fontSize: 14, color: SUAVE }}>
        <b style={{ color: LARANJA }}>Transição →</b> A luz chegou. Mas o que acontece quando a luz entra na casa? O centro do espelho responde: alguns fecham a porta — e outros a abrem e são feitos filhos.
      </div>
    </section>
  );
}

// ─── Parte 6 · O Verbo que adota ──────────────────────────────────────
function Parte6() {
  return (
    <section id="parte-6" className="eb-pg">
      <TituloParte id="parte-6" n="06" cor={ROSA} titulo={<>III · O Verbo que <span style={{ color: ROSA }}>adota</span></>} sub="Rejeitado pelos seus, recebido pelos que creem (1.10-13) · 🔑 1.12 · o centro do quiasma" />
      <Versiculo refx="João 1.12" cor={ROSA}>Mas a todos quantos o receberam deu o direito de se tornarem filhos de Deus: aos que creem no seu nome.</Versiculo>
      <P capitular>
        Chegamos ao coração do prólogo. E ele começa com uma das frases mais tristes da Bíblia: <M cor={ROSA}>“Veio para o que era seu, e os seus não o receberam”</M> (1.11). O Criador bateu à porta da sua própria casa, e a porta não se abriu. O mundo que foi feito por Ele “não o conheceu”. Essa é a nossa condição decaída: não é falta de informação; é um coração que prefere a escuridão.
      </P>
      <P>
        Mas o versículo 12 começa com um “mas” que muda a história: “Mas a todos quantos o receberam…”. Repare na amplitude — <b style={{ color: '#fff' }}>a todos</b>. Não importa a origem, o passado ou o tamanho da culpa. E repare no presente que Deus dá: <M>o direito de se tornarem filhos de Deus</M>.
      </P>
      <FluxoReceber />
      <P>
        Note que, em João, nem todos são filhos de Deus por natureza. Todos são criaturas de Deus; filhos são os que recebem Jesus e creem no seu nome. Isso não diminui o valor de ninguém — ao contrário, mostra a grandeza do convite: <b style={{ color: '#fff' }}>a porta da família de Deus está aberta</b>, e o nome sobre ela é Jesus.
      </P>
      <NaoMasDeDeus />
      <Caixa tipo="graca">
        O versículo 13 fecha todas as portas do mérito humano. Não nascemos de novo por herança (sangue), por esforço (vontade da carne) ou por decisão de outro (vontade do homem), <b style={{ color: '#fff' }}>mas de Deus</b>. Somos salvos somente pela graça, mediante a fé (Ef 2.8-9): “não por obras de justiça praticadas por nós, mas segundo a sua misericórdia” (Tt 3.5).<Nota id="westminster" texto="Sobre a adoção e a justificação somente pela graça, ver a Confissão de Fé de Westminster, caps. XI e XII." />
      </Caixa>
      <Caixa tipo="ilustracao">
        Numa adoção, chega o dia em que a nova certidão é entregue. O nome da criança agora traz o sobrenome da família. Ela não pagou nada, não mereceu nada — recebeu. Daquele dia em diante, tem pai, casa e herança. É isso que João 1.12 promete a quem recebe Jesus.
      </Caixa>
      <Caixa tipo="aplicacao">
        Ao conversar com alguém, use os dois verbos do versículo: <b style={{ color: '#fff' }}>receber</b> e <b style={{ color: '#fff' }}>crer</b>. São simples, pessoais e bíblicos. Pergunte: “Você já recebeu Jesus como Ele é — Deus que veio até você?”
      </Caixa>
    </section>
  );
}

// ─── Parte 7 · Cristo e a grande história ─────────────────────────────
function Parte7() {
  return (
    <section id="parte-7" className="eb-pg">
      <TituloParte id="parte-7" n="07" cor={VERDE} titulo="Cristo e a grande história" sub="Toda a Bíblia conta uma só história. João 1 é uma janela para ela inteira." />
      <P capitular>
        O prólogo de João não é um texto isolado. Ele é como o mirante de uma montanha, de onde se vê o caminho inteiro: de onde viemos, o que deu errado, o que Deus fez e para onde tudo caminha. É a <M cor={VERDE}>história da redenção</M>.
      </P>
      <RodaRedencao />
      <div className="eb-bloco" style={{ padding: '16px 20px', borderRadius: 16, background: a(OURO, 0.08), border: `1px solid ${a(OURO, 0.35)}` }}>
        <div style={kicker(OURO, 11)}>✝️ Cristo no texto</div>
        <div style={{ fontSize: 16, color: '#fff', lineHeight: 1.6, marginTop: 6 }}>{P1.cristo}</div>
      </div>
      <P>
        Por isso o prólogo é tão precioso para o evangelismo. Ele responde, em dezoito versículos, às quatro perguntas que todo ser humano faz: <b style={{ color: '#fff' }}>De onde eu vim?</b> (fui criado por meio do Verbo). <b style={{ color: '#fff' }}>O que há de errado comigo?</b> (amei as trevas e não o recebi). <b style={{ color: '#fff' }}>Existe solução?</b> (o Verbo se fez carne, cheio de graça). <b style={{ color: '#fff' }}>Para onde eu vou?</b> (para a família de Deus, para ver a sua glória).
      </P>
      <Caixa tipo="refletir">
        Em qual das quatro fases você mais precisa se demorar hoje? Na Criação, para lembrar que tem valor; na Queda, para admitir o seu pecado; na Redenção, para descansar na graça; ou na Glorificação, para renovar a esperança?
      </Caixa>
    </section>
  );
}

// ─── Parte 8 · Evangelizando ──────────────────────────────────────────
function Parte8() {
  const passos: [string, string, string][] = [
    ['Pergunte', 'Abra com a pergunta pessoal da Parte 01 e ouça de verdade.', ROXO],
    ['Leia', 'Abram juntos João 1.1-14. Deixe o texto falar antes de você.', OURO],
    ['Explique', 'Use os três pontos: o Verbo revela, ilumina e adota.', CIANO],
    ['Pergunte de novo', '“O que muda para você saber que Deus veio pessoalmente?”', VERDE],
    ['Convide', 'Leia 1.12 e convide a pessoa a receber Jesus e crer no seu nome.', ROSA],
  ];
  const objecoes: [string, string][] = [
    ['“Jesus foi só um grande mestre, como outros.”', 'Um mestre não diz que existia antes de Abraão nem aceita ser chamado “meu Deus”. João começa afirmando: “o Verbo era Deus” (1.1) e termina com Tomé confessando “Senhor meu e Deus meu!” (20.28). Jesus não deixa a opção de ser apenas um bom mestre.'],
    ['“Todo mundo é filho de Deus.”', 'Todos somos criaturas de Deus e temos dignidade. Mas João 1.12 diz que o direito de ser filho é dado “aos que o receberam”. A boa notícia é que esse direito é oferecido a todos.'],
    ['“Eu preciso melhorar primeiro, depois venho a Deus.”', 'João 1.13 diz que o novo nascimento não vem “da vontade da carne”. Ninguém se prepara para a graça; recebe-se a graça. Venha como está — Ele está “cheio de graça e de verdade” (1.14).'],
    ['“Se Deus existe, por que não se mostra?”', 'Ele se mostrou: “o Verbo se fez carne… e vimos a sua glória” (1.14). Deus não ficou escondido; veio ao nosso endereço. A pergunta passa a ser: o que faremos com Ele?'],
  ];
  return (
    <section id="parte-8" className="eb-pg">
      <TituloParte id="parte-8" n="08" cor={AZUL} titulo="Da página para a vida: evangelizando com João 1" sub="Um roteiro simples para conversas, respostas a objeções e ideias para a cidade e as redes." />
      <H3 cor={AZUL}>Uma conversa em cinco passos</H3>
      <div className="eb-bloco" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
        {passos.map(([t, d, cor], i) => (
          <div key={t} style={{ padding: '12px 12px', borderRadius: 14, background: a(cor, 0.1), border: `1px solid ${a(cor, 0.45)}`, borderTop: `4px solid ${cor}` }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: cor, lineHeight: 1 }}>{i + 1}</div>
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
        {[
          ['🏙️ Presencial', LARANJA, ['Leve um Evangelho de João no bolso e ofereça o capítulo 1 para ler em cinco minutos.', 'Numa visita, pergunte: “Posso ler para você o começo da história de Jesus?”', 'No trabalho, compartilhe 1.5 com quem atravessa um momento escuro.']],
          ['📱 Online', CIANO, ['Poste o folheto evangelístico desta perícope com a pergunta-gancho na legenda.', 'Grave um vídeo de 60 segundos: a pergunta, o versículo 14 e o convite de 1.12.', 'Responda os comentários com perguntas, não com sermões, e ofereça ler João juntos.']],
        ].map(([t, cor, itens]) => (
          <div key={t as string} style={{ padding: '14px 16px', borderRadius: 14, background: a(cor as string, 0.08), border: `1px solid ${a(cor as string, 0.4)}` }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: cor as string }}>{t as string}</div>
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13.5, color: TEXTO, lineHeight: 1.55 }}>
              {(itens as string[]).map(x => <li key={x} style={{ marginBottom: 4 }}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <Caixa tipo="atencao">
        Evangelizar é anunciar; converter é obra de Deus. A sua parte é ser fiel ao texto e amável com a pessoa. O Espírito é quem abre os olhos — e Ele usa a Palavra para isso.<Nota id="chapell" texto="Sobre ligar cada texto à “condição decaída” que só a graça de Cristo resolve, ver Chapell, Pregação cristocêntrica." />
      </Caixa>
    </section>
  );
}

// ─── Parte 9 · Convite, oração e fixação ──────────────────────────────
function Parte9() {
  const fixar = [
    'Jesus é o Verbo eterno: era antes de tudo, estava com Deus e era Deus (1.1).',
    'Por meio dele conhecemos o Pai: Ele é a “exegese” de Deus (1.18).',
    'O Verbo se fez carne e armou a sua tenda entre nós, cheio de graça e de verdade (1.14).',
    'Quem recebe Jesus e crê no seu nome é feito filho de Deus (1.12).',
    'O novo nascimento vem de Deus, não de nós: somos salvos somente pela graça (1.13; Ef 2.8-9).',
  ];
  return (
    <section id="parte-9" className="eb-pg">
      <TituloParte id="parte-9" n="09" cor={OURO} titulo="O convite, a oração e o que fixar" sub="O prólogo não termina com uma informação, mas com uma porta aberta." />
      <div className="eb-bloco" style={{ padding: '20px 24px', borderRadius: 18, background: a(VERDE, 0.1), border: `1px solid ${a(VERDE, 0.45)}` }}>
        <div style={kicker(VERDE)}>🙏 Apelo evangelístico</div>
        <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', lineHeight: 1.5, marginTop: 8 }}>{P1.apelo}</div>
      </div>
      <P capitular>
        Volte à pergunta do começo: se Deus batesse à porta da sua casa, você abriria? Agora você sabe que Ele já veio. Não para expor a sua vergonha, mas cheio de graça. A Bíblia não pede que você se arrume antes; pede que você o receba. E promete: <M cor={VERDE}>a todos quantos o receberam, deu o direito de se tornarem filhos de Deus</M>.
      </P>
      <div className="eb-bloco" style={{ padding: '18px 24px', borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a(OURO, 0.4)}` }}>
        <div style={kicker(OURO)}>Uma oração para quem deseja receber Jesus</div>
        <p style={{ fontSize: 16, fontStyle: 'italic', color: '#fff', lineHeight: 1.75, margin: '10px 0 0' }}>
          Senhor Deus, eu reconheço que andei nas trevas e fechei a porta para Ti. Obrigado porque o Teu Filho, o Verbo eterno, se fez carne e veio até mim, cheio de graça e de verdade. Eu não tenho nada para oferecer; recebo Jesus como meu Salvador e Senhor e creio no Seu nome. Faze de mim Teu filho, pela Tua graça somente. Em nome de Jesus. Amém.
        </p>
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
      <Caixa tipo="refletir" titulo="👥 Perguntas para o pequeno grupo">
        1. O que mais impressiona você no fato de o Verbo “ser Deus” e “se fazer carne”? · 2. Por que é importante que a salvação venha “de Deus” e não “da vontade da carne” (1.13)? · 3. Quem é uma pessoa com quem você pode ler João 1 nesta semana?
      </Caixa>
      <Caixa tipo="aplicacao" titulo="✅ Desafio da semana">
        Escolha uma pessoa. Faça a pergunta-gancho, leia com ela João 1.1-14 e termine com o versículo 12. Depois, anote o que aconteceu e ore por ela durante sete dias.
      </Caixa>
    </section>
  );
}

// ─── Referências e créditos ───────────────────────────────────────────
const Referencias = () => <ReferenciasBase ids={['carson-joao', 'hendriksen-joao', 'hdl-joao', 'chapell', 'westminster', 'gilbert', 'literary-structure', 'piper', 'dever-evang']} notas={NOTAS} />;
const SobreAutor = () => <SobreAutorBase ficha={[
  ['Obra', 'O Verbo se fez carne · E-book evangelístico de João 1.1-18'],
  ['Série', 'Formação em Evangelismo · Pregando o Novo Testamento · Evangelho de João'],
  ['Texto bíblico', 'Tradução de trabalho a partir do texto grego, preparada para este estudo'],
  ['Estrutura literária', 'Literary Structure of the Bible (quiasma de João 1.1-18)'],
  ['Projeto', 'Bíblia Visual Expositiva · bibliavisual.fabionmiranda.com/evangelismo'],
]} />;

export default function EvangelismoJoao01EbookPage() {
  limpar();
  return (
    <div className="eb sem-justificar" lang="pt-BR">
      <style>{CSS_EBOOK}</style>
      <Capa />
      <Sumario />
      <Parte1 />
      <Parte2 />
      <Parte3 />
      <Parte4 />
      <Parte5 />
      <Parte6 />
      <Parte7 />
      <Parte8 />
      <Parte9 />
      <Referencias />
      <SobreAutor />
    </div>
  );
}
