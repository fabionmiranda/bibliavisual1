import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FIN } from '../../data/hebraicoAula02';
import {
  AZUL, OURO, VERDE, ROXO, ROSA, CINZA, ERRO, mono, txt, FONTE_LETRA, POR_KEY, FINAIS, NORMAL_DE,
  VERS, VERSO, TODAS_PALAVRAS, ORDEM_ALFABETO, ocorrencias, contaNaPalavra, sorteia, embaralha, distratores,
  PalavraHe, Versiculo, Legenda, Placar, B, refPalavra, useAcentos, mostra, type Letra, type Palavra,
} from './base';
import { Classifique, Dissertativa, temClassificar, temDissertativa } from './Estudo';

/* As cinco dinâmicas da aula. Todas seguem a letra escolhida no topo da página. */

function Bloco({ n, cor, titulo, desc, children }: { n: string; cor: string; titulo: string; desc: ReactNode; children: ReactNode }) {
  return (
    <section style={{ padding: 'clamp(16px,2.6vw,24px)', borderRadius: 22, background: `linear-gradient(160deg, ${cor}18, rgba(8,14,34,0.95) 50%)`, border: `1px solid ${cor}50`, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 26, color: cor }}>{n}</span>
        <h3 style={{ margin: 0, fontSize: 'clamp(20px,2.4vw,24px)', fontWeight: 900, color: '#fff' }}>{titulo}</h3>
      </div>
      <p style={{ ...txt, fontSize: 15.5, color: 'rgba(230,238,255,0.72)', marginBottom: 14 }}>{desc}</p>
      {children}
    </section>
  );
}

const Msg = ({ ok, children }: { ok: boolean | null; children: ReactNode }) => (
  <div aria-live="polite" style={{ marginTop: 12, padding: '10px 14px', borderRadius: 12, fontSize: 15.5, lineHeight: 1.6, color: '#fff', background: ok === null ? 'rgba(251,191,36,0.12)' : ok ? 'rgba(52,211,153,0.14)' : 'rgba(248,113,113,0.14)', border: `1px solid ${ok === null ? OURO : ok ? VERDE : ERRO}66` }}>{children}</div>
);

/* ─── 1 · Complete a palavra ───────────────────────────────────────── */
function regraFinal(certa: Letra, escolhida: Letra, fim: boolean) {
  const normal = FINAIS.has(certa.key) ? POR_KEY[NORMAL_DE[certa.key]] : certa;
  const final = POR_KEY[FIN[normal.key]];
  return (
    <>Quase! <B c={escolhida.ch} /> e <B c={certa.ch} /> são a mesma letra ({normal.nome}). As letras <B c="כ" /> <B c="מ" /> <B c="נ" /> <B c="פ" /> <B c="צ" /> têm uma forma final (<B c="ך" /> <B c="ם" /> <B c="ן" /> <B c="ף" /> <B c="ץ" />), usada só no fim da palavra. Aqui a letra está {fim ? 'no fim' : 'no começo ou no meio'} da palavra, por isso a forma certa é <B c={fim ? final.ch : normal.ch} cor={VERDE} />.</>
  );
}

function Complete({ l }: { l: Letra }) {
  const occ = useMemo(() => ocorrencias(l.ch), [l.ch]);
  const [idx, setIdx] = useState(0);
  const [resp, setResp] = useState<{ ok: boolean | null; msg: ReactNode } | null>(null);
  const [acertou, setAcertou] = useState(false);
  const [placar, setPlacar] = useState({ ok: 0, total: 0 });
  const [contou, setContou] = useState(false);
  const [consultar, setConsultar] = useState(false);

  const nova = () => {
    if (!occ.length) return;
    let n = Math.floor(Math.random() * occ.length);
    if (occ.length > 1) while (n === idx) n = Math.floor(Math.random() * occ.length);
    setIdx(n); setResp(null); setAcertou(false); setContou(false); setConsultar(false);
  };
  useEffect(() => { setPlacar({ ok: 0, total: 0 }); setIdx(occ.length ? Math.floor(Math.random() * occ.length) : 0); setResp(null); setAcertou(false); setContou(false); setConsultar(false); }, [l.key, occ.length]);

  if (!occ.length) return <p style={txt}>Esta letra não aparece nos versículos da aula.</p>;
  const o = occ[Math.min(idx, occ.length - 1)];
  const fim = o.g === o.p.gs.length - 1;

  const escolher = (k: string) => {
    if (acertou) return;
    const esc = POR_KEY[k];
    const ok = esc.ch === l.ch;
    if (!contou) { setPlacar(p => ({ ok: p.ok + (ok ? 1 : 0), total: p.total + 1 })); setContou(true); }
    if (ok) { setAcertou(true); setResp({ ok: true, msg: <>Isso! A letra que falta é <B c={l.ch} cor={VERDE} /> ({l.nome}).</> }); return; }
    const par = FIN[esc.key] === l.key || FIN[l.key] === esc.key;
    setResp({ ok: false, msg: par ? regraFinal(l, esc, fim) : <>Não é <B c={esc.ch} /> ({esc.nome}). Olhe a transliteração e tente de novo.</> });
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0' }}>
        <PalavraHe p={o.p} size={46} cor={OURO} lacuna={{ g: o.g, mostrar: acertou ? o.p.gs[o.g].t : undefined }} comRef />
      </div>
      <div className="a2-teclado" dir="rtl" role="group" aria-label="Teclado com as 27 formas">
        {ORDEM_ALFABETO.map(k => (
          <button key={k} type="button" className="a2-tecla" onClick={() => escolher(k)} aria-label={POR_KEY[k].nome} title={POR_KEY[k].nome}>{POR_KEY[k].ch}</button>
        ))}
      </div>
      {resp && <Msg ok={resp.ok}>{resp.msg}</Msg>}
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={nova} style={{ background: OURO, color: '#0a0f1e' }}>Outra palavra →</button>
        <button type="button" className="a2-btn" onClick={() => setConsultar(c => !c)} style={{ border: `1px solid ${OURO}70`, color: OURO }}>{consultar ? 'Fechar o texto' : 'Consultar no texto'}</button>
        <Placar ok={placar.ok} total={placar.total} />
        <span style={mono(CINZA, 11.5)}>{occ.length} ocorrências de <B c={l.ch} /> nos versículos</span>
      </div>
      {consultar && <div style={{ marginTop: 12 }}><Versiculo v={VERSO[o.p.osis]} palavra={o.p.i} ch={acertou ? l.ch : undefined} size={24} /><Legenda /></div>}
    </>
  );
}

/* ─── 2 · Reconhecimento ───────────────────────────────────────────── */
type Tipo = 'nome' | 'letra' | 'valor' | 'final' | 'dequal' | 'palavra';
interface Pergunta { tipo: Tipo; enunciado: ReactNode; opcoes: { id: string; ver: ReactNode }[]; certa: string; explica: ReactNode }

function tiposPara(l: Letra): Tipo[] {
  const t: Tipo[] = ['nome', 'letra'];
  if (!FINAIS.has(l.key)) t.push('valor');
  if (FIN[l.key]) t.push('final');
  if (FINAIS.has(l.key)) t.push('dequal');
  if (ocorrencias(l.ch).length) t.push('palavra');
  return t;
}
const Grande = ({ c }: { c: string }) => <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 40, lineHeight: 1.2, color: '#fff' }}>{c}</span>;

function gerar(l: Letra, tipo: Tipo): Pergunta {
  const op = (ks: string[], ver: (x: Letra) => ReactNode) => embaralha(ks).map(k => ({ id: k, ver: ver(POR_KEY[k]) }));
  if (tipo === 'nome') return { tipo, enunciado: <>Qual é o nome desta letra? <Grande c={l.ch} /></>, opcoes: op([l.key, ...distratores(l.key, 3)], x => x.nome), certa: l.key, explica: <><B c={l.ch} /> é {l.nome}.</> };
  if (tipo === 'letra') return { tipo, enunciado: <>Toque na letra <b style={{ color: OURO }}>{l.nome}</b>.</>, opcoes: op([l.key, ...distratores(l.key, 3)], x => <Grande c={x.ch} />), certa: l.key, explica: <>{l.nome} é <B c={l.ch} />.</> };
  if (tipo === 'valor') {
    const vals = [l.valor];
    for (const k of [...distratores(l.key, 26, x => !FINAIS.has(x.key))]) { if (vals.length >= 4) break; if (!vals.includes(POR_KEY[k].valor)) vals.push(POR_KEY[k].valor); }
    return { tipo, enunciado: <>Qual é o valor numérico de <Grande c={l.ch} /> ({l.nome})?</>, opcoes: embaralha(vals).map(v => ({ id: String(v), ver: v })), certa: String(l.valor), explica: <>{l.nome} vale {l.valor}.</> };
  }
  if (tipo === 'final') {
    const f = POR_KEY[FIN[l.key]];
    return { tipo, enunciado: <>Qual é a forma final de <Grande c={l.ch} /> ({l.nome})?</>, opcoes: op([f.key, ...distratores(f.key, 3, x => x.key !== l.key)], x => <Grande c={x.ch} />), certa: f.key, explica: <>A forma final de <B c={l.ch} /> é <B c={f.ch} />, usada no fim da palavra.</> };
  }
  if (tipo === 'dequal') {
    const n = POR_KEY[NORMAL_DE[l.key]];
    return { tipo, enunciado: <><Grande c={l.ch} /> é a forma final de qual letra?</>, opcoes: op([n.key, ...distratores(n.key, 3, x => x.key !== l.key)], x => <Grande c={x.ch} />), certa: n.key, explica: <><B c={l.ch} /> é a forma final de <B c={n.ch} /> ({n.nome}).</> };
  }
  // palavra
  const certa = sorteia(ocorrencias(l.ch)).p;
  const outras: Palavra[] = [];
  for (const p of embaralha(TODAS_PALAVRAS)) {
    if (outras.length >= 3) break;
    if (contaNaPalavra(p, l.ch) === 0 && !outras.some(o => o.txt === p.txt)) outras.push(p);
  }
  const todas = [certa, ...outras];
  const id = (p: Palavra) => `${p.osis}:${p.i}`;
  return {
    tipo, enunciado: <>Em qual destas palavras da BHS aparece <Grande c={l.ch} /> ({l.nome})?</>,
    opcoes: embaralha(todas).map(p => ({ id: id(p), ver: <PalavraHe p={p} size={26} comRef /> })), certa: id(certa),
    explica: <>A letra aparece em <b>{certa.tr}</b> ({refPalavra(certa)}).</>,
  };
}

function Reconhecimento({ l }: { l: Letra }) {
  const ultimo = useRef<Tipo | null>(null);
  const novaPergunta = () => {
    const tipos = tiposPara(l).filter(t => t !== ultimo.current);
    const t = sorteia(tipos);
    ultimo.current = t;
    return gerar(l, t);
  };
  const [q, setQ] = useState<Pergunta>(() => novaPergunta());
  const [esc, setEsc] = useState<string | null>(null);
  const [placar, setPlacar] = useState({ ok: 0, total: 0 });
  useEffect(() => { ultimo.current = null; setQ(novaPergunta()); setEsc(null); setPlacar({ ok: 0, total: 0 }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [l.key]);

  const responder = (id: string) => {
    if (esc) return;
    setEsc(id);
    setPlacar(p => ({ ok: p.ok + (id === q.certa ? 1 : 0), total: p.total + 1 }));
  };
  return (
    <>
      <p style={{ ...txt, fontSize: 18, color: '#fff', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>{q.enunciado}</p>
      <div className={q.tipo === 'palavra' ? 'a2-opcoes a2-opcoes-largas' : 'a2-opcoes'}>
        {q.opcoes.map(o => {
          const st = esc ? (o.id === q.certa ? 'ok' : o.id === esc ? 'erro' : '') : '';
          return (
            <button key={o.id} type="button" className="a2-opcao" onClick={() => responder(o.id)} aria-pressed={esc === o.id}
              style={{ borderColor: st === 'ok' ? VERDE : st === 'erro' ? ERRO : 'rgba(255,255,255,0.16)', background: st === 'ok' ? 'rgba(52,211,153,0.14)' : st === 'erro' ? 'rgba(248,113,113,0.14)' : 'rgba(255,255,255,0.03)' }}>
              {o.ver}
            </button>
          );
        })}
      </div>
      {esc && <Msg ok={esc === q.certa}>{esc === q.certa ? 'Certo! ' : 'Não foi desta vez. '}{q.explica}</Msg>}
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={() => { setQ(novaPergunta()); setEsc(null); }} style={{ background: AZUL, color: '#0a0f1e' }}>Próxima pergunta →</button>
        <Placar ok={placar.ok} total={placar.total} />
      </div>
    </>
  );
}

/* ─── 3 · Caça-letras ──────────────────────────────────────────────── */
function CacaLetras({ l }: { l: Letra }) {
  const lista = useMemo(() => VERS.map(v => ({ v, n: v.palavras.reduce((s, p) => s + contaNaPalavra(p, l.ch), 0) })).filter(x => x.n > 0), [l.ch]);
  const [osis, setOsis] = useState('');
  const [achados, setAchados] = useState<Set<string>>(new Set());
  const [erro, setErro] = useState('');
  const [fim, setFim] = useState(false);
  useEffect(() => { setOsis(lista[0]?.v.osis ?? ''); setAchados(new Set()); setFim(false); }, [lista]);
  const escolhe = (o: string) => { setOsis(o); setAchados(new Set()); setFim(false); };
  if (!lista.length) return <p style={txt}>Esta letra não aparece nos versículos da aula.</p>;
  const atual = lista.find(x => x.v.osis === osis) ?? lista[0];

  const toque = (p: number, g: number) => {
    const k = `${p}-${g}`;
    if (atual.v.palavras[p].gs[g].base === l.ch) setAchados(s => new Set(s).add(k));
    else { setErro(k); window.setTimeout(() => setErro(e => (e === k ? '' : e)), 450); }
  };
  return (
    <>
      <div className="a2-lista" role="listbox" aria-label="Versículos com a letra">
        {lista.map(x => (
          <button key={x.v.osis} type="button" role="option" aria-selected={x.v.osis === atual.v.osis} className="a2-chip" onClick={() => escolhe(x.v.osis)}
            style={{ background: x.v.osis === atual.v.osis ? `${ROXO}2a` : 'transparent', borderColor: x.v.osis === atual.v.osis ? ROXO : 'rgba(255,255,255,0.16)' }}>
            {x.v.nome} (BHS e ARA) · {x.n}×
          </button>
        ))}
      </div>
      <p style={{ ...txt, fontSize: 15, margin: '10px 0' }}>Toque em todas as ocorrências de <B c={l.ch} cor={ROXO} /> ({l.nome}) no versículo.</p>
      <Versiculo v={atual.v} size={30} cor={ROXO} onGrupo={toque}
        estado={(p, g) => (achados.has(`${p}-${g}`) ? 'ok' : erro === `${p}-${g}` ? 'erro' : undefined)} />
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={() => setFim(true)} style={{ background: ROXO, color: '#0a0f1e' }}>Terminei</button>
        <button type="button" className="a2-btn" onClick={() => { setAchados(new Set()); setFim(false); }} style={{ border: `1px solid ${ROXO}70`, color: ROXO }}>Recomeçar</button>
        <span style={mono(CINZA, 11.5)}>{achados.size} encontradas</span>
      </div>
      {fim && <Msg ok={achados.size === atual.n}>Você achou {achados.size} de {atual.n} {atual.n === 1 ? 'ocorrência' : 'ocorrências'} de <B c={l.ch} /> em {atual.v.nome}.{achados.size === atual.n ? ' Excelente!' : ' Continue procurando.'}</Msg>}
      <Legenda />
    </>
  );
}

/* ─── 4 · Monte a palavra ──────────────────────────────────────────── */
function MonteAPalavra({ l }: { l: Letra }) {
  const acentos = useAcentos();
  const candidatas = useMemo(() => {
    const comLetra = TODAS_PALAVRAS.filter(p => contaNaPalavra(p, l.ch) > 0);
    const boas = comLetra.filter(p => p.gs.length >= 3 && p.gs.length <= 7);
    return boas.length ? boas : comLetra.filter(p => p.gs.length >= 2);
  }, [l.ch]);
  const [p, setP] = useState<Palavra | null>(null);
  const [pool, setPool] = useState<{ id: number; t: string; base: string }[]>([]);
  const [montados, setMontados] = useState<number[]>([]);

  const prepara = (pal: Palavra | null) => {
    setP(pal); setMontados([]);
    if (!pal) { setPool([]); return; }
    const itens = pal.gs.map((g, id) => ({ id, t: g.t, base: g.base }));
    let e = embaralha(itens);
    for (let k = 0; k < 5 && itens.length > 1 && e.every((x, j) => x.id === j); k++) e = embaralha(itens);
    setPool(e);
  };
  const outra = () => {
    const opts = candidatas.filter(c => c !== p);
    prepara(opts.length ? sorteia(opts) : candidatas[0] ?? null);
  };
  useEffect(() => { prepara(candidatas.length ? sorteia(candidatas) : null); }, [candidatas]);

  if (!p) return <p style={txt}>Esta letra não aparece nos versículos da aula.</p>;
  const porId = Object.fromEntries(pool.map(x => [x.id, x]));
  const completa = montados.length === pool.length;
  const certo = completa && montados.map(id => porId[id].t).join('') === p.gs.map(g => g.t).join('');
  const peca = (x: { t: string; base: string }) => (
    <span lang="he" style={{ fontFamily: '"SBL Hebrew","Ezra SIL","Noto Serif Hebrew",serif', fontSize: 34, lineHeight: 1.3, color: x.base === l.ch ? ROSA : '#fff' }}>{mostra(x.t, acentos)}</span>
  );
  return (
    <>
      <p style={{ ...txt, fontSize: 15.5 }}>Significado: <b style={{ color: '#a7f3d0' }}>{p.gl}</b> · <span style={{ fontFamily: 'var(--font-mono)', color: '#fcd34d' }}>{p.tr}</span> · <span style={mono(CINZA, 11)}>{refPalavra(p)}</span></p>
      <div dir="rtl" aria-label="Palavra montada" style={{ minHeight: 76, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', margin: '12px 0', padding: '8px 12px', borderRadius: 16, border: `2px dashed ${completa ? (certo ? VERDE : ERRO) : ROSA + '80'}`, background: 'rgba(0,0,0,0.25)' }}>
        {montados.length === 0 && <span dir="ltr" style={{ ...txt, fontSize: 14.5, color: CINZA }}>Comece pela direita: toque no primeiro grupo da palavra.</span>}
        {montados.map(id => (
          <button key={id} type="button" className="a2-peca" onClick={() => setMontados(m => m.filter(x => x !== id))} aria-label="Devolver este grupo">{peca(porId[id])}</button>
        ))}
      </div>
      <div dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {pool.filter(x => !montados.includes(x.id)).map(x => (
          <button key={x.id} type="button" className="a2-peca" onClick={() => setMontados(m => [...m, x.id])}
            style={{ borderColor: x.base === l.ch ? ROSA : undefined, background: x.base === l.ch ? `${ROSA}1f` : undefined }}>{peca(x)}</button>
        ))}
      </div>
      {completa && (certo
        ? <Msg ok>Palavra montada corretamente!<div style={{ marginTop: 10 }}><Versiculo v={VERSO[p.osis]} palavra={p.i} ch={l.ch} cor={ROSA} size={24} /></div></Msg>
        : <Msg ok={false}>A ordem ainda não está certa. Toque nos grupos montados para devolvê-los e tente de novo.</Msg>)}
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={() => setMontados([])} style={{ border: `1px solid ${ROSA}70`, color: ROSA }}>Recomeçar</button>
        <button type="button" className="a2-btn" onClick={outra} style={{ background: ROSA, color: '#0a0f1e' }}>Outra palavra →</button>
      </div>
    </>
  );
}

/* ─── 5 · Jogo da memória ──────────────────────────────────────────── */
interface Carta { id: number; key: string; tipo: 'letra' | 'nome' }
function Memoria({ l }: { l: Letra }) {
  const monta = () => {
    const ks = [l.key, ...distratores(l.key, 3)];
    return embaralha(ks.flatMap((k, i) => [{ id: i * 2, key: k, tipo: 'letra' as const }, { id: i * 2 + 1, key: k, tipo: 'nome' as const }]));
  };
  const [cartas, setCartas] = useState<Carta[]>(monta);
  const [abertas, setAbertas] = useState<number[]>([]);
  const [pares, setPares] = useState<Set<string>>(new Set());
  const [jogadas, setJogadas] = useState(0);
  const novo = () => { setCartas(monta()); setAbertas([]); setPares(new Set()); setJogadas(0); };
  useEffect(() => { novo(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [l.key]);

  const vira = (c: Carta) => {
    if (abertas.length >= 2 || abertas.includes(c.id) || pares.has(c.key)) return;
    const ab = [...abertas, c.id];
    setAbertas(ab);
    if (ab.length === 2) {
      setJogadas(j => j + 1);
      const [a, b] = ab.map(id => cartas.find(x => x.id === id)!);
      if (a.key === b.key) { setPares(s => new Set(s).add(a.key)); setAbertas([]); }
      else window.setTimeout(() => setAbertas([]), 900);
    }
  };
  const fim = pares.size === 4;
  return (
    <>
      <div className="a2-memoria">
        {cartas.map(c => {
          const aberta = abertas.includes(c.id) || pares.has(c.key);
          const x = POR_KEY[c.key];
          return (
            <button key={c.id} type="button" className="a2-carta" onClick={() => vira(c)} aria-label={aberta ? (c.tipo === 'letra' ? `Letra ${x.nome}` : x.nome) : 'Carta virada'}
              style={{ background: pares.has(c.key) ? 'rgba(52,211,153,0.16)' : aberta ? 'rgba(96,165,250,0.14)' : `linear-gradient(135deg, ${OURO}30, rgba(8,14,34,0.9))`, borderColor: pares.has(c.key) ? VERDE : aberta ? AZUL : `${OURO}60` }}>
              {!aberta ? <span aria-hidden style={{ fontFamily: FONTE_LETRA, fontSize: 28, color: `${OURO}90` }}>✦</span>
                : c.tipo === 'letra' ? <span lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: 46, color: '#fff', lineHeight: 1 }}>{x.ch}</span>
                : <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}><b style={{ fontSize: 16, color: '#fff' }}>{x.nome}</b><span style={{ fontSize: 13, color: '#fcd34d', fontFamily: 'var(--font-mono)' }}>{x.pronuncia}</span></span>}
            </button>
          );
        })}
      </div>
      {fim && <Msg ok>Você encontrou os 4 pares em {jogadas} jogadas.</Msg>}
      <div className="a2-botoes">
        <button type="button" className="a2-btn" onClick={novo} style={{ background: VERDE, color: '#0a0f1e' }}>Novo jogo</button>
        <span style={mono(CINZA, 11.5)}>Jogadas: {jogadas} · pares: {pares.size} de 4</span>
      </div>
    </>
  );
}

/* ─── Conjunto ─────────────────────────────────────────────────────── */
export default function Exercicios({ l }: { l: Letra }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Bloco n="5.1" cor={OURO} titulo="Complete a palavra" desc={<>Uma palavra dos versículos perdeu a letra <B c={l.ch} cor={OURO} />. Escolha no teclado a forma certa.</>}><Complete l={l} /></Bloco>
      <Bloco n="5.2" cor={AZUL} titulo="Reconhecimento" desc="Perguntas variadas sobre a letra: nome, forma, valor e uso no texto bíblico."><Reconhecimento l={l} /></Bloco>
      <Bloco n="5.3" cor={ROXO} titulo="Caça-letras" desc={<>Escolha um versículo e encontre todas as vezes em que <B c={l.ch} cor={ROXO} /> aparece.</>}><CacaLetras l={l} /></Bloco>
      <Bloco n="5.4" cor={ROSA} titulo="Monte a palavra" desc={<>Os grupos (consoante + sinais) estão embaralhados. Monte a palavra da direita para a esquerda; <B c={l.ch} cor={ROSA} /> está destacada.</>}><MonteAPalavra l={l} /></Bloco>
      <Bloco n="5.5" cor={VERDE} titulo="Jogo da memória" desc="Forme os pares letra ↔ nome. As cartas trazem a letra em estudo e as letras com que ela se confunde."><Memoria l={l} /></Bloco>
      {temClassificar(l.key) && <Bloco n="5.6" cor={AZUL} titulo="Encontre e classifique" desc={<>Primeiro encontre cada <B c={l.ch} cor={AZUL} /> no versículo; depois diga qual é a função da letra em cada palavra.</>}><Classifique key={l.key} l={l} /></Bloco>}
      {temDissertativa(l.key) && <Bloco n={temClassificar(l.key) ? '5.7' : '5.6'} cor={ROXO} titulo="Explique com suas palavras" desc="Escreva sua resposta antes de abrir a resposta-modelo."><Dissertativa l={l} /></Bloco>}
    </div>
  );
}
