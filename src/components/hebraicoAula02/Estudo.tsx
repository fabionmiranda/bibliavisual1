import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ESTUDO, type EstudoLetra, type RefPal, type RefGrupo, type Comportamento } from '../../data/hebraicoAula02Estudo';
import {
  AZUL, OURO, VERDE, ROXO, ROSA, CINZA, ERRO, mono, txt, FONTE_HE, FONTE_LETRA,
  VERS, VERSO, TODAS_PALAVRAS, contaNaPalavra, PalavraHe, Versiculo, Legenda, Cartao, Placar, B,
  type Letra, type Palavra,
} from './base';

/* Estudo aprofundado da letra: identidade, forma e pronúncia, sinais, palavra comentada, erros,
   vocabulário e dois exercícios (classificar ocorrências e resposta escrita).
   O conteúdo vem de ESTUDO (src/data/hebraicoAula02Estudo.ts); cada bloco só aparece se existir. */

const pal = ([osis, i]: RefPal): Palavra | undefined => VERSO[osis]?.palavras[i];

/* ─── Checagem: toda referência aponta para uma palavra da BHS ─────── */
let validado = false;
export function validarBHS() {
  if (validado) return;
  validado = true;
  for (const [key, e] of Object.entries(ESTUDO)) {
    const grupos: RefGrupo[] = (e.sinais?.cartoes ?? []).flatMap(c => c.ocorrencias.map(o => o.ref));
    const refs: RefPal[] = [
      ...(e.forma?.pronuncia ?? []).flatMap(c => c.exemplos),
      ...(e.sinais?.gutural?.exemplos ?? []),
      ...grupos.map(([o, i]) => [o, i] as RefPal),
      ...(e.palavra ? [e.palavra.ref] : []),
      ...(e.erros ?? []).flatMap(x => (x.ref ? [x.ref] : [])),
    ];
    refs.forEach(r => { if (!pal(r)) console.warn(`[BHS] ${key}: referência inexistente`, r); });
    grupos.forEach(([o, i, g]) => { const p = pal([o, i]); if (p && !p.gs[g]) console.warn(`[BHS] ${key}: grupo inexistente em ${p.txt}`, [o, i, g]); });
    if (e.palavra) {
      const p = pal(e.palavra.ref);
      e.palavra.segmentos.flatMap(s => s.grupos).forEach(g => { if (p && !p.gs[g]) console.warn(`[BHS] ${key}: segmento fora da palavra`, g); });
    }
  }
}

/** Selo para letras e sinais soltos, que não são citação bíblica. */
const Didatico = () => (
  <span style={{ ...mono(CINZA, 10.5), padding: '2px 7px', borderRadius: 6, border: '1px solid rgba(148,163,184,0.4)', whiteSpace: 'nowrap' }}>forma didática</span>
);

function Sub({ cor, n, children }: { cor: string; n: string; children: ReactNode }) {
  return (
    <h3 style={{ display: 'flex', alignItems: 'baseline', gap: 10, margin: '30px 0 12px', fontSize: 'clamp(19px,2.2vw,23px)', fontWeight: 900, color: '#fff' }}>
      <span style={{ fontFamily: 'var(--font-display)', color: cor }}>{n}</span>{children}
    </h3>
  );
}

/** Cartão de texto com palavras de exemplo da BHS. */
function CartaoExemplos({ c, l, cor }: { c: Comportamento; l: Letra; cor: string }) {
  return (
    <Cartao cor={cor} titulo={c.titulo}>
      <p style={{ ...txt, fontSize: 15.5 }}>{c.texto}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 12 }}>
        {c.exemplos.map(r => { const p = pal(r); return p ? <PalavraHe key={r.join()} p={p} size={30} ch={l.ch} cor={cor} comRef /> : null; })}
      </div>
    </Cartao>
  );
}

/* ─── Identidade e função ──────────────────────────────────────────── */
function Identidade({ e, cor, n }: { e: EstudoLetra; cor: string; n: string }) {
  if (!e.identidade) return null;
  return (
    <>
      <Sub cor={cor} n={n}>Identidade e função</Sub>
      <Cartao cor={cor}>
        <div className="a2-identidade">
          {e.identidade.ficha.map(([rot, val]) => (
            <div key={rot} style={{ padding: '10px 12px', borderRadius: 12, background: 'rgba(0,0,0,0.25)', border: `1px solid ${cor}35` }}>
              <div style={{ ...mono(CINZA, 10.5), marginBottom: 4 }}>{rot}</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>{val}</div>
            </div>
          ))}
        </div>
        <p style={{ ...txt, marginTop: 14 }}>{e.identidade.texto}</p>
      </Cartao>
    </>
  );
}

/* ─── Forma e pronúncia ────────────────────────────────────────────── */
function Forma({ l, e, cor, n }: { l: Letra; e: EstudoLetra; cor: string; n: string }) {
  if (!e.forma) return null;
  const f = e.forma;
  return (
    <>
      <Sub cor={cor} n={n}>Forma e pronúncia</Sub>
      <Cartao cor={cor}>
        <div dir="rtl" style={{ display: 'flex', justifyContent: 'center', alignItems: 'stretch', gap: 'clamp(14px,4vw,40px)', flexWrap: 'wrap' }}>
          {f.comparar.map((x, k) => (
            <div key={x.ch} dir="ltr" style={{ textAlign: 'center', minWidth: 130, padding: '8px 18px 12px', borderRadius: 16, background: k === 0 ? `${cor}1a` : 'rgba(255,255,255,0.03)', border: `1px solid ${k === 0 ? cor : 'rgba(255,255,255,0.16)'}` }}>
              <span lang="he" style={{ display: 'block', fontFamily: FONTE_LETRA, fontSize: 'clamp(84px,11vw,118px)', lineHeight: 1.2, color: k === 0 ? '#fff' : 'rgba(230,238,255,0.75)' }}>{x.ch}</span>
              <span style={{ ...mono(k === 0 ? cor : CINZA, 13) }}>{x.nome}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 8 }}><Didatico /></div>
        <p style={{ ...txt, marginTop: 12 }}>{f.texto}</p>
      </Cartao>
      <div className="a2-fixar" style={{ marginTop: 14 }}>
        {f.pronuncia.map((c, k) => <CartaoExemplos key={c.titulo} c={c} l={l} cor={[cor, AZUL, ROSA][k % 3]} />)}
      </div>
    </>
  );
}

/* ─── Letra e sinais ───────────────────────────────────────────────── */
function Sinais({ l, e, cor, n }: { l: Letra; e: EstudoLetra; cor: string; n: string }) {
  const [sel, setSel] = useState(0);
  const [pisca, setPisca] = useState(0);
  const [mais, setMais] = useState(false);
  if (!e.sinais) return null;
  const todos = e.sinais.cartoes;
  const visiveis = todos.filter(s => mais || s.principal);
  const extras = todos.length - todos.filter(s => s.principal).length;
  const c = todos[Math.min(sel, todos.length - 1)];
  return (
    <>
      <Sub cor={cor} n={n}>Letra e sinais (niqqud)</Sub>
      <p style={{ ...txt, fontSize: 16, marginBottom: 12 }}>{e.sinais.intro}</p>
      <div className="a2-sinais" role="tablist" aria-label="Sinais vocálicos">
        {visiveis.map(s => {
          const k = todos.indexOf(s);
          return (
            <button key={s.nome} type="button" role="tab" aria-selected={k === sel} className="a2-sinal" onClick={() => { setSel(k); setPisca(x => x + 1); }}
              style={{ borderColor: k === sel ? cor : 'rgba(255,255,255,0.16)', background: k === sel ? `${cor}22` : 'rgba(255,255,255,0.03)' }}>
              <span lang="he" dir="rtl" style={{ fontFamily: FONTE_HE, fontSize: 44, lineHeight: 1.3, color: '#fff' }}>{s.forma}</span>
              <span style={{ fontSize: 14.5, fontWeight: 800 }}>{s.nome}</span>
              <span style={{ fontSize: 13, color: '#fcd34d', fontFamily: 'var(--font-mono)' }}>{s.leitura.split(' (')[0]}</span>
            </button>
          );
        })}
      </div>
      {extras > 0 && (
        <div className="a2-botoes">
          <button type="button" className="a2-btn" onClick={() => { if (mais && !c.principal) setSel(0); setMais(m => !m); }} style={{ border: `1px solid ${cor}70`, color: cor }}>
            {mais ? 'Mostrar só os sinais principais' : `Ver mais sinais (${extras})`}
          </button>
        </div>
      )}
      <div role="tabpanel" style={{ marginTop: 12, padding: '14px 16px', borderRadius: 16, background: 'rgba(0,0,0,0.28)', border: `1px solid ${cor}45`, display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', gap: 18, alignItems: 'center' }} className="a2-sinal-det">
        <div style={{ textAlign: 'center' }}>
          <span key={pisca} className="a2-pisca" lang="he" dir="rtl" style={{ display: 'block', fontFamily: FONTE_HE, fontSize: 84, lineHeight: 1.25, color: '#fff' }}>{c.forma}</span>
          <Didatico />
        </div>
        <div>
          <p style={{ ...txt, fontSize: 16 }}><b style={{ color: cor }}>{c.nome}</b> — {c.descricao}. Leitura: <b style={{ color: '#fcd34d' }}>{c.leitura}</b>.</p>
          <div style={{ ...mono(CINZA, 10.5), margin: '10px 0 4px' }}>{c.ocorrencias.length > 1 ? 'Ocorrências na BHS' : 'Ocorrência na BHS'}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {c.ocorrencias.map(({ ref: [o, i, g], nota }) => {
              const p = pal([o, i]);
              return p ? (
                <div key={`${o}-${i}-${g}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 260 }}>
                  <PalavraHe p={p} size={40} cor={cor} estado={k => (k === g ? 'ok' : undefined)} comRef />
                  <span style={{ fontSize: 14, color: 'rgba(230,238,255,0.75)', textAlign: 'center', marginTop: 4 }}>{nota}</span>
                </div>
              ) : null;
            })}
          </div>
        </div>
      </div>
      {e.sinais.nota && <p style={{ ...txt, fontSize: 15, marginTop: 10, fontStyle: 'italic', color: 'rgba(230,238,255,0.78)' }}>{e.sinais.nota}</p>}
      {e.sinais.gutural && <div style={{ marginTop: 14 }}><CartaoExemplos c={e.sinais.gutural} l={l} cor={ROSA} /></div>}
    </>
  );
}

/* ─── Palavra comentada ────────────────────────────────────────── */
function PalavraComentada({ e, cor, n }: { e: EstudoLetra; cor: string; n: string }) {
  const [seg, setSeg] = useState(0);
  if (!e.palavra) return null;
  const w = e.palavra;
  const p = pal(w.ref);
  if (!p) return null;
  const s = w.segmentos[seg];
  const doGrupo = (g: number) => { const k = w.segmentos.findIndex(x => x.grupos.includes(g)); if (k >= 0) setSeg(k); };
  return (
    <>
      <Sub cor={cor} n={n}>Palavra comentada</Sub>
      <Cartao cor={cor}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PalavraHe p={p} size={68} cor={cor} onGrupo={doGrupo} estado={g => (s.grupos.includes(g) ? 'ok' : undefined)} comRef />
        </div>
        <p style={{ textAlign: 'center', marginTop: 6, fontSize: 16, color: 'rgba(230,238,255,0.85)' }}>
          <b style={{ fontFamily: 'var(--font-mono)', color: '#fcd34d' }}>{w.didatica}</b> · <span style={{ color: CINZA }}>{w.sbl} (SBL)</span> · <i style={{ color: '#a7f3d0' }}>“{w.glosa}”</i>
        </p>
        <div className="a2-botoes" role="tablist" aria-label="Partes da palavra" style={{ justifyContent: 'center' }}>
          {w.segmentos.map((x, k) => (
            <button key={x.rot} type="button" role="tab" aria-selected={k === seg} className="a2-btn" onClick={() => setSeg(k)}
              style={{ minWidth: 64, fontFamily: 'var(--font-mono)', fontSize: 18, border: `1px solid ${k === seg ? AZUL : 'rgba(255,255,255,0.2)'}`, background: k === seg ? 'rgba(96,165,250,0.18)' : 'transparent', color: '#fff' }}>
              {x.rot}
            </button>
          ))}
        </div>
        <p aria-live="polite" style={{ ...txt, fontSize: 16, marginTop: 12, padding: '10px 14px', borderRadius: 12, background: 'rgba(96,165,250,0.1)', border: `1px solid ${AZUL}50` }}>{s.texto}</p>
        <ul style={{ margin: '12px 0 0', paddingLeft: 20, ...txt, fontSize: 15.5 }}>
          {w.notas.map(n => <li key={n}>{n}</li>)}
        </ul>
        <p style={{ ...txt, fontSize: 14, color: CINZA, marginTop: 8 }}>Toque nas letras da palavra ou nos botões para ver cada parte.</p>
      </Cartao>
    </>
  );
}

/* ─── Erros e consulta ─────────────────────────────────────────────── */
function Erros({ e, n }: { e: EstudoLetra; n: string }) {
  if (!e.erros?.length) return null;
  return (
    <>
      <Sub cor={ROSA} n={n}>Erros e consulta</Sub>
      <div className="a2-fixar">
        {e.erros.map(x => {
          const p = x.ref ? pal(x.ref) : undefined;
          return (
            <Cartao key={x.titulo} cor={ROSA} titulo={x.titulo}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, flexDirection: 'column', marginBottom: 8 }}>
                {x.forma && <><span lang="he" dir="rtl" style={{ fontFamily: FONTE_HE, fontSize: 46, lineHeight: 1.3, color: '#fff' }}>{x.forma}</span><Didatico /></>}
                {p && <PalavraHe p={p} size={34} comRef />}
              </div>
              <p style={{ ...txt, fontSize: 15.5 }}>{x.texto}</p>
            </Cartao>
          );
        })}
      </div>
    </>
  );
}

/* ─── Vocabulário da letra nos versículos (todas as letras) ────── */
export function Vocabulario({ l, cor }: { l: Letra; cor: string }) {
  const [todas, setTodas] = useState(false);
  const lista = useMemo(() => {
    const vistos = new Set<string>();
    return TODAS_PALAVRAS.filter(p => contaNaPalavra(p, l.ch) > 0 && !vistos.has(p.txt) && vistos.add(p.txt));
  }, [l.ch]);
  useEffect(() => setTodas(false), [l.key]);
  if (!lista.length) return <p style={txt}>Esta letra não aparece nos versículos da aula.</p>;
  const mostrar = todas ? lista : lista.slice(0, 8);
  return (
    <>
      <p style={{ ...txt, fontSize: 16, marginBottom: 12 }}>
        <b style={{ color: cor }}>{lista.length}</b> {lista.length === 1 ? 'palavra diferente' : 'palavras diferentes'} com <B c={l.ch} cor={cor} /> nos versículos da aula, cada uma na forma exata da BHS.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px 10px', padding: '12px', borderRadius: 16, background: 'rgba(0,0,0,0.25)', border: `1px solid ${cor}30` }}>
        {mostrar.map(p => <PalavraHe key={`${p.osis}-${p.i}`} p={p} size={30} ch={l.ch} cor={cor} comRef />)}
      </div>
      {lista.length > 8 && (
        <div className="a2-botoes">
          <button type="button" className="a2-btn" onClick={() => setTodas(t => !t)} style={{ border: `1px solid ${cor}70`, color: cor }}>{todas ? 'Mostrar menos' : `Ver todas (${lista.length})`}</button>
        </div>
      )}
    </>
  );
}

/** Blocos de estudo da letra (só os que existirem em ESTUDO). */
export default function EstudoDaLetra({ l, cor }: { l: Letra; cor: string }) {
  useEffect(() => { if (import.meta.env.DEV) validarBHS(); }, []);
  const e = ESTUDO[l.key];
  // numeração 4.1, 4.2… só para os blocos que a letra tem
  const blocos = [!!e?.identidade, !!e?.forma, !!e?.sinais, !!e?.palavra, !!e?.erros?.length, true];
  const num = (i: number) => `4.${blocos.slice(0, i + 1).filter(Boolean).length}`;
  return (
    <>
      {e && (
        <>
          <Identidade e={e} cor={cor} n={num(0)} />
          <Forma l={l} e={e} cor={cor} n={num(1)} />
          <Sinais key={`s-${l.key}`} l={l} e={e} cor={cor} n={num(2)} />
          <PalavraComentada key={`p-${l.key}`} e={e} cor={cor} n={num(3)} />
          <Erros e={e} n={num(4)} />
        </>
      )}
      <Sub cor={OURO} n={num(5)}>Vocabulário: a letra nos versículos da aula</Sub>
      <Vocabulario l={l} cor={cor} />
      <Legenda />
    </>
  );
}

export const temEstudo = (key: string) => Boolean(ESTUDO[key]);

/* ─── Exercício · Encontre e classifique ───────────────────────────── */
const Msg = ({ ok, children }: { ok: boolean | null; children: ReactNode }) => (
  <div aria-live="polite" style={{ marginTop: 12, padding: '10px 14px', borderRadius: 12, fontSize: 15.5, lineHeight: 1.6, color: '#fff', background: ok === null ? 'rgba(251,191,36,0.12)' : ok ? 'rgba(52,211,153,0.14)' : 'rgba(248,113,113,0.14)', border: `1px solid ${ok === null ? OURO : ok ? VERDE : ERRO}66` }}>{children}</div>
);

export function Classifique({ l }: { l: Letra }) {
  const cl = ESTUDO[l.key]?.classificar;
  const lista = useMemo(() => VERS.filter(v => v.palavras.some(p => contaNaPalavra(p, l.ch) > 0)), [l.ch]);
  const [osis, setOsis] = useState('');
  const [achados, setAchados] = useState<Set<string>>(new Set());
  const [erro, setErro] = useState('');
  const [passo, setPasso] = useState(0);
  const [resp, setResp] = useState<{ ok: boolean; id: string } | null>(null);
  const [placar, setPlacar] = useState({ ok: 0, total: 0 });
  const reinicia = (o: string) => { setOsis(o); setAchados(new Set()); setPasso(0); setResp(null); setPlacar({ ok: 0, total: 0 }); };
  useEffect(() => reinicia(lista[0]?.osis ?? ''), [lista]);
  if (!cl || !lista.length) return null;
  const v = lista.find(x => x.osis === osis) ?? lista[0];
  const occ = v.palavras.flatMap(p => p.gs.map((g, gi) => ({ p, g: gi, base: g.base })).filter(x => x.base === l.ch));
  const tudoAchado = achados.size === occ.length;
  const atual = tudoAchado ? occ[passo] : undefined;

  const toque = (p: number, g: number) => {
    if (tudoAchado) return;
    const k = `${p}-${g}`;
    if (v.palavras[p].gs[g].base === l.ch) setAchados(s => new Set(s).add(k));
    else { setErro(k); window.setTimeout(() => setErro(e => (e === k ? '' : e)), 450); }
  };
  const responder = (id: string) => {
    if (!atual || resp) return;
    const certo = cl.classe(atual.p.gs.map(x => x.t), atual.g);
    setResp({ ok: id === certo, id: certo });
    setPlacar(s => ({ ok: s.ok + (id === certo ? 1 : 0), total: s.total + 1 }));
  };
  const proxima = () => { setResp(null); setPasso(n => n + 1); };
  const certa = resp ? cl.classes.find(c => c.id === resp.id) : undefined;

  return (
    <>
      <div className="a2-lista" role="listbox" aria-label="Versículos com a letra">
        {lista.map(x => (
          <button key={x.osis} type="button" role="option" aria-selected={x.osis === v.osis} className="a2-chip" onClick={() => reinicia(x.osis)}
            style={{ background: x.osis === v.osis ? `${AZUL}2a` : 'transparent', borderColor: x.osis === v.osis ? AZUL : 'rgba(255,255,255,0.16)' }}>
            {x.nome}
          </button>
        ))}
      </div>
      <p style={{ ...txt, fontSize: 15, margin: '10px 0' }}>
        {tudoAchado
          ? <>Agora classifique cada ocorrência: <b>{cl.pergunta}</b></>
          : <>Passo 1: toque em todas as ocorrências de <B c={l.ch} cor={AZUL} /> no versículo ({achados.size} de {occ.length}).</>}
      </p>
      <Versiculo v={v} size={30} cor={AZUL} onGrupo={toque}
        estado={(p, g) => (achados.has(`${p}-${g}`) ? 'ok' : erro === `${p}-${g}` ? 'erro' : undefined)} />
      {atual && (
        <div style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <PalavraHe p={atual.p} size={46} cor={AZUL} estado={g => (g === atual.g ? 'ok' : undefined)} comRef />
          </div>
          <div className="a2-opcoes a2-opcoes-largas">
            {cl.classes.map(c => {
              const marca = resp && c.id === resp.id;
              return (
                <button key={c.id} type="button" className="a2-opcao" disabled={!!resp} onClick={() => responder(c.id)}
                  style={{ borderColor: marca ? VERDE : 'rgba(255,255,255,0.2)', background: marca ? `${VERDE}22` : 'rgba(255,255,255,0.04)' }}>{c.rot}</button>
              );
            })}
          </div>
          {resp && certa && <Msg ok={resp.ok}>{resp.ok ? 'Certo! ' : <>Não. A resposta é <b>{certa.rot.toLowerCase()}</b>. </>}{certa.explica}</Msg>}
        </div>
      )}
      {tudoAchado && passo >= occ.length && <Msg ok={placar.ok === placar.total}>Fim do versículo: {placar.ok} de {placar.total} classificações certas.</Msg>}
      <div className="a2-botoes">
        {resp && passo < occ.length - 1 && <button type="button" className="a2-btn" onClick={proxima} style={{ background: AZUL, color: '#0a0f1e' }}>Próxima ocorrência →</button>}
        {resp && passo === occ.length - 1 && <button type="button" className="a2-btn" onClick={proxima} style={{ background: AZUL, color: '#0a0f1e' }}>Ver resultado</button>}
        <button type="button" className="a2-btn" onClick={() => reinicia(v.osis)} style={{ border: `1px solid ${AZUL}70`, color: AZUL }}>Recomeçar</button>
        {placar.total > 0 && <Placar ok={placar.ok} total={placar.total} />}
      </div>
    </>
  );
}

/* ─── Exercício · Explique com suas palavras ───────────────────────── */
export function Dissertativa({ l }: { l: Letra }) {
  const d = ESTUDO[l.key]?.dissertativa;
  const [texto, setTexto] = useState('');
  const [ver, setVer] = useState(false);
  useEffect(() => { setTexto(''); setVer(false); }, [l.key]);
  if (!d) return null;
  return (
    <>
      <p style={{ ...txt, fontSize: 16, marginBottom: 10 }}>{d.pergunta}</p>
      <label htmlFor="a2-dissert" style={{ ...mono(CINZA, 11), display: 'block', marginBottom: 6 }}>Sua resposta</label>
      <textarea id="a2-dissert" value={texto} onChange={ev => setTexto(ev.target.value)} rows={5}
        style={{ width: '100%', boxSizing: 'border-box', padding: 12, borderRadius: 12, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: 16, lineHeight: 1.6, fontFamily: 'inherit', resize: 'vertical' }} />
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={() => setVer(x => !x)} style={{ background: ROXO, color: '#0a0f1e' }}>{ver ? 'Ocultar resposta-modelo' : 'Ver resposta-modelo'}</button>
      </div>
      {ver && <Msg ok={null}>{d.modelo}</Msg>}
    </>
  );
}

export const temClassificar = (key: string) => Boolean(ESTUDO[key]?.classificar);
export const temDissertativa = (key: string) => Boolean(ESTUDO[key]?.dissertativa);
