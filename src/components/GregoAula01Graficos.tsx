import type { CSSProperties, ReactNode } from 'react';
import { Pal, TextoOriginal, trGrego } from './OriginalKit';

/* Infográficos didáticos da Aula 01 de Grego (Por que estudar grego?).
   Um por caso (InfograficoCaso) + o funil do λόγος e o mapa das ferramentas. */

export const AZUL = '#60a5fa';
export const OURO = '#fbbf24';
export const VERDE = '#34d399';
export const ROSA = '#fb7185';
export const ROXO = '#c084fc';
export const CINZA = '#94a3b8';

const monoS = (c: string, size = 12.5): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: size, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: c });
const p: CSSProperties = { margin: 0, fontSize: 'clamp(15.5px,1.7vw,17px)', lineHeight: 1.6, color: 'rgba(230,238,255,0.85)' };

export const CSS_GRAFICOS = `
  .gg-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: stretch; }
  .gg-col2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 12px; }
  .gg-col3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 12px; }
  .gg-mt { display: grid; grid-template-columns: 1fr auto 1fr; gap: 12px; align-items: center; }
  .gg-seta-h { display: inline-flex; align-items: center; justify-content: center; font-size: 22px; }
  .gg-map { all: unset; box-sizing: border-box; cursor: pointer; display: flex; flex-direction: column; gap: 6px; padding: 14px; border-radius: 16px; transition: transform .2s, border-color .2s; }
  @media (hover: hover) and (pointer: fine) { .gg-map:hover { transform: translateY(-3px); } }
  .gg-map:focus-visible { outline: 2px solid ${AZUL}; outline-offset: 3px; }
  .gg-funil { clip-path: polygon(0 0, 100% 0, 62% 100%, 38% 100%); }
  @media (max-width: 680px) { .gg-mt { grid-template-columns: 1fr; } .gg-mt .gg-seta-h { transform: rotate(90deg); } }
`;

/* ─── Peças ──────────────────────────────────────────────────────────── */
function Quadro({ cor, titulo, simples, children }: { cor: string; titulo: string; simples?: ReactNode; children: ReactNode }) {
  return (
    <figure style={{ margin: '16px 0 0', padding: 'clamp(16px,2.6vw,24px)', borderRadius: 20, background: 'rgba(0,0,0,0.28)', border: `1px dashed ${cor}55` }}>
      <figcaption style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <span style={{ ...monoS('#0a0f1e', 11.5), background: cor, padding: '3px 9px', borderRadius: 6 }}>Infográfico</span>
        <span style={{ fontSize: 'clamp(17px,1.9vw,19.5px)', fontWeight: 900, color: '#fff' }}><TextoOriginal t={titulo} trCor={cor} /></span>
      </figcaption>
      {children}
      {simples && (
        <div style={{ marginTop: 16, padding: '12px 14px', borderRadius: 14, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.35)', display: 'flex', gap: 10 }}>
          <span aria-hidden>💡</span>
          <p style={{ margin: 0, fontSize: 'clamp(15.5px,1.7vw,17px)', lineHeight: 1.65, color: 'rgba(230,238,255,0.92)' }}><b style={{ color: VERDE }}>Em palavras simples: </b>{simples}</p>
        </div>
      )}
    </figure>
  );
}

function Tok({ w, rot, cor, he, forte, sub }: { w: string; rot: string; cor: string; he?: boolean; forte?: boolean; sub?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 70 }}>
      <span style={{ padding: '6px 14px 4px', borderRadius: 12, background: forte ? `${cor}30` : `${cor}12`, border: `${forte ? 2 : 1}px solid ${cor}${forte ? '' : '55'}`, boxShadow: forte ? `0 0 22px ${cor}45` : 'none' }}>
        <Pal t={w} lang={he ? 'he' : 'grc'} size={he ? 'clamp(30px,3.6vw,38px)' : 'clamp(28px,3.4vw,36px)'} trCor={cor === CINZA ? undefined : cor} />
      </span>
      <span style={{ ...monoS(cor, 11.5), textAlign: 'center' }}>{rot}</span>
      {sub && <span style={{ fontSize: 14, color: 'rgba(230,238,255,0.7)', textAlign: 'center', maxWidth: 150, lineHeight: 1.4 }}>{sub}</span>}
    </div>
  );
}

function Card({ cor, children, style }: { cor: string; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ padding: '14px 16px', borderRadius: 14, background: `${cor}10`, border: `1px solid ${cor}40`, ...style }}>{children}</div>;
}

const Orig = ({ t, he, size = 22, cor = '#fff' }: { t: string; he?: boolean; size?: number; cor?: string }) => (
  <Pal t={t} lang={he ? 'he' : 'grc'} size={size} cor={cor} trCor={cor === '#fff' ? undefined : cor} />
);

/* ─── Funil: seis sentidos → uma palavra ─────────────────────────────── */
export function FunilLogos() {
  const sentidos = ['palavra', 'razão', 'mensagem', 'conta', 'assunto', 'motivo'];
  return (
    <Quadro cor={AZUL} titulo="O funil da tradução: muitos sentidos, uma palavra" simples="uma palavra grega pode ter vários sentidos, e o tradutor precisa escolher um só em português. Quem lê o grego enxerga todas as opções e entende por que as Bíblias traduzem de jeitos diferentes.">
      <div style={{ textAlign: 'center' }}>
        <Orig t="λόγος" size={44} />
        <div className="gg-row" style={{ justifyContent: 'center', margin: '12px 0 0' }}>
          {sentidos.map(s => <span key={s} style={{ padding: '5px 12px', borderRadius: 999, fontWeight: 700, fontSize: 15, color: '#fff', background: `${AZUL}22`, border: `1px solid ${AZUL}55` }}>{s}</span>)}
        </div>
        <div className="gg-funil" style={{ height: 70, margin: '10px auto 0', maxWidth: 520, background: `linear-gradient(180deg, ${AZUL}55, ${AZUL}10)`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 12 }}>
          <span style={monoS('#fff', 12)}>o tradutor escolhe</span>
        </div>
        <div style={{ display: 'inline-block', marginTop: 8, padding: '8px 22px', borderRadius: 12, fontSize: 26, fontWeight: 900, color: '#fff', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)' }}>Verbo</div>
        <p style={{ ...p, marginTop: 12, color: CINZA }}>A tradução é honesta, mas precisa caber em uma palavra. O original guarda todo o campo de sentido.</p>
      </div>
    </Quadro>
  );
}

/* ─── Mapa: a ferramenta de cada caso ────────────────────────────────── */
export const FERRAMENTAS = [
  { ic: '🅰️', t: 'Artigo e ordem das palavras', l: 'grego' },
  { ic: '🧭', t: 'Particípio e imperativo', l: 'grego' },
  { ic: '🔁', t: 'Sinônimos e estilo', l: 'grego' },
  { ic: '⚙️', t: 'Tempo, voz e modo', l: 'grego' },
  { ic: '➡️', t: 'Advérbio e contexto', l: 'grego' },
];

export function MapaFerramentas({ refs, atual, onIr }: { refs: string[]; atual: number; onIr: (i: number) => void }) {
  return (
    <Quadro cor={VERDE} titulo="Mapa da aula: a ferramenta que cada caso ensina" simples="cada versículo desta aula ensina uma peça da gramática grega. Juntas, elas formam a sua caixa de ferramentas para ler o Novo Testamento.">
      <div className="gg-col3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))' }}>
        {FERRAMENTAS.map((f, i) => {
          const cor = f.l === 'hebraico' ? OURO : AZUL;
          const on = i === atual;
          return (
            <button key={i} className="gg-map" onClick={() => onIr(i)} aria-label={`Ir ao caso ${i + 1}: ${refs[i]}`}
              style={{ background: on ? `${cor}24` : 'rgba(255,255,255,0.03)', border: `1px solid ${on ? cor : cor + '35'}` }}>
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: cor }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ fontSize: 20 }}>{f.ic}</span>
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>{f.t}</span>
              <span style={{ ...monoS(on ? cor : CINZA, 11.5) }}>{refs[i]}</span>
            </button>
          );
        })}
      </div>
    </Quadro>
  );
}

/* ─── 01 · João 1.1 ──────────────────────────────────────────────────── */
function G1() {
  const op = [
    { gr: 'ὁ θεὸς ἦν ὁ λόγος', ok: false, sent: 'O Logos seria o próprio Pai', erro: 'Sabelianismo', nota: 'Com artigo nos dois, sujeito e predicado se identificam por inteiro.' },
    { gr: 'θεὸς ἦν ὁ λόγος', ok: true, sent: 'O Logos é Deus em natureza', erro: 'O que João escreveu', nota: 'Predicado sem artigo e anteposto: qualidade e ênfase, sem confundir as pessoas.' },
    { gr: 'θεῖος ἦν ὁ λόγος', ok: false, sent: 'O Logos seria apenas “divino”', erro: 'Arianismo', nota: 'João tinha à mão a palavra θεῖος, “divino”, e não a usou.' },
  ];
  return (
    <Quadro cor={AZUL} titulo="Três frases, três teologias: o que João podia ter escrito" simples="em grego, a ordem das palavras e o artigo “o” mostram quem é quem na frase. “O Verbo” é de quem se fala; “Deus” diz o que ele é. Se João mudasse uma única palavrinha, ensinaria um erro.">
      <div style={{ ...monoS(CINZA), marginBottom: 12 }}>Anatomia de Jo 1.1c</div>
      <div className="gg-row" style={{ justifyContent: 'center', gap: 14, marginBottom: 20 }}>
        <Tok w="καὶ" rot="e" cor={CINZA} />
        <Tok w="θεὸς" rot="predicativo" sub="sem artigo, antes do verbo: ênfase na natureza" cor={OURO} forte />
        <Tok w="ἦν" rot="verbo" sub="“era”: existência contínua" cor={CINZA} />
        <Tok w="ὁ λόγος" rot="sujeito" sub="o artigo marca de quem se fala" cor={AZUL} forte />
      </div>
      <div className="gg-col3">
        {op.map(o => {
          const c = o.ok ? VERDE : ROSA;
          return (
            <Card key={o.gr} cor={c} style={o.ok ? { boxShadow: `0 0 26px ${VERDE}30`, borderWidth: 2 } : undefined}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={monoS(c, 11.5)}>{o.erro}</span>
                <span style={{ fontSize: 20, fontWeight: 900, color: c }}>{o.ok ? '✓' : '✕'}</span>
              </div>
              <Orig t={o.gr} size={23} />
              <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff', margin: '6px 0 4px' }}>{o.sent}</div>
              <p style={{ ...p, fontSize: 15 }}>{o.nota}</p>
            </Card>
          );
        })}
      </div>
      <div className="gg-col3" style={{ marginTop: 14 }}>
        {[['Ἐν ἀρχῇ ἦν ὁ λόγος', 'Eternidade', 'já existia no princípio'], ['ὁ λόγος ἦν πρὸς τὸν θεόν', 'Distinção', 'pessoa voltada ao Pai'], ['θεὸς ἦν ὁ λόγος', 'Divindade', 'plenamente Deus']].map(([g, t, d], i) => (
          <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#0a0f1e', background: AZUL }}>{i + 1}</span>
            <div><Orig t={g} size={19} /><div style={{ fontSize: 15, color: 'rgba(230,238,255,0.8)' }}><b style={{ color: AZUL }}>{t}</b> · {d}</div></div>
          </div>
        ))}
      </div>
    </Quadro>
  );
}

/* ─── 02 · Mateus 28.19-20 ───────────────────────────────────────────── */
function G2() {
  return (
    <Quadro cor={AZUL} titulo="A árvore da Grande Comissão: um só imperativo" simples="na frase há um verbo que manda (“fazei discípulos”) e outros que explicam como cumprir a ordem (“indo”, “batizando”, “ensinando”).">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div className="gg-row" style={{ justifyContent: 'center', alignItems: 'center', gap: 14 }}>
          <Tok w="πορευθέντες" rot="particípio aoristo" sub="“indo / ide”: abre o caminho e recebe força de ordem" cor={CINZA} />
          <span className="gg-seta-h" style={{ color: CINZA }}>→</span>
          <Tok w="μαθητεύσατε" rot="★ imperativo aoristo" sub="“fazei discípulos”: o centro da frase" cor={VERDE} forte />
        </div>
        <span style={{ fontSize: 22, color: VERDE }}>↓</span>
        <span style={monoS(VERDE)}>como se faz discípulos?</span>
        <div className="gg-row" style={{ justifyContent: 'center', gap: 18 }}>
          <Tok w="βαπτίζοντες" rot="particípio presente" sub="batizando (v. 19)" cor={AZUL} />
          <Tok w="διδάσκοντες" rot="particípio presente" sub="ensinando a guardar (v. 20)" cor={AZUL} />
        </div>
        <div style={{ marginTop: 10, width: '100%', maxWidth: 560, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Card cor={ROSA}><div style={monoS(ROSA, 11.5)}>✕ Só “ide”</div><p style={{ ...p, fontSize: 15 }}>Missão vira deslocamento: viagens sem discípulos.</p></Card>
          <Card cor={ROSA}><div style={monoS(ROSA, 11.5)}>✕ Só “enquanto ides”</div><p style={{ ...p, fontSize: 15 }}>O “ide” perde a força e ninguém atravessa fronteiras.</p></Card>
        </div>
      </div>
    </Quadro>
  );
}

/* ─── 04 · João 21.15-17 ─────────────────────────────────────────────── */
function G4() {
  const rodadas = [
    { v: 'v. 15', j: 'ἀγαπᾷς με', pe: 'φιλῶ σε', o: 'βόσκε τὰ ἀρνία μου', ot: 'apascenta os meus cordeiros' },
    { v: 'v. 16', j: 'ἀγαπᾷς με', pe: 'φιλῶ σε', o: 'ποίμαινε τὰ πρόβατά μου', ot: 'pastoreia as minhas ovelhas' },
    { v: 'v. 17', j: 'φιλεῖς με', pe: 'φιλῶ σε', o: 'βόσκε τὰ πρόβατά μου', ot: 'apascenta as minhas ovelhas' },
  ];
  const cor = (w: string) => (w.startsWith('ἀγαπ') ? AZUL : ROXO);
  return (
    <Quadro cor={ROXO} titulo="Três rodadas à beira do fogo" simples="Jesus e Pedro usam dois verbos gregos para “amar”. Na terceira pergunta, Jesus usa a palavra de Pedro. E tudo acontece junto a um braseiro, como na noite em que Pedro o negou.">
      <div className="gg-row" style={{ gap: 14, marginBottom: 14 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15.5, color: '#fff' }}><span style={{ width: 14, height: 14, borderRadius: 4, background: AZUL }} /><Orig t="ἀγαπάω" size={19} /> amar</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15.5, color: '#fff' }}><span style={{ width: 14, height: 14, borderRadius: 4, background: ROXO }} /><Orig t="φιλέω" size={19} /> amar, querer bem</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {rodadas.map((r, i) => (
          <div key={r.v} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 12, alignItems: 'center', padding: '12px 14px', borderRadius: 14, background: i === 2 ? `${ROXO}14` : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 2 ? ROXO + '60' : 'rgba(255,255,255,0.08)'}` }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#fff' }}>{i + 1}ª</span>
            <div className="gg-row" style={{ gap: 10, alignItems: 'center' }}>
              <span style={monoS(CINZA, 11.5)}>{r.v} · Jesus</span>
              <span style={{ padding: '3px 10px', borderRadius: 8, background: `${cor(r.j)}26`, border: `1px solid ${cor(r.j)}` }}><Orig t={r.j + ';'} size={21} /></span>
              <span style={monoS(CINZA, 11.5)}>Pedro</span>
              <span style={{ padding: '3px 10px', borderRadius: 8, background: `${ROXO}26`, border: `1px solid ${ROXO}` }}><Orig t={r.pe} size={21} /></span>
              <span style={{ fontSize: 15, color: 'rgba(230,238,255,0.75)' }}>→ <Orig t={r.o} size={18} /> · {r.ot}</span>
              {i === 2 && <span style={{ ...monoS(ROXO, 11.5), marginLeft: 'auto' }}>Jesus adota a palavra de Pedro</span>}
            </div>
          </div>
        ))}
      </div>
      <div className="gg-col2" style={{ marginTop: 14 }}>
        <Card cor={ROSA}><div style={monoS(ROSA, 11.5)}>Jo 18.17, 25, 27</div><p style={{ ...p, fontSize: 15 }}>Três negações junto a um braseiro (<Orig t="ἀνθρακιά" size={18} />, Jo 18.18).</p></Card>
        <Card cor={VERDE}><div style={monoS(VERDE, 11.5)}>Jo 21.9, 15-17</div><p style={{ ...p, fontSize: 15 }}>Três confissões junto a outro braseiro (<Orig t="ἀνθρακιά" size={18} />): a palavra só aparece nessas duas cenas do NT.</p></Card>
      </div>
    </Quadro>
  );
}

/* ─── 05 · Romanos 12.2 ──────────────────────────────────────────────── */
function G5() {
  const mostr = [
    { t: 'Tempo', v: 'Presente', s: 'ação contínua: um processo, não um evento', ic: '🔄' },
    { t: 'Voz', v: 'Passiva', s: 'quem age é Deus: “deixai-vos transformar”', ic: '🫴' },
    { t: 'Modo', v: 'Imperativo', s: 'é uma ordem: o crente se rende', ic: '📣' },
    { t: 'Pessoa', v: '2ª plural', s: '“vós”: a igreja inteira, não só alguns', ic: '👥' },
  ];
  return (
    <Quadro cor={AZUL} titulo="Desmontando um verbo: as quatro perguntas" simples="todo verbo grego responde quatro perguntas: quando ou como a ação acontece (tempo), quem age (voz), se é fato ou ordem (modo) e quem faz (pessoa). Em Rm 12.2, as respostas mostram que é Deus quem transforma, sempre.">
      <div className="gg-row" style={{ justifyContent: 'center', gap: 6, alignItems: 'flex-start', marginBottom: 18 }}>
        <Tok w="μετα-" rot="prefixo" sub="mudança" cor={ROXO} />
        <Tok w="μορφ" rot="raiz" sub="forma, essência" cor={AZUL} forte />
        <Tok w="-οῦσθε" rot="desinência" sub="pres. passiva, 2ª pl." cor={VERDE} />
      </div>
      <div className="gg-col2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))' }}>
        {mostr.map(m => (
          <Card key={m.t} cor={AZUL}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={monoS(AZUL, 11.5)}>{m.t}</span><span>{m.ic}</span></div>
            <div style={{ fontSize: 19, fontWeight: 900, color: '#fff', margin: '4px 0' }}>{m.v}</div>
            <p style={{ ...p, fontSize: 15 }}>{m.s}</p>
          </Card>
        ))}
      </div>
      <div className="gg-mt" style={{ marginTop: 16 }}>
        <Card cor={ROSA}>
          <div style={monoS(ROSA, 11.5)}>Fora → dentro · ✕</div>
          <Orig t="συσχηματίζεσθε" size={22} />
          <p style={{ ...p, fontSize: 15 }}><Orig t="σύν" size={17} /> (com) + <Orig t="σχῆμα" size={17} /> (molde, forma exterior): deixar-se moldar pela era presente.</p>
        </Card>
        <span className="gg-seta-h" style={{ color: CINZA }}>⇄</span>
        <Card cor={VERDE}>
          <div style={monoS(VERDE, 11.5)}>Dentro → fora · ✓</div>
          <Orig t="μεταμορφοῦσθε" size={22} />
          <p style={{ ...p, fontSize: 15 }}>O mesmo verbo da transfiguração (Mt 17.2) e de 2Co 3.18, “somos transformados”.</p>
        </Card>
      </div>
    </Quadro>
  );
}

/* ─── 06 · João 3.16 ─────────────────────────────────────────────────── */
function G6() {
  return (
    <Quadro cor={AZUL} titulo="“Quanto?” ou “como?”: a pergunta que οὕτως responde" simples="em português, “de tal maneira” parece medir quanto Deus amou. A palavra grega quer dizer “assim, deste modo” e aponta para o que vem logo depois: Deus deu o seu Filho. O texto responde “como Deus amou?”.">
      <div className="gg-mt" style={{ marginBottom: 16 }}>
        <Card cor={CINZA}>
          <div style={monoS(CINZA, 11.5)}>Leitura comum</div>
          <div style={{ fontSize: 19, fontWeight: 900, color: '#fff', margin: '4px 0' }}>“de tal maneira” = tanto</div>
          <div style={{ height: 10, borderRadius: 6, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginTop: 8 }}><div style={{ width: '95%', height: '100%', background: CINZA }} /></div>
          <p style={{ ...p, fontSize: 15, marginTop: 6 }}>Mede a <b>intensidade</b> do amor.</p>
        </Card>
        <span className="gg-seta-h" style={{ color: AZUL }}>→</span>
        <Card cor={AZUL} style={{ borderWidth: 2 }}>
          <div style={monoS(AZUL, 11.5)}>No grego</div>
          <div style={{ fontSize: 19, fontWeight: 900, color: '#fff', margin: '4px 0' }}><Orig t="οὕτως" size={22} /> = assim, deste modo</div>
          <p style={{ ...p, fontSize: 15 }}>Mostra o <b style={{ color: AZUL }}>modo</b> do amor: o que Deus fez.</p>
        </Card>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { r: 'Jo 3.14', g: 'καθὼς Μωϋσῆς ὕψωσεν τὸν ὄφιν … οὕτως ὑψωθῆναι δεῖ τὸν υἱόν', t: 'a serpente levantada no deserto: assim o Filho será levantado', c: OURO },
          { r: 'Jo 3.16a', g: 'Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον', t: 'assim Deus amou o mundo', c: AZUL },
          { r: 'Jo 3.16b', g: 'ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν', t: 'de modo que deu o seu Filho unigênito', c: VERDE },
        ].map((l, i) => (
          <div key={l.r}>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 12, alignItems: 'start', padding: '10px 14px', borderRadius: 12, background: `${l.c}10`, borderLeft: `4px solid ${l.c}` }}>
              <span style={{ ...monoS(l.c, 12), paddingTop: 4 }}>{l.r}</span>
              <div><Orig t={l.g} size={20} /><div style={{ fontSize: 15, color: 'rgba(230,238,255,0.78)' }}>{l.t}</div></div>
            </div>
            {i < 2 && <div style={{ textAlign: 'center', color: CINZA, fontSize: 18, lineHeight: 1.4 }}>↓</div>}
          </div>
        ))}
      </div>
    </Quadro>
  );
}

/* ═══ Infográficos de aprofundamento ═══════════════════════════════════ */
const CIANO = '#22d3ee';
const LARANJA = '#fb923c';
const LIMA = '#a3e635';

/** Palavra grega dividida em morfemas coloridos, com rótulo sob cada parte e transliteração abaixo. */
function Morfo({ partes, size = 34 }: { partes: [string, string, string][]; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <span lang="grc" translate="no" className="notranslate" style={{ display: 'inline-flex', alignItems: 'flex-end' }}>
        {partes.map(([t, c, r], i) => (
          <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-garamond)', fontWeight: 600, fontSize: size, lineHeight: 1.2, color: c, padding: '0 2px', borderBottom: `3px solid ${c}` }}>{t}</span>
            <span style={{ ...monoS(c, 10.5), letterSpacing: '0.06em', marginTop: 4, textAlign: 'center', maxWidth: 90 }}>{r}</span>
          </span>
        ))}
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: Math.max(14, size * 0.42), fontWeight: 700, color: 'rgba(186,206,240,0.95)' }}>{trGrego(partes.map(x => x[0]).join(''))}</span>
    </span>
  );
}

/* 01 · João 1.1 — ἦν × ἐγένετο e πρός */
function G1b() {
  const linhas = [
    { ref: 'Jo 1.1', gr: 'Ἐν ἀρχῇ ἦν ὁ λόγος', v: 'ἦν', sent: 'o Verbo já existia', c: AZUL },
    { ref: 'Jo 1.3', gr: 'πάντα δι’ αὐτοῦ ἐγένετο', v: 'ἐγένετο', sent: 'todas as coisas vieram a existir', c: LARANJA },
    { ref: 'Jo 1.6', gr: 'Ἐγένετο ἄνθρωπος', v: 'Ἐγένετο', sent: 'surgiu um homem: João Batista', c: LARANJA },
    { ref: 'Jo 1.14', gr: 'ὁ λόγος σὰρξ ἐγένετο', v: 'ἐγένετο', sent: 'o Verbo se tornou carne', c: VERDE },
  ];
  return (
    <Quadro cor={LARANJA} titulo="“Era” × “veio a ser”: dois verbos no prólogo de João"
      simples="João usa “era” (sempre existiu, sem começo) para o Verbo, e “veio a ser” (começou a existir) para a criação e para João Batista. No versículo 14, aquele que sempre “era” passa também a “ser” homem: Deus entra na história sem deixar de ser Deus.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 12, marginBottom: 16 }}>
        <Card cor={AZUL} style={{ borderWidth: 2 }}>
          <div style={monoS(AZUL)}>Imperfeito · existência contínua</div>
          <div style={{ margin: '8px 0' }}><Orig t="ἦν" size={40} cor={AZUL} /></div>
          <div style={{ height: 10, borderRadius: 6, background: `linear-gradient(90deg, ${AZUL}10, ${AZUL}, ${AZUL})` }} />
          <p style={{ ...p, marginTop: 8 }}>uma linha sem começo: <b style={{ color: '#fff' }}>“já existia”</b></p>
        </Card>
        <Card cor={LARANJA} style={{ borderWidth: 2 }}>
          <div style={monoS(LARANJA)}>Aoristo · começo de existência</div>
          <div style={{ margin: '8px 0' }}><Orig t="ἐγένετο" size={40} cor={LARANJA} /></div>
          <div style={{ height: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ flex: 1, height: 2, background: `${LARANJA}40` }} /><span style={{ width: 14, height: 14, borderRadius: '50%', background: LARANJA }} /><span style={{ flex: 1, height: 2, background: `${LARANJA}40` }} />
          </div>
          <p style={{ ...p, marginTop: 8 }}>um ponto no tempo: <b style={{ color: '#fff' }}>“veio a ser”</b></p>
        </Card>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {linhas.map(l => (
          <div key={l.ref} style={{ display: 'grid', gridTemplateColumns: '70px 1fr', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 12, background: `${l.c}12`, borderLeft: `4px solid ${l.c}` }}>
            <span style={monoS(l.c, 12)}>{l.ref}</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 14px' }}>
              <Pal t={l.gr} size={24} destaques={[l.v]} corDestaque={l.c} />
              <span style={{ fontSize: 15.5, color: 'rgba(230,238,255,0.85)' }}>→ {l.sent}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, alignItems: 'center', padding: 16, borderRadius: 16, background: `${CIANO}10`, border: `1px solid ${CIANO}45` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'clamp(28px,4vw,40px)' }}>
          <span title="o Verbo">💬</span><span style={{ color: CIANO, fontSize: 26 }}>⇄</span><span title="o Pai">☀️</span>
        </div>
        <div>
          <div style={monoS(CIANO)}>A preposição πρός · v. 1b</div>
          <div style={{ margin: '6px 0' }}><Pal t="ὁ λόγος ἦν πρὸς τὸν θεόν" size={24} destaques={['πρὸς']} corDestaque={CIANO} /></div>
          <p style={p}>“junto de”, “voltado para” Deus: duas pessoas em comunhão. O Verbo é Deus (v. 1c), mas não é o Pai.</p>
        </div>
      </div>
    </Quadro>
  );
}

/* 02 · Mateus 28 — morfologia dos quatro verbos */
function G2b() {
  const verbos: { partes: [string, string, string][]; tipo: string; pt: string; c: string }[] = [
    { partes: [['πορευ', CINZA, 'raiz: ir'], ['θέ', LARANJA, 'aoristo'], ['ντ', CIANO, 'particípio'], ['ες', ROXO, 'eles']], tipo: 'Particípio aoristo', pt: 'indo / tendo ido', c: CINZA },
    { partes: [['μαθητεύ', VERDE, 'raiz: discípulo'], ['σα', LARANJA, 'aoristo'], ['τε', ROSA, 'ordem: vós']], tipo: '★ Imperativo aoristo', pt: 'fazei discípulos!', c: VERDE },
    { partes: [['βαπτίζ', AZUL, 'raiz: batizar'], ['οντ', CIANO, 'particípio presente'], ['ες', ROXO, 'eles']], tipo: 'Particípio presente', pt: 'batizando', c: AZUL },
    { partes: [['διδάσκ', AZUL, 'raiz: ensinar'], ['οντ', CIANO, 'particípio presente'], ['ες', ROXO, 'eles']], tipo: 'Particípio presente', pt: 'ensinando', c: AZUL },
  ];
  return (
    <Quadro cor={VERDE} titulo="Raio-X dos quatro verbos da Grande Comissão"
      simples="as terminações contam a história. O final -σατε é de ordem: “fazei!”. Os finais -οντες e -θέντες são de particípio, como o nosso “-ndo”: “indo”, “batizando”, “ensinando”. Eles se apoiam na ordem principal, como galhos no tronco.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 12 }}>
        {verbos.map(v => (
          <Card key={v.tipo + v.pt} cor={v.c} style={{ textAlign: 'center', ...(v.c === VERDE ? { borderWidth: 2, boxShadow: `0 0 26px ${VERDE}35` } : {}) }}>
            <div style={{ ...monoS(v.c), marginBottom: 10 }}>{v.tipo}</div>
            <Morfo partes={v.partes} />
            <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', marginTop: 8 }}>{v.pt}</div>
          </Card>
        ))}
      </div>
    </Quadro>
  );
}

/* 02 · Mateus 28 — os quatro “todos” e a virada de Mt 10 */
function G2c() {
  const todos = [
    { gr: 'πᾶσα ἐξουσία', pt: 'toda a autoridade', ref: 'v. 18', c: OURO },
    { gr: 'πάντα τὰ ἔθνη', pt: 'todas as nações', ref: 'v. 19', c: VERDE },
    { gr: 'πάντα ὅσα ἐνετειλάμην', pt: 'tudo o que ordenei', ref: 'v. 20', c: AZUL },
    { gr: 'πάσας τὰς ἡμέρας', pt: 'todos os dias', ref: 'v. 20', c: ROXO },
  ];
  return (
    <Quadro cor={OURO} titulo="Os quatro “todos” de Mateus 28.18-20"
      simples="a comissão é cercada pela palavra “todo”: Jesus tem toda a autoridade, envia a todas as nações, manda ensinar tudo e promete estar presente todos os dias. Antes (Mt 10), a missão era só para Israel; agora é para o mundo.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 10 }}>
        {todos.map((t, i) => (
          <Card key={t.gr} cor={t.c} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: t.c }}>{i + 1}</div>
            <Pal t={t.gr} size={24} destaques={[t.gr.split(' ')[0]]} corDestaque={t.c} centro />
            <div style={{ fontSize: 17, fontWeight: 900, color: '#fff', marginTop: 4 }}>{t.pt}</div>
            <div style={monoS(t.c, 11.5)}>{t.ref}</div>
          </Card>
        ))}
      </div>
      <div className="gg-mt" style={{ marginTop: 16 }}>
        <Card cor={ROSA}>
          <div style={monoS(ROSA)}>Antes · Mt 10.5-6</div>
          <div style={{ margin: '6px 0' }}><Pal t="Εἰς ὁδὸν ἐθνῶν μὴ ἀπέλθητε" size={21} destaques={['ἐθνῶν']} corDestaque={ROSA} /></div>
          <p style={{ ...p, fontSize: 15 }}>“Não tomeis o caminho dos gentios”: ide às ovelhas perdidas de Israel.</p>
        </Card>
        <span className="gg-seta-h" style={{ color: VERDE }}>→</span>
        <Card cor={VERDE} style={{ borderWidth: 2 }}>
          <div style={monoS(VERDE)}>Depois · Mt 28.19</div>
          <div style={{ margin: '6px 0' }}><Pal t="πάντα τὰ ἔθνη" size={21} destaques={['ἔθνη']} corDestaque={VERDE} /></div>
          <p style={{ ...p, fontSize: 15 }}>A mesma palavra, ἔθνη, agora é o alvo da missão: judeus e gentios.</p>
        </Card>
      </div>
    </Quadro>
  );
}

/* 04 · João 21 — os dois verbos para as mesmas pessoas */
function G4b() {
  const pares = [
    { quem: 'O Pai ama o Filho', ic: '☀️', a: ['Jo 3.35', 'ὁ πατὴρ ἀγαπᾷ τὸν υἱόν', 'ἀγαπᾷ'], f: ['Jo 5.20', 'ὁ γὰρ πατὴρ φιλεῖ τὸν υἱὸν', 'φιλεῖ'] },
    { quem: 'Jesus ama Lázaro', ic: '🪦', a: ['Jo 11.5', 'ἠγάπα δὲ ὁ Ἰησοῦς … τὸν Λάζαρον', 'ἠγάπα'], f: ['Jo 11.3', 'ἴδε ὃν φιλεῖς ἀσθενεῖ', 'φιλεῖς'] },
    { quem: 'O discípulo amado', ic: '🫂', a: ['Jo 13.23', 'ὃν ἠγάπα ὁ Ἰησοῦς', 'ἠγάπα'], f: ['Jo 20.2', 'ὃν ἐφίλει ὁ Ἰησοῦς', 'ἐφίλει'] },
  ];
  return (
    <Quadro cor={ROXO} titulo="Teste de concordância: como João usa os dois verbos?"
      simples="antes de concluir que os dois verbos são muito diferentes, o exegeta confere como o próprio João os usa. E João usa os dois para as mesmas pessoas: o Pai e o Filho, Jesus e Lázaro, Jesus e o discípulo amado. Por isso Carson conclui que, aqui, a troca é sobretudo de estilo.">
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 10, marginBottom: 6 }}>
        <div style={{ ...monoS(AZUL), textAlign: 'center' }}>ἀγαπάω</div>
        <div style={{ ...monoS(ROXO), textAlign: 'center' }}>φιλέω</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {pares.map(x => (
          <div key={x.quem}>
            <div style={{ textAlign: 'center', fontWeight: 900, color: '#fff', fontSize: 17, marginBottom: 6 }}>{x.ic} {x.quem}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 10 }}>
              {[[x.a, AZUL], [x.f, ROXO]].map(([[r, g, v], c]) => (
                <Card key={r as string} cor={c as string}>
                  <div style={monoS(c as string, 11.5)}>{r as string}</div>
                  <div style={{ marginTop: 6 }}><Pal t={g as string} size={21} destaques={[v as string]} corDestaque={c as string} /></div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Quadro>
  );
}

/* 05 · Romanos 12.2 — as ocorrências no NT */
function G5b() {
  return (
    <Quadro cor={CIANO} titulo="Onde mais aparecem os dois verbos no Novo Testamento"
      simples="o verbo de “transformar” só aparece quatro vezes no NT: duas para Jesus transfigurado no monte e duas para os crentes. O verbo de “se amoldar” aparece duas vezes, sempre como algo a evitar. Paulo usa para o crente a palavra da glória de Cristo no monte.">
      <div style={{ ...monoS(VERDE), marginBottom: 8 }}>μεταμορφόω · transformar · 4 vezes</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 10, marginBottom: 16 }}>
        {[
          ['Mt 17.2', 'καὶ μετεμορφώθη ἔμπροσθεν αὐτῶν', 'μετεμορφώθη', '✨ Jesus no monte', OURO],
          ['Mc 9.2', 'καὶ μετεμορφώθη ἔμπροσθεν αὐτῶν', 'μετεμορφώθη', '✨ Jesus no monte', OURO],
          ['Rm 12.2', 'ἀλλὰ μεταμορφοῦσθε', 'μεταμορφοῦσθε', '🫴 os crentes, hoje', VERDE],
          ['2Co 3.18', 'μεταμορφούμεθα ἀπὸ δόξης εἰς δόξαν', 'μεταμορφούμεθα', '🫴 de glória em glória', VERDE],
        ].map(([r, g, v, q, c]) => (
          <Card key={r} cor={c}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><span style={monoS(c, 11.5)}>{r}</span><span style={{ fontSize: 14, color: '#fff' }}>{q}</span></div>
            <div style={{ marginTop: 6 }}><Pal t={g} size={21} destaques={[v]} corDestaque={c} /></div>
          </Card>
        ))}
      </div>
      <div style={{ ...monoS(ROSA), marginBottom: 8 }}>συσχηματίζω · amoldar-se · 2 vezes</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 10 }}>
        {[
          ['Rm 12.2', 'μὴ συσχηματίζεσθε τῷ αἰῶνι τούτῳ', 'συσχηματίζεσθε', 'ao mundo presente'],
          ['1Pe 1.14', 'μὴ συσχηματιζόμενοι ταῖς … ἐπιθυμίαις', 'συσχηματιζόμενοι', 'aos desejos antigos'],
        ].map(([r, g, v, q]) => (
          <Card key={r} cor={ROSA}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><span style={monoS(ROSA, 11.5)}>{r}</span><span style={{ fontSize: 14, color: '#fff' }}>✕ {q}</span></div>
            <div style={{ marginTop: 6 }}><Pal t={g} size={21} destaques={[v]} corDestaque={ROSA} /></div>
          </Card>
        ))}
      </div>
    </Quadro>
  );
}

/* 05 · Romanos 12.2 — o fluxo do versículo */
function G5c() {
  const passos = [
    { rot: 'Não faça', gr: 'μὴ συσχηματίζεσθε τῷ αἰῶνι τούτῳ', pt: 'não vos amoldeis a esta era', c: ROSA, ic: '✕' },
    { rot: 'Deixe acontecer', gr: 'ἀλλὰ μεταμορφοῦσθε', pt: 'mas deixai-vos transformar', c: VERDE, ic: '✓' },
    { rot: 'Por qual meio?', gr: 'τῇ ἀνακαινώσει τοῦ νοός', pt: 'pela renovação da mente', c: CIANO, ic: '🧠' },
    { rot: 'Para quê?', gr: 'εἰς τὸ δοκιμάζειν ὑμᾶς', pt: 'para que experimenteis', c: OURO, ic: '🎯' },
    { rot: 'O quê?', gr: 'τὸ θέλημα τοῦ θεοῦ', pt: 'a vontade de Deus: boa, agradável e perfeita', c: LIMA, ic: '👑' },
  ];
  return (
    <Quadro cor={VERDE} titulo="O caminho do versículo: proibição, ordem, meio e alvo"
      simples="Paulo diz o que evitar (o molde do mundo), o que receber (a transformação), como ela acontece (a mente renovada pela Palavra) e para que serve (conhecer e aprovar a vontade de Deus na prática).">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {passos.map((s, i) => (
          <div key={s.rot}>
            <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 14, background: `${s.c}14`, border: `1px solid ${s.c}50` }}>
              <span style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: '#0a0f1e', background: s.c }}>{s.ic}</span>
              <div>
                <div style={monoS(s.c, 11.5)}>{s.rot}</div>
                <Pal t={s.gr} size={22} />
                <div style={{ fontSize: 15.5, color: '#fff' }}>{s.pt}</div>
              </div>
            </div>
            {i < passos.length - 1 && <div style={{ textAlign: 'center', color: CINZA, fontSize: 18, lineHeight: 1.3 }}>↓</div>}
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 10, marginTop: 14 }}>
        <Card cor={VERDE}><div style={monoS(VERDE)}>Imperativo presente</div><div style={{ height: 8, borderRadius: 4, background: VERDE, margin: '10px 0' }} /><p style={{ ...p, fontSize: 15 }}>uma linha contínua: processo de toda a vida</p></Card>
        <Card cor={CINZA}><div style={monoS(CINZA)}>Se fosse aoristo</div><div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}><span style={{ width: 16, height: 16, borderRadius: '50%', background: CINZA }} /></div><p style={{ ...p, fontSize: 15 }}>um ponto: mudança de uma vez só</p></Card>
      </div>
    </Quadro>
  );
}

/* 06 · João 3.16 — a estrutura do versículo */
function G6b() {
  const blocos = [
    { rot: '1 · A causa', gr: 'Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον', pt: 'assim Deus amou o mundo', nota: 'ἠγάπησεν: aoristo, um amor demonstrado num ato', c: AZUL, d: ['ἠγάπησεν'] },
    { rot: '2 · O fato', gr: 'ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν', pt: 'de modo que deu o seu Filho unigênito', nota: 'ὥστε + indicativo: um resultado real, que aconteceu na história', c: OURO, d: ['ὥστε', 'ἔδωκεν'] },
    { rot: '3 · O alcance', gr: 'ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν', pt: 'para que todo o que nele crê', nota: 'πιστεύων: particípio presente, a fé que continua crendo', c: VERDE, d: ['πᾶς', 'πιστεύων'] },
    { rot: '4 · Os dois destinos', gr: 'μὴ ἀπόληται ἀλλὰ ἔχῃ ζωὴν αἰώνιον', pt: 'não pereça, mas tenha a vida eterna', nota: 'ἔχῃ: presente, a vida eterna começa já', c: ROXO, d: ['ἀπόληται', 'ἔχῃ'] },
  ];
  return (
    <Quadro cor={OURO} titulo="As quatro partes de João 3.16"
      simples="o versículo é uma corrente de quatro elos: Deus amou; por isso deu o Filho; para que todo o que crê; não se perca, mas tenha a vida. Cada elo é marcado por uma palavrinha grega: οὕτως, ὥστε, ἵνα e ἀλλά.">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {blocos.map((b, i) => (
          <div key={b.rot}>
            <div style={{ padding: '12px 14px', borderRadius: 14, background: `linear-gradient(110deg, ${b.c}22, rgba(8,14,34,0.9) 70%)`, borderLeft: `5px solid ${b.c}` }}>
              <div style={monoS(b.c)}>{b.rot}</div>
              <div style={{ margin: '6px 0' }}><Pal t={b.gr} size={23} destaques={b.d} corDestaque={b.c} /></div>
              <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff' }}>{b.pt}</div>
              <div style={{ fontSize: 14.5, color: 'rgba(230,238,255,0.75)', marginTop: 2 }}><TextoOriginal t={b.nota} trCor={b.c} /></div>
            </div>
            {i < blocos.length - 1 && <div style={{ textAlign: 'center', color: CINZA, fontSize: 18, lineHeight: 1.3 }}>↓</div>}
          </div>
        ))}
      </div>
      <div className="gg-mt" style={{ marginTop: 14 }}>
        <Card cor={ROSA} style={{ textAlign: 'center' }}><div style={{ fontSize: 26 }}>🥀</div><Orig t="ἀπόληται" size={24} cor={ROSA} /><p style={{ ...p, fontSize: 15 }}>perecer, perder-se</p></Card>
        <span className="gg-seta-h" style={{ color: CINZA }}>⇄</span>
        <Card cor={VERDE} style={{ textAlign: 'center', borderWidth: 2 }}><div style={{ fontSize: 26 }}>🌱</div><Orig t="ζωὴν αἰώνιον" size={24} cor={VERDE} /><p style={{ ...p, fontSize: 15 }}>vida eterna, já agora</p></Card>
      </div>
    </Quadro>
  );
}

const GRAFICOS: (() => ReactNode)[][] = [
  [G1, FunilLogos, G1b],
  [G2, G2b, G2c],
  [G4, G4b],
  [G5, G5b, G5c],
  [G6, G6b],
];
export function InfograficoCaso({ i }: { i: number }) {
  return <>{(GRAFICOS[i] ?? []).map((G, k) => <G key={k} />)}</>;
}
