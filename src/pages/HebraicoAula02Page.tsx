import { useState, type CSSProperties, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VideoAula from '../components/VideoAula';
import { HEBRAICO_AULA_02 } from '../data/compartilharAulas';
import { FAM, FIN, NOTAS_A02 } from '../data/hebraicoAula02';
import {
  BG, OURO, AZUL, VERDE, ROXO, ROSA, CINZA, COR_FAM, FONTE_HE, FONTE_LETRA, mono, txt,
  LETRAS, POR_KEY, POR_CH, FINAIS, NORMAL_DE, NOME_FAM, ORDEM_ALFABETO, ORDEM_FAMILIAS, VERSO,
  AcentosCtx, Nota, NaoBiblico, B, PalavraHe, Versiculo, Legenda, Cartao,
  lerNotas, gravarNotas, dominada, type Notas, type Modo, type Letra,
} from '../components/hebraicoAula02/base';
import { Demonstracao, Pratica } from '../components/hebraicoAula02/Quadros';
import Exercicios from '../components/hebraicoAula02/Exercicios';
import EstudoDaLetra from '../components/hebraicoAula02/Estudo';

/* Hebraico Bíblico · Nível 1 · Aula 02 — Alfabeto e escrita.
   22 letras + 5 formas finais, com caligrafia dinâmica e metodologia ativa.
   Todo texto bíblico segue a BHS (Códice de Leningrado B19ᴬ), em src/data/hebraicoAula02.ts.
   Tudo na página segue a letra escolhida no seletor do topo. */

const VOLTAR = '/teologia/area/exegetica?trilha=hebraico';
/** Link da videoaula no YouTube. Vazio = “Em breve”. */
const VIDEO_AULA = '';
/** Detalhes do e-book (atualizar ao gerar de novo o PDF). */
const EBOOK_INFO = 'PDF · 22 páginas · 8,5 MB · colorido';
/** Roteiro didático da página: cada etapa é uma seção numerada. */
const ETAPAS = ['Escolha a letra', 'Caligrafia', 'Ficha da letra', 'A letra no texto', 'Exercícios', 'Para fixar'];
const irPara = (n: number) => document.getElementById(n === 2 ? 'quadros' : `etapa-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const CSS_A02 = `
  .a2 button { font-family: inherit; }
  .a2 :focus-visible { outline: 3px solid ${AZUL}; outline-offset: 3px; }
  .a2-btn { all: unset; box-sizing: border-box; cursor: pointer; min-height: 44px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; border-radius: 12px; font-weight: 800; font-size: 15.5px; }
  .a2-btn:disabled { opacity: .35; cursor: default; }
  .a2-botoes { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 12px; }
  .a2-quadros { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .a2-canvas { display: block; width: 100%; aspect-ratio: 1 / 1; border-radius: 16px; background: radial-gradient(ellipse at 50% 40%, rgba(96,165,250,0.08), rgba(0,0,0,0.35) 75%); border: 1px solid rgba(255,255,255,0.1); }
  .a2-desenho { touch-action: none; cursor: crosshair; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
  .a2 button, .a2 a { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  .a2 { overflow-wrap: anywhere; }
  .a2 [lang="he"] { overflow-wrap: normal; }
  @media (hover: hover) and (pointer: fine) {
    .a2-letra:hover { transform: translateY(-2px); }
    .a2-tecla:hover { background: rgba(251,191,36,0.16); border-color: ${OURO}; }
    .a2-grupo:hover { background: rgba(192,132,252,0.18); }
  }
  .a2-tecla:active, .a2-opcao:active, .a2-peca:active, .a2-letra:active { transform: scale(0.96); }
  .a2-letras { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 8px; }
  .a2-letra { all: unset; box-sizing: border-box; cursor: pointer; position: relative; min-height: 84px; padding: 6px 4px; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-align: center; transition: transform .15s, background .15s; }
  .a2-ficha { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 16px; }
  .a2-dados { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
  .a2-teclado { display: grid; grid-template-columns: repeat(auto-fill, minmax(48px, 1fr)); gap: 6px; margin-top: 12px; }
  .a2-tecla { all: unset; box-sizing: border-box; cursor: pointer; min-height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 10px; font-family: ${FONTE_LETRA}; font-size: 26px; color: #fff; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.16); }
  .a2-opcoes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr)); gap: 10px; margin-top: 12px; }
  .a2-opcoes-largas { grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); }
  .a2-opcao { all: unset; box-sizing: border-box; cursor: pointer; min-height: 56px; padding: 10px; border-radius: 14px; border: 1px solid; display: flex; align-items: center; justify-content: center; text-align: center; font-weight: 800; font-size: 17px; color: #fff; }
  .a2-lista { display: flex; flex-wrap: wrap; gap: 8px; }
  .a2-chip { all: unset; box-sizing: border-box; cursor: pointer; min-height: 44px; padding: 8px 14px; border-radius: 99px; border: 1px solid; font-size: 14.5px; font-weight: 700; color: #fff; display: inline-flex; align-items: center; }
  .a2-grupo { all: unset; cursor: pointer; padding: 0 1px; min-height: 44px; }
  .a2-peca { all: unset; box-sizing: border-box; cursor: pointer; min-width: 52px; min-height: 56px; padding: 2px 10px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.18); }
  .a2-memoria { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  .a2-carta { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; height: clamp(110px, 15vw, 140px); border-radius: 16px; border: 1px solid; display: flex; align-items: center; justify-content: center; text-align: center; padding: 6px; transition: background .2s, border-color .2s; }
  .a2-identidade { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 8px; }
  .a2-sinais { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 10px; }
  .a2-sinal { all: unset; box-sizing: border-box; cursor: pointer; min-height: 120px; padding: 8px; border-radius: 16px; border: 1px solid; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #fff; text-align: center; transition: background .15s, border-color .15s; }
  .a2-pisca { animation: a2-pisca 0.9s ease-out; }
  @keyframes a2-pisca { 0% { color: ${OURO}; text-shadow: 0 0 28px ${OURO}; transform: scale(1.08); } 100% { color: #fff; text-shadow: none; transform: scale(1); } }
  .a2-fixar { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 14px; }
  @media (max-width: 940px) { .a2-ficha { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 760px) {
    .a2-sinal-det { grid-template-columns: minmax(0, 1fr) !important; text-align: center; }
    .a2-quadros, .a2-ficha { grid-template-columns: minmax(0, 1fr); }
    .a2-memoria { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .a2-canvas { max-width: 460px; margin: 0 auto; }
  }
  @media (max-width: 400px) {
    .a2-letras { grid-template-columns: repeat(auto-fill, minmax(68px, 1fr)); }
    .a2-teclado { grid-template-columns: repeat(6, minmax(0, 1fr)); }
    .a2-btn { padding: 10px 13px; font-size: 15px; }
  }
  @media (prefers-reduced-motion: reduce) { .a2-letra, .a2-carta, .a2-sinal { transition: none; } .a2-pisca { animation: none; } .a2-letra:hover { transform: none; } }
`;

function Titulo({ cor, kicker, children, id, n }: { cor: string; kicker: string; children: ReactNode; id?: string; n?: number }) {
  return (
    <div id={id ?? (n ? `etapa-${n}` : undefined)} style={{ marginBottom: 18, scrollMarginTop: 90 }}>
      <div style={{ ...mono(cor, 13), marginBottom: 6 }}>{n ? `Etapa ${n} de ${ETAPAS.length} · ` : ''}{kicker}</div>
      <h2 style={{ margin: 0, fontSize: 'clamp(26px,3.6vw,38px)', fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>
        {n && <span style={{ color: cor, marginRight: 10 }}>{n}.</span>}{children}
      </h2>
    </div>
  );
}

/* ─── Seletor ──────────────────────────────────────────────────────── */
function BotaoLetra({ l, ativa, feita, onClick }: { l: Letra; ativa: boolean; feita: boolean; onClick: () => void }) {
  const cor = COR_FAM[l.fam];
  return (
    <button type="button" className="a2-letra" onClick={onClick} aria-pressed={ativa} aria-label={`${l.nome}${feita ? ' (dominada)' : ''}`}
      style={{ background: ativa ? `${cor}30` : 'rgba(255,255,255,0.03)', border: `${ativa ? 2 : 1}px solid ${ativa ? cor : cor + '45'}`, boxShadow: ativa ? `0 0 22px ${cor}45` : 'none' }}>
      {feita && <span aria-hidden style={{ position: 'absolute', top: 6, right: 6, width: 9, height: 9, borderRadius: '50%', background: VERDE, boxShadow: `0 0 8px ${VERDE}` }} />}
      <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 34, lineHeight: 1.1, color: '#fff' }}>{l.ch}</span>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: ativa ? '#fff' : 'rgba(230,238,255,0.75)', lineHeight: 1.2 }}>{l.nome}</span>
    </button>
  );
}

function Seletor({ atual, ordem, setOrdem, escolher, notas }: { atual: string; ordem: 'fam' | 'abc'; setOrdem: (o: 'fam' | 'abc') => void; escolher: (k: string) => void; notas: Notas }) {
  return (
    <section aria-label="Seletor de letras" style={{ padding: 'clamp(14px,2.4vw,22px)', borderRadius: 22, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={mono(OURO, 12.5)}>Escolha a letra · tudo abaixo segue a sua escolha</span>
        <div role="radiogroup" aria-label="Ordenação" style={{ display: 'flex', gap: 6 }}>
          {([['fam', 'Por famílias'], ['abc', 'Ordem do alfabeto']] as const).map(([k, t]) => (
            <button key={k} type="button" role="radio" aria-checked={ordem === k} className="a2-btn" onClick={() => setOrdem(k)}
              style={{ fontSize: 14, background: ordem === k ? OURO : 'transparent', color: ordem === k ? '#0a0f1e' : '#fff', border: `1px solid ${ordem === k ? OURO : 'rgba(255,255,255,0.2)'}` }}>{t}</button>
          ))}
        </div>
      </div>
      {ordem === 'abc' ? (
        <div className="a2-letras">{ORDEM_ALFABETO.map(k => <BotaoLetra key={k} l={POR_KEY[k]} ativa={k === atual} feita={dominada(notas, k)} onClick={() => escolher(k)} />)}</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 12 }}>
          {FAM.map(([id, nome, desc]) => (
            <div key={id} style={{ padding: 10, borderRadius: 16, border: `1px solid ${COR_FAM[id]}40`, background: `${COR_FAM[id]}0d` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                <b style={{ color: COR_FAM[id], fontSize: 15.5 }}>{nome}</b>
                <span style={{ fontSize: 12.5, color: CINZA }}>{desc}</span>
              </div>
              <div className="a2-letras">{LETRAS.filter(l => l.fam === id).map(l => <BotaoLetra key={l.key} l={l} ativa={l.key === atual} feita={dominada(notas, l.key)} onClick={() => escolher(l.key)} />)}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* ─── Ficha da letra ───────────────────────────────────────────────── */
function Dado({ rot, children, cor = CINZA }: { rot: ReactNode; children: ReactNode; cor?: string }) {
  return (
    <div style={{ padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ ...mono(cor, 10.5), marginBottom: 4 }}>{rot}</div>
      <div style={{ fontSize: 15.5, color: '#fff', lineHeight: 1.45 }}>{children}</div>
    </div>
  );
}

function Ficha({ l, escolher }: { l: Letra; escolher: (k: string) => void }) {
  const cor = COR_FAM[l.fam];
  const ex = VERSO[l.exemplo[0]]?.palavras[l.exemplo[1]];
  const final = FIN[l.key] ? POR_KEY[FIN[l.key]] : null;
  const normal = FINAIS.has(l.key) ? POR_KEY[NORMAL_DE[l.key]] : null;
  return (
    <div className="a2-ficha">
      <Cartao cor={cor} kicker={`3.1 · Ficha da letra · família ${NOME_FAM[l.fam]}`}>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
          <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 'clamp(90px,12vw,128px)', lineHeight: 1, color: '#fff', textShadow: `0 0 40px ${cor}70`, padding: '0 10px' }}>{l.ch}</span>
          <div>
            <div style={{ fontSize: 30, fontWeight: 900, color: '#fff' }}>{l.nome}</div>
            <div lang="he" dir="rtl" style={{ fontFamily: FONTE_HE, fontSize: 28, color: cor, textAlign: 'left' }}>{l.nomeHe}</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}>
              <span style={{ fontSize: 13, color: CINZA }}>nome tradicional da letra</span><NaoBiblico />
            </div>
          </div>
        </div>
        <div className="a2-dados" style={{ marginTop: 14 }}>
          <Dado rot="Transliteração SBL" cor={cor}><span style={{ fontFamily: 'var(--font-mono)', fontSize: 18 }}>{l.sbl}</span></Dado>
          <Dado rot="Som" cor={cor}>{l.som}</Dado>
          <Dado rot={<>Valor numérico<Nota n={4} /></>} cor={cor}><span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, color: cor }}>{l.valor}</span></Dado>
          <Dado rot="Família" cor={cor}>{NOME_FAM[l.fam]}</Dado>
        </div>
        <p style={{ ...txt, fontSize: 16, marginTop: 12 }}><b style={{ color: cor }}>Observe: </b>{l.nota}</p>
        {(final || normal) && (
          <p style={{ ...txt, fontSize: 15.5, marginTop: 8 }}>
            {final ? <>Forma final: </> : <>Forma normal: </>}
            <button type="button" className="a2-btn" onClick={() => escolher((final ?? normal)!.key)} style={{ padding: '4px 12px', minHeight: 44, border: `1px solid ${cor}70`, color: '#fff' }}>
              <B c={(final ?? normal)!.ch} cor={cor} /> {(final ?? normal)!.nome}
            </button>
            {final ? ' — usada só no fim da palavra.' : ' — usada no começo e no meio da palavra.'}
          </p>
        )}
        {l.conf && (
          <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 14, background: 'rgba(251,113,133,0.08)', border: `1px solid ${ROSA}55` }}>
            <div style={{ ...mono(ROSA, 11.5), marginBottom: 8 }}>Não confunda</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[...l.conf].map(c => POR_CH[c]).filter(Boolean).map(x => (
                <button key={x.key} type="button" className="a2-btn" onClick={() => escolher(x.key)} aria-label={`Estudar ${x.nome}`}
                  style={{ border: `1px solid ${ROSA}60`, color: '#fff', padding: '6px 14px' }}>
                  <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 28, lineHeight: 1 }}>{x.ch}</span>
                  <span style={{ fontSize: 14 }}>{x.nome}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </Cartao>

      <Cartao cor={OURO} kicker="3.2 · A letra na Bíblia Hebraica">
        {ex && (
          <>
            <div style={{ ...mono(CINZA, 11), marginBottom: 6 }}>Palavra de exemplo</div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              <PalavraHe p={ex} size={50} ch={l.ch} cor={cor} comRef />
            </div>
            <div style={{ ...mono(CINZA, 11), marginBottom: 6 }}>Versículo completo</div>
            <Versiculo v={VERSO[ex.osis]} palavra={ex.i} ch={l.ch} cor={cor} size={24} />
          </>
        )}
        <Legenda />
      </Cartao>
    </div>
  );
}

/* ─── Para fixar ───────────────────────────────────────────────────── */
const letrasHe = (s: string, cor: string) => (
  <span lang="he" dir="rtl" style={{ display: 'inline-flex', gap: 12, fontFamily: FONTE_LETRA, fontSize: 34, color: cor, lineHeight: 1.2 }}>
    {[...s].map(c => <bdi key={c}>{c}</bdi>)}
  </span>
);
export function ParaFixar({ n = 6 }: { n?: number }) {
  const dt = VERSO['Deut.6.4'];
  return (
    <div className="a2-fixar">
      <Cartao cor={OURO} kicker={`${n}.1`} titulo={<>Formas finais<Nota n={7} /></>}>
        {letrasHe('ךםןףץ', OURO)}
        <p style={{ ...txt, fontSize: 15.5, marginTop: 8 }}>
          Mnemônico <bdi lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: '1.3em', color: '#fff' }}>כמנפץ</bdi> (<i>kamnapéts</i>, palavra artificial que reúne as cinco letras) <NaoBiblico />. Quatro delas descem abaixo da base; o <B c="ם" cor={OURO} /> se fecha.
        </p>
      </Cartao>
      <Cartao cor={AZUL} kicker={`${n}.2`} titulo={<>BeGaDKeFaT<Nota n={8} /></>}>
        {letrasHe('בגדכפת', AZUL)}
        <p style={{ ...txt, fontSize: 15.5, marginTop: 8 }}>Com dagesh soam oclusivas; sem ele, espirantes. A diferença audível na pronúncia acadêmica está em <B c="בּ" />/<B c="ב" />, <B c="כּ" />/<B c="כ" /> e <B c="פּ" />/<B c="פ" />.</p>
      </Cartao>
      <Cartao cor={ROSA} kicker={`${n}.3`} titulo={<>Guturais<Nota n={9} /></>}>
        {letrasHe('אהחע', ROSA)} <span style={{ fontSize: 15, color: CINZA }}>(e <B c="ר" />)</span>
        <p style={{ ...txt, fontSize: 15.5, marginTop: 8 }}>Não recebem dagesh forte e preferem vogais do tipo “a”.</p>
      </Cartao>
      <Cartao cor={VERDE} kicker={`${n}.4`} titulo={<>Letras grandes em Dt 6.4<Nota n={10} /></>}>
        <div dir="rtl" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          <PalavraHe p={dt.palavras[0]} size={34} cor={VERDE} comRef />
          <PalavraHe p={dt.palavras[5]} size={34} cor={VERDE} comRef />
        </div>
        <p style={{ ...txt, fontSize: 15.5, marginTop: 8 }}>O <B c="ע" cor={VERDE} /> de <i>shemá</i> (“Ouve”) e o <B c="ד" cor={VERDE} /> de <i>ekhád</i> (“único”) são escritos maiores no texto massorético.</p>
      </Cartao>
      <Cartao cor={ROXO} kicker={`${n}.5`} titulo={<>Sinais que não são letras<Nota n={11} /></>}>
        <p style={{ ...txt, fontSize: 15.5 }}>Acentos, maqaf <B c="־" cor={ROXO} />, paseq <B c="׀" cor={ROXO} />, sof pasuq <B c="׃" cor={ROXO} /> e as marcas de parágrafo <B c="פ" cor={ROXO} /> e <B c="ס" cor={ROXO} />. Nenhum deles faz parte do alfabeto desta aula, mas todos pertencem ao texto massorético que a tradição reformada sempre tratou com cuidado.</p>
      </Cartao>
    </div>
  );
}

/* ─── Página ───────────────────────────────────────────────────────── */
export default function HebraicoAula02Page() {
  const navigate = useNavigate();
  const [atual, setAtual] = useState('alef');
  const [ordem, setOrdem] = useState<'fam' | 'abc'>('fam');
  const [notas, setNotas] = useState<Notas>(() => lerNotas());
  const [acentos, setAcentos] = useState(true);
  const l = POR_KEY[atual];
  const cor = COR_FAM[l.fam];
  const lista = ordem === 'fam' ? ORDEM_FAMILIAS : ORDEM_ALFABETO;
  const pos = lista.indexOf(atual);
  const total = LETRAS.length;
  const feitas = LETRAS.filter(x => dominada(notas, x.key)).length;

  const escolher = (k: string) => {
    setAtual(k);
    document.getElementById('quadros')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const registrar = (modo: Modo, nota: number) => {
    setNotas(n => {
      const atualN = n[atual] ?? {};
      if ((atualN[modo] ?? 0) >= nota) return n;
      const novo = { ...n, [atual]: { ...atualN, [modo]: nota } };
      gravarNotas(novo);
      return novo;
    });
  };
  const melhor = notas[atual] ?? {};

  const navLetras = (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
      <button type="button" className="a2-btn" disabled={pos <= 0} onClick={() => escolher(lista[pos - 1])} style={{ border: `1px solid ${cor}70`, color: cor }}>← Letra anterior</button>
      <span style={{ alignSelf: 'center', ...mono(CINZA, 11.5) }}>{pos + 1} de {total} · {ordem === 'fam' ? 'por famílias' : 'ordem do alfabeto'}</span>
      <button type="button" className="a2-btn" disabled={pos >= lista.length - 1} onClick={() => escolher(lista[pos + 1])} style={{ background: cor, color: '#0a0f1e' }}>Próxima letra →</button>
    </div>
  );

  return (
    <AcentosCtx.Provider value={acentos}>
    <div className="a2 sem-justificar" style={{ minHeight: '100vh', background: BG, color: 'rgba(255,255,255,0.92)' }}>
      <style>{CSS_A02}</style>
      <Navbar />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(100px,12vw,124px) clamp(16px,4vw,40px) 0' }}>
        <button type="button" onClick={() => navigate(VOLTAR)} className="a2-btn" style={{ fontSize: 15.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: OURO, borderRadius: 999, border: `1px solid ${OURO}45`, background: `${OURO}0d`, marginBottom: 24 }}>← Hebraico Bíblico</button>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {['Teologia Exegética', 'Hebraico · Nível 1', 'Aula 02', 'Texto: BHS'].map(t => (
            <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, padding: '5px 12px', borderRadius: 9, color: '#fff', background: `${OURO}16`, border: `1px solid ${OURO}40` }}>{t}</span>
          ))}
        </div>
        <VideoAula url={VIDEO_AULA} cor={OURO} titulo="Aula 02 · Alfabeto e escrita"
          ebook={{ href: '/ebooks/ebook-aula-02-hebraico.pdf', arquivo: 'ebook-aula-02-hebraico.pdf', capa: 'א', info: EBOOK_INFO, titulo: 'Toda a Aula 02 para estudar, copiar e imprimir' }}
          compartilhar={HEBRAICO_AULA_02} />
      </div>

      {/* Cabeçalho */}
      <header style={{ position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${OURO}30`, background: `radial-gradient(ellipse 60% 90% at 85% 20%, ${OURO}22, transparent 65%), linear-gradient(180deg, #050b1c, ${BG})` }}>
        <span aria-hidden lang="he" style={{ position: 'absolute', left: '-1%', bottom: '-22%', fontFamily: FONTE_LETRA, fontSize: 'clamp(150px,26vw,320px)', color: OURO, opacity: 0.06, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>אבג</span>
        <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto', padding: 'clamp(36px,6vw,60px) clamp(16px,4vw,40px)' }}>
          <div style={{ ...mono(OURO, 13.5), marginBottom: 10 }}>Aula 02 · Alfabeto e escrita</div>
          <h1 style={{ margin: '0 0 16px', fontSize: 'clamp(34px,5.4vw,58px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em', maxWidth: 900 }}>
            22 letras e 5 formas finais.<br /><span style={{ color: OURO }}>Aprenda a ler, escrevendo.</span>
          </h1>
          <p style={{ ...txt, fontSize: 'clamp(18px,2.1vw,21px)', maxWidth: 860 }}>
            Nesta aula você conhece cada letra do alfabeto hebraico, vê a ordem dos traços, escreve com a pena e treina com palavras e versículos reais da BHS (Códice de Leningrado).<Nota n={1} /> Aprender o alfabeto é o primeiro passo para ler o Antigo Testamento na língua em que foi dado.<Nota n={2} />
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
            {ETAPAS.map((t, i) => {
              const c = [OURO, AZUL, VERDE, ROXO, ROSA, '#22d3ee'][i];
              return (
                <button key={t} type="button" className="a2-btn" onClick={() => irPara(i + 1)} aria-label={`Ir para a etapa ${i + 1}: ${t}`}
                  style={{ fontSize: 14.5, padding: '7px 12px', borderRadius: 99, color: '#fff', background: `${c}1f`, border: `1px solid ${c}60` }}>{i + 1} · {t}</button>
              );
            })}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(32px,5vw,52px) clamp(16px,4vw,40px) 90px', display: 'flex', flexDirection: 'column', gap: 'clamp(40px,6vw,64px)' }}>
        {/* 1 · Progresso + seletor */}
        <section>
          <Titulo n={1} cor={OURO} kicker="Comece aqui">Escolha a letra</Titulo>
          <p style={{ ...txt, fontSize: 16, marginBottom: 14 }}>Toque em uma letra. Todas as etapas seguintes (caligrafia, ficha, estudo e exercícios) passam a usar a letra escolhida. Comece por <B c="א" cor={OURO} /> Álef e siga as etapas na ordem.</p>
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
              <span style={{ fontSize: 16.5, fontWeight: 800, color: '#fff' }}>{feitas} de {total} letras dominadas de memória <span style={{ color: CINZA, fontWeight: 600 }}>(nota ≥ 85)</span></span>
              <span style={mono(VERDE, 12)}>{Math.round((feitas / total) * 100)}%</span>
            </div>
            <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={feitas} aria-label="Letras dominadas" style={{ height: 12, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div style={{ width: `${(feitas / total) * 100}%`, height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${VERDE}, ${OURO})`, transition: 'width .4s' }} />
            </div>
          </div>
          <Seletor atual={atual} ordem={ordem} setOrdem={setOrdem} escolher={setAtual} notas={notas} />
        </section>

        {/* Quadros */}
        <section>
          <Titulo id="quadros" n={2} cor={cor} kicker={`Caligrafia · família ${NOME_FAM[l.fam]}`}>
            Escrevendo <bdi lang="he" style={{ fontFamily: FONTE_LETRA, color: cor }}>{l.ch}</bdi> {l.nome}
          </Titulo>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
            {(['modelo', 'memoria'] as Modo[]).map(m => (
              <span key={m} style={{ fontSize: 14, color: 'rgba(230,238,255,0.8)', padding: '6px 12px', borderRadius: 99, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)' }}>
                Melhor nota {m === 'modelo' ? 'com modelo' : 'de memória'}: <b style={{ color: (melhor[m] ?? 0) >= 85 ? VERDE : '#fff' }}>{melhor[m] ?? '—'}</b>
              </span>
            ))}
            {dominada(notas, atual) && <span style={{ ...mono(VERDE, 12), padding: '6px 12px', borderRadius: 99, background: `${VERDE}18`, border: `1px solid ${VERDE}60` }}>✓ Letra dominada</span>}
          </div>
          <div className="a2-quadros">
            <Demonstracao l={l} cor={cor} />
            <Pratica l={l} cor={cor} onNota={registrar} />
          </div>
          {navLetras}
        </section>

        {/* Ficha */}
        <section>
          <Titulo n={3} cor={cor} kicker="Ficha da letra">Conheça <bdi lang="he" style={{ fontFamily: FONTE_LETRA, color: cor }}>{l.ch}</bdi> {l.nome}</Titulo>
          <Ficha l={l} escolher={escolher} />
        </section>

        {/* Estudo da letra */}
        <section>
          <Titulo n={4} cor={cor} kicker="A letra no texto">Como <bdi lang="he" style={{ fontFamily: FONTE_LETRA, color: cor }}>{l.ch}</bdi> {l.nome} funciona no texto</Titulo>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
            <button type="button" className="a2-btn" role="switch" aria-checked={acentos} onClick={() => setAcentos(a => !a)}
              style={{ border: `1px solid ${OURO}70`, color: '#fff', background: acentos ? `${OURO}22` : 'transparent' }}>
              Acentos da BHS: {acentos ? 'visíveis' : 'ocultos'}
            </button>
          </div>
          <EstudoDaLetra l={l} cor={cor} />
        </section>

        {/* Exercícios */}
        <section>
          <Titulo n={5} cor={OURO} kicker="Metodologia ativa">Exercícios com <bdi lang="he" style={{ fontFamily: FONTE_LETRA, color: OURO }}>{l.ch}</bdi> {l.nome}</Titulo>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, padding: '14px 16px', borderRadius: 16, background: 'rgba(251,191,36,0.07)', border: `1px solid ${OURO}45` }}>
            <div style={{ flex: '1 1 420px' }}>
              <p style={{ ...txt, fontSize: 16, color: '#fff', fontWeight: 700 }}>Todos os exercícios abaixo seguem a letra escolhida no topo da página.</p>
              <p style={{ ...txt, fontSize: 15.5, marginTop: 6 }}>Em vez de só ler sobre a letra, você a procura, reconhece, completa e monta dentro do próprio texto bíblico, com retorno imediato a cada tentativa. É o princípio das metodologias ativas: o aluno aprende fazendo.<Nota n={6} /></p>
            </div>
            <button type="button" className="a2-btn" role="switch" aria-checked={acentos} onClick={() => setAcentos(a => !a)}
              style={{ border: `1px solid ${OURO}70`, color: '#fff', background: acentos ? `${OURO}22` : 'transparent' }}>
              Acentos da BHS: {acentos ? 'visíveis' : 'ocultos'}
            </button>
          </div>
          <Exercicios l={l} />
          {navLetras}
        </section>

        {/* Para fixar */}
        <section>
          <Titulo n={6} cor={VERDE} kicker="Para fixar">Cinco coisas para não esquecer</Titulo>
          <ParaFixar />
        </section>

        {/* Notas */}
        <section style={{ paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
          <div style={{ ...mono(CINZA), marginBottom: 10 }}>Referências · notas (ABNT)</div>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {NOTAS_A02.map((n, i) => (
              <li key={i} id={`nota-a2-${i + 1}`} style={{ display: 'flex', gap: 10, scrollMarginTop: 100 }}>
                <span style={{ flexShrink: 0, minWidth: 22, fontWeight: 900, color: OURO, fontSize: 14.5 }}>{i + 1}</span>
                <span style={{ fontSize: 'clamp(14px,1.5vw,15px)', lineHeight: 1.6, color: 'rgba(230,238,255,0.78)', overflowWrap: 'anywhere' }}>{n}</span>
              </li>
            ))}
          </ol>
          <p style={{ ...txt, fontSize: 14, color: CINZA, marginTop: 18, padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)' } as CSSProperties}>
            Texto hebraico: Biblia Hebraica Stuttgartensia (BHS), Códice de Leningrado B19ᴬ, com consoantes, sinais vocálicos e acentos. As palavras levam transliteração didática em português e glosa conforme a ARA; a ficha da letra traz também a transliteração acadêmica SBL. A ordem dos traços é uma convenção didática sobre a forma tipográfica. O progresso fica salvo apenas neste navegador.
          </p>
        </section>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="a2-btn" onClick={() => navigate('/teologia/exegetica/hebraico/aula-01')} style={{ color: OURO, border: `1px solid ${OURO}55` }}>← Aula 01</button>
          <button type="button" className="a2-btn" onClick={() => navigate(VOLTAR)} style={{ color: OURO, border: `1px solid ${OURO}55` }}>Todas as aulas</button>
        </div>
      </main>
      <Footer />
    </div>
    </AcentosCtx.Provider>
  );
}
