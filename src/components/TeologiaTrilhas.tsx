import type React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

/* Trilhas de uma área de /teologia (ex.: Exegética → Grego, Hebraico…).
   Cada trilha tem níveis; cada nível, uma grade de aulas numeradas em sequência.
   A trilha aberta fica na URL (?trilha=grego), para links diretos. */

export interface AulaTrilha {
  nome: string;
  desc: string;
  /** Palavra ou forma no original exibida no cartão (grego / hebraico). */
  amostra?: string;
  link?: string;
}

export interface NivelTrilha {
  nome: string;
  desc?: string;
  aulas: AulaTrilha[];
}

export interface TrilhaArea {
  id: string;
  nome: string;
  sub: string;
  /** Duas letras do alfabeto ou um emoji. */
  glifo: string;
  /** Frase no original exibida ao fundo do cabeçalho da trilha. */
  marcaDagua?: string;
  lingua?: 'grc' | 'he';
  cor: string;
  desc: string;
  refs?: { pt: string; en: string };
  niveis: NivelTrilha[];
}

const fonteDe = (l?: TrilhaArea['lingua']) =>
  l === 'he' ? 'var(--font-hebrew)' : l === 'grc' ? 'var(--font-garamond)' : undefined;

const attrsLingua = (l?: TrilhaArea['lingua']) =>
  l ? { lang: l, dir: l === 'he' ? 'rtl' as const : 'ltr' as const, translate: 'no' as const, className: 'notranslate' } : {};

export const contarAulas = (t: TrilhaArea) => t.niveis.reduce((s, n) => s + n.aulas.length, 0);
const contarDisponiveis = (t: TrilhaArea) => t.niveis.reduce((s, n) => s + n.aulas.filter(a => a.link).length, 0);

const CSS = `
  .tt-sel { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: clamp(28px,4vw,40px); }
  .tt-chip { all: unset; box-sizing: border-box; cursor: pointer; position: relative; padding: 16px 16px 14px; border-radius: 16px; transition: transform .2s ease, border-color .2s ease, background .2s ease; display: flex; flex-direction: column; gap: 8px; }
  @media (hover: hover) and (pointer: fine) { .tt-chip:hover { transform: translateY(-3px); } }
  .tt-chip:focus-visible, .tt-aula:focus-visible { outline: 2px solid var(--tt-c); outline-offset: 3px; }
  .tt-grade { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 14px; }
  .tt-aula { position: relative; box-sizing: border-box; padding: 16px 16px 14px; border-radius: 16px; display: flex; flex-direction: column; gap: 8px; min-height: 100%; transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
  .tt-aula.tt-on { cursor: pointer; }
  @media (hover: hover) and (pointer: fine) { .tt-aula.tt-on:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(0,0,0,.4), 0 0 0 1px var(--tt-c); } }
  .tt-marca { position: absolute; inset: auto -10px -26px auto; font-size: clamp(54px,9vw,104px); line-height: 1; opacity: .07; white-space: nowrap; pointer-events: none; user-select: none; }
  .tt-chip, .tt-aula { min-width: 0; overflow-wrap: anywhere; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  @media (max-width: 560px) { .tt-sel { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .tt-chip { padding: 12px; } .tt-grade { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 340px) { .tt-sel { grid-template-columns: minmax(0, 1fr); } }
`;

function Seletor({ trilhas, atual, onEscolher }: { trilhas: TrilhaArea[]; atual: string; onEscolher: (id: string) => void }) {
  return (
    <div className="tt-sel" role="tablist" aria-label="Trilhas">
      {trilhas.map(t => {
        const on = t.id === atual;
        const total = contarAulas(t);
        const disp = contarDisponiveis(t);
        return (
          <button key={t.id} role="tab" aria-selected={on} className="tt-chip" onClick={() => onEscolher(t.id)}
            style={{ ['--tt-c' as string]: t.cor, background: on ? `linear-gradient(140deg, ${t.cor}2e, rgba(8,14,34,0.95) 75%)` : 'rgba(255,255,255,0.03)', border: `1px solid ${on ? t.cor : 'rgba(255,255,255,0.10)'}`, boxShadow: on ? `0 0 30px ${t.cor}30` : 'none' } as React.CSSProperties}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span {...attrsLingua(t.lingua)} style={{ width: 46, height: 46, flexShrink: 0, borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonteDe(t.lingua), fontSize: t.lingua ? 24 : 22, fontWeight: 700, color: on ? '#0a0f1e' : t.cor, background: on ? t.cor : `${t.cor}18`, border: `1px solid ${t.cor}55` }}>{t.glifo}</span>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: 'clamp(15.5px,1.6vw,17px)', fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>{t.nome}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12.5, color: on ? t.cor : 'rgba(255,255,255,0.55)', marginTop: 2 }}>{total} aulas · {t.niveis.length} {t.niveis.length > 1 ? 'níveis' : 'nível'}</span>
              </span>
            </div>
            <span aria-hidden style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <span style={{ display: 'block', height: '100%', width: `${total ? Math.max(disp / total * 100, disp ? 4 : 0) : 0}%`, background: t.cor }} />
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{disp ? `${disp} de ${total} disponíveis` : 'Em preparação'}</span>
          </button>
        );
      })}
    </div>
  );
}

function CartaoAula({ t, a, n }: { t: TrilhaArea; a: AulaTrilha; n: number }) {
  const navigate = useNavigate();
  const on = !!a.link;
  const c = t.cor;
  return (
    <li className={`tt-aula${on ? ' tt-on' : ''}`}
      role={on ? 'link' : undefined} tabIndex={on ? 0 : undefined}
      onClick={on ? () => navigate(a.link!) : undefined}
      onKeyDown={on ? e => { if (e.key === 'Enter') navigate(a.link!); } : undefined}
      style={{ ['--tt-c' as string]: c, background: on ? `linear-gradient(150deg, ${c}22, rgba(10,18,40,0.95) 60%)` : 'rgba(10,18,40,0.70)', border: `1px solid ${on ? c + '70' : 'rgba(255,255,255,0.09)'}` } as React.CSSProperties}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: on ? c : `${c}aa`, lineHeight: 1 }}>{String(n).padStart(2, '0')}</span>
        <span style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${c}50, transparent)` }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '3px 9px', borderRadius: 999, color: on ? '#0a0f1e' : 'rgba(255,255,255,0.6)', background: on ? c : 'rgba(255,255,255,0.05)', border: on ? 'none' : '1px solid rgba(255,255,255,0.12)' }}>{on ? 'Acessar →' : 'Em breve'}</span>
      </div>
      {a.amostra && (
        <div {...attrsLingua(t.lingua)} style={{ fontFamily: fonteDe(t.lingua), fontSize: t.lingua === 'he' ? 'clamp(24px,2.6vw,28px)' : 'clamp(22px,2.4vw,26px)', color: on ? '#fff' : 'rgba(255,255,255,0.82)', lineHeight: 1.35, textAlign: t.lingua === 'he' ? 'right' : 'left' }}>{a.amostra}</div>
      )}
      <h4 style={{ margin: 0, fontSize: 'clamp(17px,1.8vw,18.5px)', fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>{a.nome}</h4>
      <p style={{ margin: 0, fontSize: 'clamp(15px,1.6vw,16.5px)', color: 'rgba(225,235,255,0.75)', lineHeight: 1.55 }}>{a.desc}</p>
    </li>
  );
}

function PainelTrilha({ t }: { t: TrilhaArea }) {
  const c = t.cor;
  const total = contarAulas(t);
  let n = 0;
  return (
    <section role="tabpanel" aria-label={t.nome}>
      {/* Cabeçalho da trilha */}
      <div style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(22px,3vw,32px)', borderRadius: 22, marginBottom: 'clamp(28px,4vw,40px)', background: `radial-gradient(ellipse 70% 120% at 100% 0%, ${c}26, transparent 60%), rgba(8,14,34,0.92)`, border: `1px solid ${c}45` }}>
        {t.marcaDagua && <span aria-hidden {...attrsLingua(t.lingua)} className="tt-marca notranslate" style={{ fontFamily: fonteDe(t.lingua), color: c }}>{t.marcaDagua}</span>}
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: t.refs ? 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' : '1fr', gap: 'clamp(18px,3vw,32px)', alignItems: 'start' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: c, marginBottom: 8 }}>Trilha · {t.sub}</div>
            <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(28px,3.6vw,40px)', fontWeight: 900, color: '#fff', lineHeight: 1.1 }}>{t.nome}</h2>
            <p style={{ margin: 0, fontSize: 'clamp(17px,1.9vw,19.5px)', color: 'rgba(225,235,255,0.88)', lineHeight: 1.7 }}>{t.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
              {[`${total} aulas`, `${t.niveis.length} ${t.niveis.length > 1 ? 'níveis' : 'nível'}`, `≈ ${Math.round(total * 1.5)} h`].map(x => (
                <span key={x} style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, padding: '5px 12px', borderRadius: 9, color: '#fff', background: `${c}16`, border: `1px solid ${c}40` }}>{x}</span>
              ))}
            </div>
          </div>
          {t.refs && (
            <div style={{ padding: '14px 16px', borderRadius: 14, background: 'rgba(0,0,0,0.35)', border: `1px solid ${c}25` }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: c, marginBottom: 4 }}>Gramáticas e leituras</div>
              {([['PT', '🇧🇷', t.refs.pt], ['EN', '🇺🇸', t.refs.en]] as const).map(([cod, flag, ref]) => (
                <div key={cod} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 10 }}>
                  <span style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: '#fff', padding: '2px 7px', borderRadius: 6, background: `${c}22`, border: `1px solid ${c}45`, marginTop: 2 }}>{flag} {cod}</span>
                  <p className="notranslate" translate="no" style={{ margin: 0, fontSize: 'clamp(14.5px,1.5vw,16px)', color: 'rgba(235,240,255,0.85)', lineHeight: 1.55 }}>{ref}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Níveis */}
      {t.niveis.map((nv, i) => {
        const inicio = n + 1;
        n += nv.aulas.length;
        return (
          <div key={nv.nome} style={{ marginBottom: 'clamp(30px,4vw,44px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 16 }}>
              {t.niveis.length > 1 && (
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 13.5, fontWeight: 800, letterSpacing: '0.14em', color: '#0a0f1e', background: c, padding: '5px 12px', borderRadius: 8 }}>NÍVEL {i + 1}</span>
              )}
              <span style={{ fontSize: 'clamp(20px,2.2vw,24px)', fontWeight: 800, color: '#fff' }}>{nv.nome}</span>
              {nv.desc && <span style={{ fontSize: 'clamp(15px,1.6vw,17px)', color: 'rgba(225,235,255,0.65)' }}>{nv.desc}</span>}
              <span style={{ flex: 1, minWidth: 40, height: 1, background: `linear-gradient(90deg, ${c}60, transparent)` }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: c }}>aulas {String(inicio).padStart(2, '0')}–{String(n).padStart(2, '0')}</span>
            </div>
            <ol className="tt-grade" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {nv.aulas.map((a, j) => <CartaoAula key={a.nome} t={t} a={a} n={inicio + j} />)}
            </ol>
          </div>
        );
      })}
    </section>
  );
}

export default function TeologiaTrilhas({ trilhas }: { trilhas: TrilhaArea[] }) {
  const [params, setParams] = useSearchParams();
  const pedida = params.get('trilha');
  const atual = trilhas.find(t => t.id === pedida) ?? trilhas[0];
  if (!atual) return null;

  const escolher = (id: string) => {
    const p = new URLSearchParams(params);
    p.set('trilha', id);
    setParams(p, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <style>{CSS}</style>
      <Seletor trilhas={trilhas} atual={atual.id} onEscolher={escolher} />
      <PainelTrilha t={atual} />
    </>
  );
}
