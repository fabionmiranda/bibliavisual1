import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { type ConteudoDia, type EntradaPlano } from '../../data/falaAlma';
import { legendaInstagram, temLegendaInstagram } from '../../data/falaAlma/legendasInstagram';
import { C, SANS } from './base';

const ROSA = '#E1306C';
const EVENTO_ABRIR = 'fa-abrir-legenda-instagram';

/* ─── Atalho discreto no topo do devocional: abre a legenda lá no final ──── */
export function AtalhoLegendaInstagram({ data }: { data: string }) {
  if (!temLegendaInstagram(data)) return null;
  return (
    <button type="button" className="fa-botao fa-sem-impressao" onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR))}
      aria-label="Legenda para Instagram: abrir para copiar e compartilhar"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12, minHeight: 36, padding: '0 12px', borderRadius: 99, cursor: 'pointer', fontFamily: SANS, fontSize: 13, fontWeight: 700, color: '#F7A1C4', background: 'rgba(225,48,108,0.08)', border: '1px solid rgba(225,48,108,0.35)' }}>
      <IconeInstagram tamanho={16} /> Legenda para Instagram
    </button>
  );
}

/* ─── Legenda pronta para o Instagram: abre, mostra, deixa editar e copia ─── */
export function LegendaInstagram({ e, c }: { e: EntradaPlano; c: ConteudoDia }) {
  const original = useMemo(() => legendaInstagram(e, c), [e, c]);
  const [texto, setTexto] = useState(original ?? '');
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState('');
  const secao = useRef<HTMLElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { setTexto(original ?? ''); }, [original]);
  // o atalho do topo abre a caixa e rola até ela
  useEffect(() => {
    const abrir = () => {
      setAberto(true);
      window.setTimeout(() => {
        secao.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        campo.current?.focus({ preventScroll: true });
      }, 60);
    };
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);
  if (!original) return null;
  const editado = texto !== original;

  const avisar = (t: string) => {
    setAviso(t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAviso(''), 4000);
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      avisar('✓ Legenda copiada! Agora é só colar no Instagram.');
    } catch {
      // sem permissão de área de transferência: seleciona o texto para copiar à mão
      campo.current?.focus();
      campo.current?.select();
      avisar('Texto selecionado: use Copiar (Ctrl+C ou segure e toque em Copiar).');
    }
  };

  return (
    <section ref={secao} className="fa-sem-impressao" aria-label="Legenda para Instagram" style={{ marginTop: 24, textAlign: 'center', scrollMarginTop: 140 }}>
      <button type="button" onClick={() => setAberto(a => !a)} aria-expanded={aberto} aria-controls="legenda-instagram" className="fa-botao"
        style={{ ...base, color: '#fff', background: `linear-gradient(90deg, #833AB4, ${ROSA}, #F77737)`, border: 'none', boxShadow: '0 8px 24px rgba(225,48,108,0.25)' }}>
        <IconeInstagram /> Legenda para Instagram {aberto ? '▲' : '▼'}
      </button>

      {aberto && (
        <div id="legenda-instagram" className="fa-surgir"
          style={{ marginTop: 14, padding: 14, borderRadius: 18, textAlign: 'left', background: C.cartao, border: '1px solid rgba(225,48,108,0.45)' }}>
          <p style={{ margin: '0 0 8px', fontSize: 14, lineHeight: 1.5, color: C.textoSuave }}>
            ✏️ Você pode alterar o texto à vontade antes de copiar: o botão copia a sua versão.
          </p>
          <textarea ref={campo} value={texto} onChange={ev => setTexto(ev.target.value)} rows={16} aria-label="Texto da legenda (editável)" spellCheck
            style={{ width: '100%', boxSizing: 'border-box', padding: 12, borderRadius: 12, resize: 'vertical', fontFamily: SANS, fontSize: 15, lineHeight: 1.5, color: C.texto, background: C.fundo, border: `1px solid ${C.borda}` }} />
          <button type="button" onClick={copiar} className="fa-botao"
            style={{ ...base, width: '100%', marginTop: 10, color: '#fff', background: ROSA, border: `1px solid ${ROSA}` }}>
            📋 Copiar legenda{editado ? ' (com suas alterações)' : ''}
          </button>
          {editado && (
            <button type="button" onClick={() => { setTexto(original); avisar('Texto original restaurado.'); }} className="fa-botao"
              style={{ ...base, width: '100%', minHeight: 44, marginTop: 8, fontSize: 14, color: C.textoSuave, background: 'transparent', border: `1px solid ${C.borda}` }}>
              ↺ Voltar ao texto original
            </button>
          )}
          <div role="status" aria-live="polite" style={{ minHeight: 22, marginTop: 10, fontSize: 14, textAlign: 'center', color: C.textoSuave }}>{aviso}</div>
        </div>
      )}
    </section>
  );
}

const base: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 52, padding: '0 20px', borderRadius: 14,
  fontSize: 16, fontWeight: 800, fontFamily: SANS, cursor: 'pointer',
};

function IconeInstagram({ tamanho = 22 }: { tamanho?: number }) {
  return (
    <svg aria-hidden width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
