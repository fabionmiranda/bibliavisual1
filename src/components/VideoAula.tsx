/* Videoaula do início das aulas de /teologia (vídeo + e-book da aula, se houver).
   - url vazio  → mostra “Em breve no YouTube”.
   - url válido → player embutido (youtube-nocookie).
   Aceita https://www.youtube.com/watch?v=ID, https://youtu.be/ID ou só o ID.
   - ebook (opcional) → cartão com botão para baixar o PDF, ao lado do vídeo (embaixo no celular).
   - compartilhar (opcional) → botões “Copiar resumo da aula” e “Legenda para Instagram”, abaixo do e-book. */
import type { ReactNode } from 'react';
import CompartilharAula from './CompartilharAula';
import type { TextosAula } from '../data/compartilharAulas';

const idDoVideo = (url: string) => {
  const u = url.trim();
  if (!u) return null;
  const m = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) ?? u.match(/^([\w-]{11})$/);
  return m ? m[1] : null;
};

export interface EbookAula {
  /** caminho do PDF em /public (ex.: /ebooks/ebook-aula-01-grego.pdf) */
  href: string;
  /** nome sugerido para o arquivo baixado */
  arquivo: string;
  /** texto grande da mini capa (ex.: λόγος) */
  capa: string;
  /** linha de detalhes (ex.: PDF · 31 páginas · 7 MB) */
  info: string;
  /** título do cartão (padrão: “Toda a Aula 01 para estudar e imprimir”) */
  titulo?: string;
}

function CartaoEbook({ e, cor, children }: { e: EbookAula; cor: string; children?: ReactNode }) {
  return (
    <aside aria-label="E-book da aula" style={{ flex: '1 1 250px', maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 14, padding: 18, borderRadius: 22, border: `1px solid ${cor}55`, background: `linear-gradient(160deg, ${cor}24, #070f24 70%)`, boxShadow: '0 18px 50px rgba(0,0,0,0.35)' }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <span aria-hidden style={{ position: 'relative', flexShrink: 0, width: 74, height: 100, borderRadius: '4px 10px 10px 4px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `radial-gradient(ellipse at 70% 20%, ${cor}66, #071433 75%)`, border: `1px solid ${cor}80`, boxShadow: `inset 6px 0 0 ${cor}55, 0 8px 20px rgba(0,0,0,0.4)` }}>
          <span lang={/[֐-׿]/.test(e.capa) ? 'he' : 'grc'} style={{ fontFamily: /[֐-׿]/.test(e.capa) ? 'var(--font-hebrew)' : 'var(--font-garamond)', fontSize: 22, color: '#fff' }}>{e.capa}</span>
          <span style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 8, fontWeight: 700, letterSpacing: '0.12em', color: cor }}>E-BOOK</span>
        </span>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: cor }}>📘 E-book da aula</div>
          <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', lineHeight: 1.25, marginTop: 4 }}>{e.titulo ?? 'Toda a Aula 01 para estudar e imprimir'}</div>
          <div style={{ fontSize: 13.5, color: 'rgba(230,238,255,0.7)', marginTop: 4 }}>{e.info}</div>
        </div>
      </div>
      <a href={e.href} download={e.arquivo}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '12px 16px', borderRadius: 14, fontWeight: 900, fontSize: 16, color: '#0a0f1e', background: cor, textDecoration: 'none' }}>
        <span aria-hidden>⬇</span> Baixar e-book (PDF)
      </a>
      <a href={e.href} target="_blank" rel="noopener noreferrer" style={{ textAlign: 'center', fontSize: 14, fontWeight: 700, color: cor, textDecoration: 'none' }}>Abrir no navegador ↗</a>
      {children}
    </aside>
  );
}

export default function VideoAula({ url, cor, titulo, ebook, compartilhar }: { url: string; cor: string; titulo: string; ebook?: EbookAula; compartilhar?: TextosAula }) {
  const id = idDoVideo(url);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'stretch', gap: 16, margin: '0 auto clamp(32px,5vw,48px)' }}>
      <section aria-label={`Videoaula: ${titulo}`} style={{ flex: '1 1 460px', maxWidth: 640, alignSelf: compartilhar ? 'flex-start' : 'center', borderRadius: 22, overflow: 'hidden', border: `1px solid ${cor}55`, background: `radial-gradient(ellipse 70% 80% at 50% 50%, ${cor}22, #050b1c 75%)`, boxShadow: '0 18px 50px rgba(0,0,0,0.35)' }}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9' }}>
          {id ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`}
              title={titulo}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20, textAlign: 'center' }}>
              <span aria-hidden style={{ width: 'clamp(64px,9vw,92px)', aspectRatio: '1.45', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ff0033', boxShadow: '0 0 36px rgba(255,0,51,0.45)' }}>
                <span style={{ width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderLeft: '20px solid #fff', marginLeft: 4 }} />
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fff', padding: '6px 14px', borderRadius: 99, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)' }}>🎬 Videoaula · em breve no YouTube</span>
              <span style={{ fontSize: 'clamp(15px,1.7vw,17px)', color: 'rgba(230,238,255,0.75)', maxWidth: 420, lineHeight: 1.5 }}>A videoaula está sendo gravada. Assim que for publicada, ela aparecerá aqui.</span>
            </div>
          )}
        </div>
      </section>
      {ebook && <CartaoEbook e={ebook} cor={cor}>{compartilhar && <CompartilharAula textos={compartilhar} cor={cor} />}</CartaoEbook>}
      {!ebook && compartilhar && (
        <aside aria-label="Compartilhe a aula" style={{ flex: '1 1 250px', maxWidth: 640, padding: 18, borderRadius: 22, border: `1px solid ${cor}55`, background: `linear-gradient(160deg, ${cor}24, #070f24 70%)` }}>
          <CompartilharAula textos={compartilhar} cor={cor} />
        </aside>
      )}
    </div>
  );
}
