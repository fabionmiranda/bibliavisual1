import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { RAW, FAM, FIN, VERSOS, GLOSAS } from '../../data/hebraicoAula02';

/* Modelo e peças visuais da Aula 02 de hebraico (alfabeto e escrita). */

/* ─── Cores (Bíblia Visual Expositiva) ─────────────────────────────── */
export const BG = '#060d1f';
export const OURO = '#fbbf24';
export const AZUL = '#60a5fa';
export const VERDE = '#34d399';
export const ROSA = '#fb7185';
export const ROXO = '#c084fc';
export const CINZA = '#94a3b8';
export const ERRO = '#f87171';
export const COR_FAM: Record<string, string> = {
  canto: '#60a5fa', pe: '#34d399', cot: '#f472b6', port: '#fbbf24',
  haste: '#22d3ee', fech: '#c084fc', bif: '#fb923c', fora: '#a3e635',
};
export const FONTE_HE = '"SBL Hebrew", "Ezra SIL", "Noto Serif Hebrew", serif';
export const FONTE_LETRA = '"Noto Serif Hebrew", serif';

export const mono = (c: string, size = 12.5): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: size, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c });
export const txt: CSSProperties = { margin: 0, fontSize: 'clamp(16px,1.8vw,18px)', lineHeight: 1.7, color: 'rgba(230,238,255,0.9)' };

/* ─── Letras ───────────────────────────────────────────────────────── */
export interface Letra {
  key: string; ch: string; nome: string; nomeHe: string; sbl: string; som: string; valor: number;
  fam: string; nota: string; exemplo: [string, number]; conf: string; pronuncia: string;
}
export const LETRAS: Letra[] = RAW.map(r => ({
  key: r[0], ch: r[1], nome: r[2], nomeHe: r[3], sbl: r[4], som: r[5], valor: r[6],
  fam: r[7], nota: r[8], exemplo: r[9], conf: r[10], pronuncia: r[11],
}));
export const POR_KEY: Record<string, Letra> = Object.fromEntries(LETRAS.map(l => [l.key, l]));
export const POR_CH: Record<string, Letra> = Object.fromEntries(LETRAS.map(l => [l.ch, l]));
export const FINAIS = new Set(Object.values(FIN));
/** forma normal de uma final (kafs → kaf) */
export const NORMAL_DE: Record<string, string> = Object.fromEntries(Object.entries(FIN).map(([n, f]) => [f, n]));
export const NOME_FAM: Record<string, string> = Object.fromEntries(FAM.map(f => [f[0], f[1]]));

export const ORDEM_ALFABETO = LETRAS.map(l => l.key);
export const ORDEM_FAMILIAS = FAM.flatMap(f => LETRAS.filter(l => l.fam === f[0]).map(l => l.key));

/* ─── Texto: grupos (consoante + sinais) e acentos ─────────────────── */
export interface Grupo { t: string; base: string; grande: boolean }
export function grupos(w: string): Grupo[] {
  const out: Grupo[] = [];
  let grande = false;
  for (const ch of w) {
    if (ch === '\u0001') { grande = true; continue; }
    if (ch === '\u0002') { grande = false; continue; }
    const c = ch.codePointAt(0)!;
    if (c >= 0x05d0 && c <= 0x05ea) out.push({ t: ch, base: ch, grande });
    else if (out.length) out[out.length - 1].t += ch;
    else out.push({ t: ch, base: '', grande });
  }
  return out;
}
/** Remove acentos (U+0591–U+05AF) e meteg (U+05BD); maqaf e sof pasuq ficam. */
export const semAcentos = (t: string) => t.replace(/[֑-ֽ֯]/g, '');
export const AcentosCtx = createContext(true);
export const useAcentos = () => useContext(AcentosCtx);
export const mostra = (t: string, acentos: boolean) => (acentos ? t : semAcentos(t));

/* ─── Versículos ───────────────────────────────────────────────────── */
export interface Palavra {
  osis: string; nomeVerso: string; i: number; txt: string; suf: string;
  tr: string; gl: string; gs: Grupo[];
}
export type Item = { k: 'w'; p: Palavra } | { k: 'pq'; t: string } | { k: 'par'; t: string };
export interface Verso { osis: string; nome: string; itens: Item[]; palavras: Palavra[] }

export const VERS: Verso[] = VERSOS.map(([osis, nome, tokens]) => {
  const itens: Item[] = [];
  const palavras: Palavra[] = [];
  const gl = GLOSAS[osis] ?? [];
  for (const [tipo, t] of tokens) {
    if (tipo === 'w') {
      const i = palavras.length;
      const p: Palavra = { osis, nomeVerso: nome, i, txt: t, suf: '', tr: gl[i]?.[0] ?? '', gl: gl[i]?.[1] ?? '', gs: grupos(t) };
      palavras.push(p);
      itens.push({ k: 'w', p });
    } else if (tipo === 'mq' || tipo === 'sp') {
      const ult = palavras[palavras.length - 1];
      if (ult) ult.suf += t;
    } else {
      itens.push({ k: tipo, t });
    }
  }
  return { osis, nome, itens, palavras };
});
export const VERSO: Record<string, Verso> = Object.fromEntries(VERS.map(v => [v.osis, v]));
export const TODAS_PALAVRAS = VERS.flatMap(v => v.palavras);

/** Referência BHS · ARA (exceção: título do Sl 23). */
export function refPalavra(p: Palavra) {
  if (p.osis === 'Ps.23.1' && p.i <= 1) return 'BHS: Salmo 23.1 · ARA: Salmo 23 (título)';
  return `BHS: ${p.nomeVerso} · ARA: ${p.nomeVerso}`;
}
export const refVerso = (v: Verso) => `BHS: ${v.nome} · ARA: ${v.nome}`;
export const OBS_SL23 = 'Na ARA o título “Salmo de Davi” não é numerado; o restante corresponde a Sl 23.1.';

/** Todas as ocorrências de uma letra nas palavras de VERSOS. */
export function ocorrencias(ch: string) {
  const out: { p: Palavra; g: number }[] = [];
  for (const p of TODAS_PALAVRAS) p.gs.forEach((g, gi) => { if (g.base === ch) out.push({ p, g: gi }); });
  return out;
}
export const contaNaPalavra = (p: Palavra, ch: string) => p.gs.filter(g => g.base === ch).length;

/* ─── Aleatório ────────────────────────────────────────────────────── */
export const sorteia = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
export function embaralha<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
/** Letras parecidas: primeiro as confusíveis, depois a família, por fim ao acaso. */
export function distratores(key: string, n: number, filtro: (l: Letra) => boolean = () => true) {
  const l = POR_KEY[key];
  const out: string[] = [];
  const add = (k?: string) => { if (k && k !== key && !out.includes(k) && filtro(POR_KEY[k])) out.push(k); };
  [...l.conf].forEach(c => add(POR_CH[c]?.key));
  embaralha(LETRAS.filter(x => x.fam === l.fam)).forEach(x => add(x.key));
  embaralha(LETRAS).forEach(x => add(x.key));
  return out.slice(0, n);
}

/* ─── Progresso (só neste navegador) ───────────────────────────────── */
const CHAVE = 'bve-hebraico-aula02';
export type Modo = 'modelo' | 'memoria';
export type Notas = Record<string, Partial<Record<Modo, number>>>;
export function lerNotas(): Notas {
  try { return JSON.parse(localStorage.getItem(CHAVE) || '{}') as Notas; } catch { return {}; }
}
export function gravarNotas(n: Notas) {
  try { localStorage.setItem(CHAVE, JSON.stringify(n)); } catch { /* armazenamento indisponível */ }
}
export const dominada = (n: Notas, key: string) => (n[key]?.memoria ?? 0) >= 85;

/* ─── Peças visuais ────────────────────────────────────────────────── */
export function Nota({ n }: { n: number }) {
  return <sup><a href={`#nota-a2-${n}`} style={{ color: OURO, fontWeight: 800, textDecoration: 'none', marginLeft: 2 }}>{n}</a></sup>;
}

export function NaoBiblico() {
  return <span style={{ ...mono(CINZA, 10.5), padding: '2px 7px', borderRadius: 6, border: '1px solid rgba(148,163,184,0.4)', whiteSpace: 'nowrap' }}>não é texto bíblico</span>;
}

/** Letra hebraica solta dentro de texto em português. */
export const B = ({ c, cor }: { c: string; cor?: string }) => (
  <bdi lang="he" style={{ fontFamily: FONTE_LETRA, fontSize: '1.15em', color: cor }}>{c}</bdi>
);

/** Uma palavra em interlinear: hebraico / transliteração / glosa ARA. */
export function PalavraHe({ p, size = 30, ch, cor = OURO, destaque, onGrupo, estado, lacuna, comRef }: {
  p: Palavra; size?: number; ch?: string; cor?: string; destaque?: boolean;
  onGrupo?: (g: number) => void; estado?: (g: number) => 'ok' | 'erro' | undefined;
  lacuna?: { g: number; mostrar?: string }; comRef?: boolean;
}) {
  const acentos = useAcentos();
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: destaque ? '6px 10px' : '2px 4px', borderRadius: 12, background: destaque ? `${cor}22` : 'transparent', border: destaque ? `1px solid ${cor}80` : '1px solid transparent', verticalAlign: 'top' }}>
      <span lang="he" dir="rtl" style={{ fontFamily: FONTE_HE, fontSize: size, lineHeight: 1.5, color: '#fff', whiteSpace: 'nowrap' }}>
        {p.gs.map((g, gi) => {
          if (lacuna && lacuna.g === gi) {
            return lacuna.mostrar
              ? <span key={gi} style={{ color: VERDE }}>{mostra(lacuna.mostrar, acentos)}</span>
              : <span key={gi} style={{ display: 'inline-block', minWidth: '0.9em', margin: '0 2px', padding: '0 4px', borderRadius: 8, border: `2px dashed ${cor}`, color: cor, fontFamily: 'var(--font-sans)', fontSize: '0.7em', textAlign: 'center' }}>?</span>;
          }
          const alvo = ch && g.base === ch;
          const st = estado?.(gi);
          const estilo: CSSProperties = {
            fontSize: g.grande ? '1.4em' : undefined,
            color: st === 'ok' ? AZUL : st === 'erro' ? ERRO : alvo ? cor : undefined,
            textShadow: alvo && !onGrupo ? `0 0 14px ${cor}90` : undefined,
            background: st === 'ok' ? 'rgba(96,165,250,0.18)' : st === 'erro' ? 'rgba(248,113,113,0.25)' : undefined,
            borderRadius: 6, transition: 'background .15s',
          };
          return onGrupo
            ? <button key={gi} type="button" className="a2-grupo" onClick={() => onGrupo(gi)} style={estilo}>{mostra(g.t, acentos)}</button>
            : <span key={gi} style={estilo}>{mostra(g.t, acentos)}</span>;
        })}
        {p.suf && <span>{p.suf}</span>}
      </span>
      <span dir="ltr" style={{ fontFamily: 'var(--font-mono)', fontSize: Math.max(12, size * 0.42), fontWeight: 700, color: '#fcd34d' }}>{p.tr}</span>
      <span dir="ltr" style={{ fontSize: Math.max(12, size * 0.42), color: '#a7f3d0', fontStyle: 'italic', textAlign: 'center' }}>{p.gl}</span>
      {comRef && <span dir="ltr" style={{ ...mono(CINZA, 10.5), letterSpacing: '0.06em', marginTop: 4 }}>{refPalavra(p)}</span>}
    </span>
  );
}

/** Versículo inteiro em interlinear, com referência. */
export function Versiculo({ v, size = 26, ch, palavra, onGrupo, estado, cor = OURO, rodape }: {
  v: Verso; size?: number; ch?: string; palavra?: number; cor?: string;
  onGrupo?: (p: number, g: number) => void; estado?: (p: number, g: number) => 'ok' | 'erro' | undefined; rodape?: ReactNode;
}) {
  const acentos = useAcentos();
  return (
    <div>
      <div dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 6px', alignItems: 'flex-start', padding: '14px 12px', borderRadius: 16, background: 'rgba(0,0,0,0.3)', border: `1px solid ${cor}30` }}>
        {v.itens.map((it, k) => {
          if (it.k === 'w') {
            return <PalavraHe key={k} p={it.p} size={size} ch={ch} cor={cor} destaque={palavra === it.p.i}
              onGrupo={onGrupo ? g => onGrupo(it.p.i, g) : undefined} estado={estado ? g => estado(it.p.i, g) : undefined} />;
          }
          if (it.k === 'pq') return acentos ? <span key={k} lang="he" style={{ fontFamily: FONTE_HE, fontSize: size, lineHeight: 1.5, color: CINZA }}>{it.t}</span> : null;
          return <span key={k} lang="he" title="marca de parágrafo" style={{ fontFamily: FONTE_HE, fontSize: size * 0.6, lineHeight: 2.4, color: CINZA }}>{it.t}</span>;
        })}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 8 }}>
        <span style={{ ...mono(cor, 11.5), letterSpacing: '0.06em' }}>{refVerso(v)}</span>
        {rodape}
      </div>
      {v.osis === 'Ps.23.1' && <p style={{ ...txt, fontSize: 14, color: CINZA, marginTop: 4 }}>{OBS_SL23}</p>}
    </div>
  );
}

/** Legenda da transliteração e da ARA (nota 5). */
export function Legenda() {
  const nome = VERSO['Deut.6.4'].palavras[2];
  return (
    <p style={{ ...txt, fontSize: 14.5, color: 'rgba(230,238,255,0.72)', marginTop: 10 }}>
      Abaixo de cada palavra: transliteração didática em português (sílaba tônica acentuada; kh = <B c="ח" /> ou <B c="כ" /> sem dagesh, som de ‘rr’; sh = <B c="שׁ" />; ts = <B c="צ" />; q = <B c="ק" />) e glosa conforme a ARA. O Nome divino <bdi lang="he" style={{ fontFamily: FONTE_HE, fontSize: '1.15em' }}>{semAcentos(nome.txt)}</bdi> (p. ex. BHS Dt 6.4 · ARA Dt 6.4) é lido ‘Adonai’, como indicam as vogais da BHS, e a ARA o traduz por ‘o SENHOR’.<Nota n={5} />
    </p>
  );
}

export function Cartao({ cor, titulo, kicker, children, style }: { cor: string; titulo?: ReactNode; kicker?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ padding: 'clamp(16px,2.4vw,22px)', borderRadius: 20, background: `linear-gradient(150deg, ${cor}1c, rgba(8,14,34,0.95) 60%)`, border: `1px solid ${cor}55`, minWidth: 0, ...style }}>
      {kicker && <div style={{ ...mono(cor), marginBottom: 6 }}>{kicker}</div>}
      {titulo && <h3 style={{ margin: '0 0 12px', fontSize: 'clamp(19px,2.2vw,23px)', fontWeight: 900, color: '#fff', lineHeight: 1.25 }}>{titulo}</h3>}
      {children}
    </div>
  );
}

export function Placar({ ok, total, cor = VERDE }: { ok: number; total: number; cor?: string }) {
  return <span style={{ ...mono(cor, 12), padding: '6px 12px', borderRadius: 99, background: `${cor}18`, border: `1px solid ${cor}55` }}>Placar: {ok} de {total}</span>;
}
