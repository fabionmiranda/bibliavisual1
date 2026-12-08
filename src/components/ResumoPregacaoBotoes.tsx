import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Copy, Check, ChevronDown, Image as ImageIcon, X, ArrowRight } from 'lucide-react';
import { type ResumoPregacao, textoResumoPregacao } from '../data/resumosPregacao';
import { baixarCartaoFeed, desenharCartaoFeed } from './cartaoFeedPregacao';

/* Cartão rápido da pregação: ver, baixar (.txt), enviar pelo WhatsApp, feed do Instagram ou copiar (legenda).
   - default export: painel dentro da pregação aberta
   - ResumoPregacaoModal: janela rápida aberta pelo chip "Resumo" do card, sem abrir a pregação */

type Props = { resumo: ResumoPregacao; nomeArquivo: string; pt: boolean };

const VERDE = 'rgba(37,211,102,1)';
const OURO = 'rgba(255,200,80,1)';
const AZUL = 'rgba(147,197,253,1)';
const ROSA = 'rgba(225,48,108,1)';

const botao = (cor: string, fundo: string): React.CSSProperties => ({
  all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  padding: '10px 14px', borderRadius: 10, fontSize: 15, fontWeight: 800, boxSizing: 'border-box',
  color: cor, background: fundo, border: `1px solid ${cor}55`, transition: 'filter 0.15s',
});

/* ─── Ações: WhatsApp · Baixar (.txt) · Feed Instagram · Copiar ─── */
function BarraAcoes({ resumo, nomeArquivo, pt, grade }: Props & { grade?: boolean }) {
  const [copiado, setCopiado] = useState(false);
  const texto = textoResumoPregacao(resumo);

  function baixar() {
    const blob = new Blob([texto.replace(/\*/g, '').replace(/_/g, '')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${nomeArquivo}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function whatsapp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch { /* sem permissão de área de transferência */ }
  }

  return (
    <div style={grade
      ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 8 }
      : { display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button onClick={whatsapp} style={botao(VERDE, 'rgba(37,211,102,0.14)')} title={pt ? 'Enviar pelo WhatsApp' : 'Send via WhatsApp'}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>
        WhatsApp
      </button>
      <button onClick={baixar} style={botao(AZUL, 'rgba(147,197,253,0.12)')} title={pt ? 'Baixar o resumo (.txt)' : 'Download summary (.txt)'}>
        <Download size={16} /> {pt ? 'Baixar' : 'Download'}
      </button>
      <button onClick={() => baixarCartaoFeed(resumo, nomeArquivo)} style={botao(ROSA, 'rgba(225,48,108,0.12)')} title={pt ? 'Baixar imagem para o feed do Instagram (1080×1350)' : 'Download Instagram feed image (1080×1350)'}>
        <ImageIcon size={16} /> {pt ? 'Feed Instagram' : 'Instagram feed'}
      </button>
      <button onClick={copiar} style={botao(OURO, 'rgba(255,200,80,0.12)')} title={pt ? 'Copiar como legenda' : 'Copy as caption'}>
        {copiado ? <Check size={16} /> : <Copy size={16} />} {copiado ? (pt ? 'Copiado!' : 'Copied!') : (pt ? 'Copiar' : 'Copy')}
      </button>
    </div>
  );
}

/* ─── Conteúdo do cartão (texto + prévia do feed) ─── */
function ConteudoResumo({ resumo, pt, comTema = true }: { resumo: ResumoPregacao; pt: boolean; comTema?: boolean }) {
  const previa = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (previa.current) desenharCartaoFeed(previa.current, resumo);
  }, [resumo]);

  return (
    <div style={{ display: 'grid', gap: 10, fontSize: 'clamp(15px,1.8vw,16px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.88)', overflowWrap: 'break-word', minWidth: 0 }}>
      {comTema && <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>🔥 {resumo.tema}</div>}
      <div><b style={{ color: OURO }}>📖 Texto:</b> {resumo.texto}</div>
      <div><b style={{ color: OURO }}>🎬 Introdução:</b> {resumo.exordio}</div>
      <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(255,200,80,0.10)', borderLeft: `3px solid ${OURO}` }}>
        <b style={{ color: OURO }}>🎯 Proposição:</b> {resumo.proposicao}
      </div>
      <div style={{ borderRadius: 12, border: '1px solid rgba(147,197,253,0.30)', background: 'rgba(147,197,253,0.06)', padding: '12px 14px' }}>
        <div style={{ fontStyle: 'italic', fontWeight: 800, color: '#fff' }}>❓ {resumo.transicao}</div>
        <div style={{ margin: '6px 0 8px', fontSize: 14, fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: AZUL }}>
          👉 {pt ? 'Resposta em' : 'Answer in'} {resumo.chave}
        </div>
        <ol style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 6 }}>
          {resumo.pontos.map((p, i) => (
            <li key={i}>
              <b style={{ color: AZUL }}>{resumo.rotulo} {i + 1} —</b>{' '}
              <b style={{ color: OURO }}>{p.resposta}:</b> {p.titulo}{' '}
              <span style={{ color: AZUL, fontWeight: 700 }}>({p.verso})</span>
            </li>
          ))}
        </ol>
      </div>
      <div><b style={{ color: OURO }}>✝️ Eixo cristológico:</b> {resumo.eixoCristologico}</div>
      <div><b style={{ color: OURO }}>💡 Ilustração:</b> {resumo.ilustracao}</div>
      <div><b style={{ color: OURO }}>🛠️ Aplicação:</b> {resumo.aplicacao}</div>
      <div><b style={{ color: OURO }}>🏁 Conclusão:</b> {resumo.conclusao}</div>
      <div style={{ marginTop: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase', color: ROSA, marginBottom: 8 }}>
          {pt ? 'Prévia do feed (1080×1350)' : 'Feed preview (1080×1350)'}
        </div>
        <canvas ref={previa} style={{ width: 'min(100%, 432px)', aspectRatio: '4 / 5', borderRadius: 12, boxShadow: '0 10px 40px rgba(0,0,0,0.5)', display: 'block' }} />
      </div>
    </div>
  );
}

/* ─── Painel dentro da pregação aberta ─── */
export default function ResumoPregacaoBotoes({ resumo, nomeArquivo, pt }: Props) {
  const [aberto, setAberto] = useState(false);

  return (
    <div id="resumo-pregacao" style={{ marginBottom: 24, borderRadius: 16, border: '1px solid rgba(37,211,102,0.30)', background: 'linear-gradient(145deg, rgba(37,211,102,0.08) 0%, rgba(5,7,26,0.95) 100%)', padding: 'clamp(12px,3.5vw,16px) clamp(12px,3.5vw,18px)', scrollMarginTop: 80 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 220px', minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase', color: VERDE }}>
            📲 {pt ? 'Resumo rápido da pregação' : 'Quick sermon summary'}
          </div>
          <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.60)', marginTop: 4 }}>
            {pt ? 'Cartão para ler em 1 minuto ou usar como legenda.' : 'A one-minute card or caption.'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <BarraAcoes resumo={resumo} nomeArquivo={nomeArquivo} pt={pt} />
          <button onClick={() => setAberto(v => !v)} style={botao('rgba(255,255,255,0.80)', 'rgba(255,255,255,0.05)')}>
            {pt ? (aberto ? 'Ocultar' : 'Ver cartão') : (aberto ? 'Hide' : 'View card')}
            <ChevronDown size={16} style={{ transform: aberto ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>
        </div>
      </div>

      {aberto && (
        <div style={{ marginTop: 16 }}>
          <ConteudoResumo resumo={resumo} pt={pt} />
        </div>
      )}
    </div>
  );
}

/* ─── Janela rápida do chip "Resumo" ───
   No celular sobe como folha inferior; no computador fica centralizada.
   Fecha com X, Esc ou clique fora; as ações ficam fixas no rodapé. */
export function ResumoPregacaoModal({ resumo, nomeArquivo, pt, onFechar, onAbrirPregacao }: Props & { onFechar: () => void; onAbrirPregacao?: () => void }) {
  const [estreito, setEstreito] = useState(() => window.innerWidth < 640);
  const fechar = useRef(onFechar);
  fechar.current = onFechar;

  useEffect(() => {
    const aoRedimensionar = () => setEstreito(window.innerWidth < 640);
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Escape') fechar.current(); };
    window.addEventListener('resize', aoRedimensionar);
    window.addEventListener('keydown', aoTeclar);
    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('resize', aoRedimensionar);
      window.removeEventListener('keydown', aoTeclar);
      document.body.style.overflow = overflowAntes;
    };
  }, []);

  return createPortal(
    <div
      onClick={onFechar}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(2,3,12,0.72)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: estreito ? 'flex-end' : 'center', justifyContent: 'center', padding: estreito ? 0 : 24,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={pt ? 'Resumo da pregação' : 'Sermon summary'}
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 680, maxHeight: estreito ? '92vh' : '88vh', display: 'flex', flexDirection: 'column',
          background: 'linear-gradient(160deg, #0d1233 0%, #05071a 100%)', border: '1px solid rgba(37,211,102,0.35)',
          borderRadius: estreito ? '20px 20px 0 0' : 20, boxShadow: '0 24px 80px rgba(0,0,0,0.6)', overflow: 'hidden',
        }}
      >
        {/* Cabeçalho */}
        <div style={{ padding: estreito ? '10px 16px 12px' : '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          {estreito && <div style={{ width: 44, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.25)', margin: '0 auto 10px' }} />}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase', color: VERDE }}>
                📲 {pt ? 'Resumo rápido' : 'Quick summary'} · {resumo.texto}
              </div>
              <div style={{ fontSize: estreito ? 18 : 20, fontWeight: 900, color: '#fff', lineHeight: 1.3, marginTop: 4 }}>🔥 {resumo.tema}</div>
            </div>
            <button onClick={onFechar} aria-label={pt ? 'Fechar' : 'Close'} style={{ ...botao('rgba(255,255,255,0.85)', 'rgba(255,255,255,0.06)'), padding: 8 }}>
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Corpo com rolagem */}
        <div style={{ overflowY: 'auto', padding: estreito ? '14px 16px' : '18px 20px' }}>
          <ConteudoResumo resumo={resumo} pt={pt} comTema={false} />
        </div>

        {/* Rodapé fixo com as ações */}
        <div style={{ padding: estreito ? '12px 16px calc(16px + env(safe-area-inset-bottom))' : '14px 20px', borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,7,26,0.95)', display: 'grid', gap: 8 }}>
          <BarraAcoes resumo={resumo} nomeArquivo={nomeArquivo} pt={pt} grade />
          {onAbrirPregacao && (
            <button onClick={onAbrirPregacao} style={{ ...botao('rgba(255,255,255,0.80)', 'rgba(255,255,255,0.05)'), width: '100%' }}>
              {pt ? 'Abrir a pregação completa' : 'Open full sermon'} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
