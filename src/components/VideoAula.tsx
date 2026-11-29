/* Videoaula do início das aulas de /teologia (só o vídeo, em largura total).
   - url vazio  → mostra “Em breve no YouTube”.
   - url válido → player embutido (youtube-nocookie).
   Aceita https://www.youtube.com/watch?v=ID, https://youtu.be/ID ou só o ID. */

const idDoVideo = (url: string) => {
  const u = url.trim();
  if (!u) return null;
  const m = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) ?? u.match(/^([\w-]{11})$/);
  return m ? m[1] : null;
};

export default function VideoAula({ url, cor, titulo }: { url: string; cor: string; titulo: string }) {
  const id = idDoVideo(url);
  return (
    <section aria-label={`Videoaula: ${titulo}`} style={{ width: '100%', maxWidth: 640, margin: '0 auto clamp(32px,5vw,48px)', borderRadius: 22, overflow: 'hidden', border: `1px solid ${cor}55`, background: `radial-gradient(ellipse 70% 80% at 50% 50%, ${cor}22, #050b1c 75%)`, boxShadow: '0 18px 50px rgba(0,0,0,0.35)' }}>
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
  );
}
