import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { TextosAula } from '../data/compartilharAulas';

/* Dois botões para divulgar a aula, logo abaixo do e-book:
   1. Copiar resumo da aula (para colar no WhatsApp, e-mail, grupo…)
   2. Legenda para Instagram
   Cada botão abre uma caixa editável; o botão de copiar leva a versão do usuário.
   Os textos começam com uma pergunta provocadora e terminam sempre com o link da aula. */

const ROSA = '#E1306C';
type Qual = 'resumo' | 'legenda' | null;

const botao: CSSProperties = {
  all: 'unset', boxSizing: 'border-box', cursor: 'pointer', minHeight: 48, padding: '10px 14px', borderRadius: 14,
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, textAlign: 'center',
  fontWeight: 800, fontSize: 15, lineHeight: 1.25, color: '#fff',
};

function IconeInstagram({ tamanho = 18 }: { tamanho?: number }) {
  return (
    <svg aria-hidden width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function CompartilharAula({ textos, cor }: { textos: TextosAula; cor: string }) {
  const [qual, setQual] = useState<Qual>(null);
  const [texto, setTexto] = useState('');
  const [aviso, setAviso] = useState('');
  const campo = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const original = qual === 'resumo' ? textos.resumo : qual === 'legenda' ? textos.legenda : '';
  const editado = qual !== null && texto !== original;
  const corAtual = qual === 'legenda' ? ROSA : cor;

  const abrir = (q: Exclude<Qual, null>) => {
    if (qual === q) { setQual(null); return; }
    setQual(q);
    setTexto(q === 'resumo' ? textos.resumo : textos.legenda);
    setAviso('');
  };
  const avisar = (t: string) => {
    setAviso(t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAviso(''), 4000);
  };
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      avisar(qual === 'legenda' ? '✓ Legenda copiada! Agora é só colar no Instagram.' : '✓ Resumo copiado! Agora é só colar e enviar.');
    } catch {
      campo.current?.focus();
      campo.current?.select();
      avisar('Texto selecionado: use Copiar (Ctrl+C, ou segure e toque em Copiar).');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ height: 1, background: `${cor}30`, margin: '2px 0' }} />
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: cor }}>📲 Compartilhe a aula</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: 8 }}>
        <button type="button" onClick={() => abrir('resumo')} aria-expanded={qual === 'resumo'} aria-controls="compartilhar-aula"
          style={{ ...botao, background: qual === 'resumo' ? `${cor}30` : `${cor}14`, border: `1px solid ${cor}70` }}>
          📋 Copiar resumo da aula
        </button>
        <button type="button" onClick={() => abrir('legenda')} aria-expanded={qual === 'legenda'} aria-controls="compartilhar-aula"
          style={{ ...botao, background: qual === 'legenda' ? `linear-gradient(90deg, #833AB4, ${ROSA}, #F77737)` : 'rgba(225,48,108,0.12)', border: `1px solid ${ROSA}80` }}>
          <IconeInstagram /> Legenda para Instagram
        </button>
      </div>

      {qual && (
        <div id="compartilhar-aula" style={{ padding: 12, borderRadius: 16, background: 'rgba(0,0,0,0.3)', border: `1px solid ${corAtual}55` }}>
          <p style={{ margin: '0 0 8px', fontSize: 13.5, lineHeight: 1.5, color: 'rgba(230,238,255,0.72)' }}>
            ✏️ Você pode alterar o texto antes de copiar: o botão copia a sua versão. O link da aula vai no final.
          </p>
          <textarea ref={campo} value={texto} onChange={ev => setTexto(ev.target.value)} rows={12} spellCheck
            aria-label={qual === 'legenda' ? 'Legenda para Instagram (editável)' : 'Resumo da aula (editável)'}
            style={{ width: '100%', boxSizing: 'border-box', padding: 12, borderRadius: 12, resize: 'vertical', fontFamily: 'inherit', fontSize: 15, lineHeight: 1.55, color: '#fff', background: '#050b1c', border: '1px solid rgba(255,255,255,0.18)' }} />
          <button type="button" onClick={copiar}
            style={{ ...botao, width: '100%', marginTop: 8, color: qual === 'legenda' ? '#fff' : '#0a0f1e', background: corAtual }}>
            📋 {qual === 'legenda' ? 'Copiar legenda' : 'Copiar resumo'}{editado ? ' (com suas alterações)' : ''}
          </button>
          {editado && (
            <button type="button" onClick={() => { setTexto(original); avisar('Texto original restaurado.'); }}
              style={{ ...botao, width: '100%', minHeight: 44, marginTop: 8, fontSize: 14, color: 'rgba(230,238,255,0.75)', border: '1px solid rgba(255,255,255,0.18)' }}>
              ↺ Voltar ao texto original
            </button>
          )}
          <div role="status" aria-live="polite" style={{ minHeight: 20, marginTop: 8, fontSize: 14, textAlign: 'center', color: 'rgba(230,238,255,0.8)' }}>{aviso}</div>
        </div>
      )}
    </div>
  );
}
