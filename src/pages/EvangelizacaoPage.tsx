import { createContext, useContext, useEffect, useState, type ReactNode, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { baixarLegenda, baixarFolheto, slugPericope, urlPericope } from '../utils/evangelismoMateriais';
import {
  Flame, BookOpen, MessageCircle, Sun, CalendarCheck, ChevronDown, Heart, Cross, Crown,
  Users, Check, Footprints, FileText, ImageDown, Link2, Building2, Smartphone, ScrollText, Lock,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../contexts/LanguageContext';
import { REFERENCIAS, REF_POR_ID } from '../data/evangelizacaoReferencias';
import {
  TEORIA, MENSAGEM_NOTAS, ERROS_MENSAGEM, ERROS_NOTAS, CIDADE, CIDADE_NOTAS, REDES, REDES_NOTAS,
  OBJECOES, PRINCIPIOS_CONVERSA, PRINCIPIOS_NOTAS, PRATICA_NOTAS, METODO_PERICOPE, METODO_NOTAS,
  type Nota, type Estrategia,
} from '../data/evangelismoConteudo';
import { JOAO, JOAO_INTRO, LIVROS_NT, type Pericope } from '../data/evangelismoJoao';
import { JOAO_INTRO_PERICOPES, type Introducao, type PerguntaGancho } from '../data/evangelismoJoaoIntro';
import { JOAO_CHAVES, rotuloPonto, separarFaixa, type PalavraChave } from '../data/evangelismoJoaoChaves';
import { JOAO_QUIASMAS, type Quiasma } from '../data/evangelismoJoaoQuiasmas';
import { JOAO_REDENCAO, type HistoriaRedencao } from '../data/evangelismoJoaoRedencao';

// ─── Design tokens ──────────────────────────────────────────────
const C = {
  bg:     '#0A1628',
  panel:  'rgba(255,255,255,0.035)',
  border: 'rgba(255,255,255,0.10)',
  gold:   'rgba(212,175,55,1)',
  cyan:   'rgba(0,229,255,1)',
  blue:   'rgba(96,165,250,1)',
  green:  'rgba(52,211,153,1)',
  rose:   'rgba(251,113,133,1)',
  purple: 'rgba(167,139,250,1)',
  orange: 'rgba(251,146,60,1)',
  text:   'rgba(235,242,252,0.96)',
  soft:   'rgba(225,235,250,0.85)',
  muted:  'rgba(225,235,250,0.60)',
};
// Mesma tipografia do Devocional: Space Grotesk em toda a página
const SANS = "'Space Grotesk', system-ui, sans-serif";
const SERIF = SANS;
const TITLE = SANS;
const alpha = (c: string, a: number) => c.replace(/,1\)$/, `,${a})`);

// Tamanhos de leitura confortável
const T = {
  body:  'clamp(19px,2.1vw,21px)',
  small: 'clamp(17px,1.9vw,18px)',
  h2:    'clamp(32px,5.2vw,50px)',
  h3:    'clamp(22px,2.7vw,27px)',
};

// Cor de cada etapa (codificação didática)
const CorEtapa = createContext<string>('rgba(212,175,55,1)');
const useCor = () => useContext(CorEtapa);

// Texto com ênfase: **trecho** vira marca-texto colorido
function Rich({ t }: { t: string }) {
  const cor = useCor();
  const partes = t.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {partes.map((p, i) => i % 2 === 1
        ? <strong key={i} style={{ color: '#fff', fontWeight: 700, background: `linear-gradient(transparent 58%, ${alpha(cor, 0.38)} 58%)`, padding: '0 2px' }}>{p}</strong>
        : <span key={i}>{p}</span>)}
    </>
  );
}

// Caixas didáticas
const DESTAQUES = {
  dica:    { emoji: '💡', rotulo: 'Dica',       cor: 'rgba(52,211,153,1)' },
  atencao: { emoji: '⚠️', rotulo: 'Atenção',    cor: 'rgba(251,146,60,1)' },
  lembre:  { emoji: '📌', rotulo: 'Lembre-se',  cor: 'rgba(0,229,255,1)' },
} as const;
function Destaque({ tipo, children }: { tipo: keyof typeof DESTAQUES; children: ReactNode }) {
  const d = DESTAQUES[tipo];
  return (
    <div style={{ marginTop: 22, display: 'flex', gap: 14, alignItems: 'flex-start', padding: '18px 20px', borderRadius: 16, background: alpha(d.cor, 0.09), border: `1px solid ${alpha(d.cor, 0.4)}`, borderLeft: `5px solid ${d.cor}` }}>
      <span style={{ fontSize: 26, lineHeight: 1 }} aria-hidden>{d.emoji}</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase', color: d.cor, marginBottom: 4 }}>{d.rotulo}</div>
        <div style={{ fontSize: T.body, lineHeight: 1.6, color: C.text }}>{children}</div>
      </div>
    </div>
  );
}

// ─── Notas de rodapé ────────────────────────────────────────────
// Cada aba cria um coletor; marcar() devolve os números sobrescritos.
function criarNotas() {
  const lista: Nota[] = [];
  const marcar = (ns?: Nota[]) => (ns ?? []).map(n => { lista.push(n); return lista.length; });
  return { lista, marcar };
}

function Sup({ nums }: { nums: number[] }) {
  if (!nums.length) return null;
  return (
    <sup style={{ marginLeft: 3, fontSize: '0.62em', fontWeight: 700 }}>
      {nums.map((n, i) => (
        <a key={n} href={`#nota-${n}`} style={{ color: C.gold, textDecoration: 'none' }}>
          {n}{i < nums.length - 1 ? ',' : ''}
        </a>
      ))}
    </sup>
  );
}

function RefABNT({ id }: { id: string }) {
  const r = REF_POR_ID[id];
  if (!r) return null;
  return (
    <span>
      {r.abnt} {r.titulo && <strong>{r.titulo}</strong>}{r.resto}
    </span>
  );
}

function NotasRodape({ lista }: { lista: Nota[] }) {
  if (!lista.length) return null;
  return (
    <div style={{ marginTop: 56, paddingTop: 22, borderTop: `1px solid ${C.border}` }}>
      <div style={{ fontFamily: TITLE, color: C.gold, fontSize: 17, letterSpacing: '0.14em', marginBottom: 16 }}>
        NOTAS
      </div>
      <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 14 }}>
        {lista.map((n, i) => (
          <li key={i} id={`nota-${i + 1}`} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 6, fontSize: T.small, lineHeight: 1.65, scrollMarginTop: 140 }}>
            <span style={{ color: C.gold, fontWeight: 800 }}>{i + 1}</span>
            <span>
              <span style={{ color: C.soft }}>{n.texto}</span>
              <span style={{ display: 'block', color: C.muted, marginTop: 4 }}><RefABNT id={n.ref} /></span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ─── Componentes base ───────────────────────────────────────────
function Titulo({ kicker, modulo, children, sub }: { kicker?: string; modulo?: number; children: ReactNode; sub?: string }) {
  const m = modulo ? MODULOS[modulo - 1] : undefined;
  const cor = m ? m.cor : C.gold;
  return (
    <header style={{ marginBottom: 44 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: SANS, color: cor, fontSize: 14, fontWeight: 900, letterSpacing: '0.24em', marginBottom: 12 }}>
          {m ? `${m.emoji}  ETAPA ${modulo} DE ${MODULOS.length}` : kicker}
        </div>
        <h2 style={{ fontFamily: TITLE, fontSize: T.h2, fontWeight: 900, letterSpacing: '-0.02em', margin: 0, lineHeight: 1.1, color: '#fff' }}>{children}</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '20px auto 0' }}>
          <span style={{ width: 48, height: 2, borderRadius: 2, background: alpha(cor, 0.6) }} />
          <span style={{ width: 8, height: 8, transform: 'rotate(45deg)', background: cor }} />
          <span style={{ width: 48, height: 2, borderRadius: 2, background: alpha(cor, 0.6) }} />
        </div>
        {sub && <p style={{ color: C.soft, fontSize: T.body, lineHeight: 1.65, maxWidth: 700, margin: '20px auto 0', textAlign: 'center' }}>{sub}</p>}
      </div>
      {m && (
        <div style={{
          marginTop: 32, borderRadius: 18, padding: 'clamp(18px,3.4vw,26px) clamp(18px,4vw,32px)',
          background: alpha(cor, 0.08), border: `1px solid ${alpha(cor, 0.35)}`, borderLeft: `5px solid ${cor}`,
        }}>
          <div style={{ fontFamily: SANS, fontSize: 14, fontWeight: 900, letterSpacing: '0.18em', color: cor, marginBottom: 12 }}>
            🎯 NESTA ETAPA VOCÊ VAI APRENDER
          </div>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
            {m.objetivos.map((o, i) => (
              <li key={o} style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: T.body, lineHeight: 1.5 }}>
                <span style={{ width: 28, height: 28, borderRadius: 28, background: cor, color: '#0A1628', fontWeight: 900, fontSize: 15, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</span>
                <span>{o}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </header>
  );
}

function Painel({ children, cor = C.gold, style }: { children: ReactNode; cor?: string; style?: CSSProperties }) {
  return (
    <div style={{
      background: C.panel, border: `1px solid ${C.border}`,
      borderRadius: 20, padding: 'clamp(22px,4vw,36px)', ...style,
    }} data-cor={cor}>{children}</div>
  );
}

function H3({ children }: { children: ReactNode; cor?: string }) {
  return <h3 style={{ fontFamily: TITLE, fontSize: T.h3, fontWeight: 800, letterSpacing: '-0.01em', color: '#fff', margin: 0, lineHeight: 1.25 }}>{children}</h3>;
}

function Lista({ itens }: { itens: string[]; cor?: string }) {
  const cor = useCor();
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0', display: 'grid', gap: 10 }}>
      {itens.map(i => (
        <li key={i} style={{ display: 'flex', gap: 12, fontSize: T.body, lineHeight: 1.65, color: C.text }}>
          <span style={{ width: 7, height: 7, borderRadius: 9, background: cor, flexShrink: 0, marginTop: '0.62em' }} />
          <span><Rich t={i} /></span>
        </li>
      ))}
    </ul>
  );
}

function Citacao({ children, autor }: { children: ReactNode; autor: string }) {
  return (
    <blockquote style={{
      margin: '0 auto', maxWidth: 760, padding: '6px 0 6px 24px', borderLeft: `3px solid ${C.gold}`,
      fontFamily: SERIF, fontSize: 'clamp(20px,2.6vw,26px)', fontStyle: 'italic', lineHeight: 1.5, color: C.text,
    }}>
      {children}
      <footer style={{ fontFamily: TITLE, fontStyle: 'normal', fontSize: 17, letterSpacing: '0.16em', color: C.gold, marginTop: 10 }}>{autor}</footer>
    </blockquote>
  );
}

function Acordeao({ titulo, children, cor, sup, abertoInicial = false, id }: { titulo: ReactNode; children: ReactNode; cor: string; sup?: number[]; abertoInicial?: boolean; id?: string }) {
  const [aberto, setAberto] = useState(abertoInicial);
  return (
    <div id={id} style={{ background: C.panel, border: `1px solid ${aberto ? alpha(cor, 0.45) : C.border}`, borderRadius: 14, overflow: 'hidden', transition: 'border-color .2s', scrollMarginTop: 170 }}>
      <button
        onClick={() => setAberto(a => !a)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
          padding: 'clamp(14px,3vw,20px) clamp(14px,3.4vw,24px)', background: 'transparent', border: 'none', color: C.text,
          fontSize: T.body, fontWeight: 700, textAlign: 'left', cursor: 'pointer', lineHeight: 1.4,
        }}
      >
        <span>{titulo}{sup && <Sup nums={sup} />}</span>
        <ChevronDown size={22} color={cor} style={{ transform: aberto ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }} />
      </button>
      <AnimatePresence initial={false}>
        {aberto && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
            <div style={{ padding: '0 clamp(14px,3.4vw,24px) clamp(16px,3.4vw,24px)' }}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckItem({ feito, onClick, children, cor }: { feito: boolean; onClick: () => void; children: ReactNode; cor: string }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 12, width: '100%', textAlign: 'left',
        background: feito ? alpha(cor, 0.09) : 'transparent', border: `1px solid ${feito ? alpha(cor, 0.4) : C.border}`,
        borderRadius: 12, padding: '12px 14px', color: feito ? C.text : C.soft, cursor: 'pointer', fontSize: T.small, lineHeight: 1.55,
      }}
    >
      <span style={{
        width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 1,
        border: `1.5px solid ${feito ? cor : 'rgba(255,255,255,0.35)'}`, background: feito ? cor : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {feito && <Check size={15} color="#06081a" strokeWidth={3} />}
      </span>
      <span>{children}</span>
    </button>
  );
}

function useStoredList(key: string) {
  const [set, setSet] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(set)); } catch { /* ignore */ } }, [key, set]);
  const toggle = (id: string) => setSet(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  return [set, toggle, () => setSet([])] as const;
}

const CORES = [C.gold];

// ─── 1. Teoria ──────────────────────────────────────────────────
function SecaoTeoria() {
  const { lista, marcar } = criarNotas();
  return (
    <section>
      <Titulo modulo={1} sub="Os fundamentos bíblicos e teológicos: o que é evangelizar, por que fazemos e quem age na evangelização.">
        Teologia da Evangelização
      </Titulo>
      <div style={{ display: 'grid', gap: 22 }}>
        {TEORIA.map((b, i) => {
          const cor = MODULOS[0].cor;
          return (
            <Painel key={b.titulo} cor={cor}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ width: 40, height: 40, borderRadius: 40, background: cor, color: '#0A1628', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: TITLE, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                  <H3>{b.titulo}<Sup nums={marcar(b.notas)} /></H3>
                </div>
                {b.ref && <span style={{ fontSize: T.small, color: C.muted, fontWeight: 700 }}>{b.ref}</span>}
              </div>
              <p style={{ fontSize: T.body, lineHeight: 1.8, color: C.text, margin: '14px 0 0' }}><Rich t={b.texto} /></p>
              {b.pontos && <Lista itens={b.pontos} cor={cor} />}
            </Painel>
          );
        })}
      </div>
      <Destaque tipo="lembre">Você é responsável pela <strong>fidelidade</strong> ao anunciar; Deus é responsável pelos <strong>resultados</strong>.</Destaque>
      <Destaque tipo="atencao">Boas obras abrem portas, mas não substituem a mensagem: <strong>o evangelho precisa ser falado</strong> (Rm 10.17).</Destaque>
      <NotasRodape lista={lista} />
    </section>
  );
}

// ─── 2. Mensagem ────────────────────────────────────────────────
const MENSAGEM = [
  { icon: Crown, cor: C.gold,  titulo: 'Deus',     sub: 'Criador, Santo e Juiz',  texto: 'Deus nos criou para Ele e é **perfeitamente santo e justo**. Só o conhecemos porque Ele **se revelou em sua Palavra**.', refs: ['Gn 1.27', 'Is 6.3', '2Tm 3.15'] },
  { icon: Flame, cor: C.rose,  titulo: 'Homem',    sub: 'Pecador e condenado',    texto: '**Todos pecamos** — não só erramos, mas nos rebelamos. O salário do pecado é a morte, e não podemos nos salvar.', refs: ['Rm 3.23', 'Rm 6.23', 'Ef 2.1-3'] },
  { icon: Cross, cor: C.blue,  titulo: 'Cristo',   sub: 'Salvador suficiente',    texto: 'Jesus, Deus feito homem, viveu sem pecado, **morreu como substituto** levando a ira que merecíamos e ressuscitou ao terceiro dia.', refs: ['2Co 5.21', '1Pe 3.18', '1Co 15.3-4'] },
  { icon: Heart, cor: C.green, titulo: 'Resposta', sub: 'Arrependimento e fé',    texto: 'Deus ordena que todos **se arrependam e confiem somente em Cristo**. Não é obra nossa nem oração mágica: **é pela graça, mediante a fé** — dar as costas ao pecado e entregar-se a Jesus como Senhor.', refs: ['Mc 1.15', 'Ef 2.8-9', 'Rm 10.9'] },
];

function SecaoMensagem() {
  const { lista, marcar } = criarNotas();
  const supMsg = marcar(MENSAGEM_NOTAS);
  const supErros = marcar(ERROS_NOTAS);
  return (
    <section>
      <Titulo modulo={2} sub="Quatro verdades que precisam estar presentes em toda apresentação do evangelho.">
        A Mensagem<Sup nums={supMsg} />
      </Titulo>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 18 }}>
        {MENSAGEM.map((m, i) => (
          <div key={m.titulo} style={{ background: alpha(m.cor, 0.06), border: `1px solid ${alpha(m.cor, 0.32)}`, borderRadius: 18, padding: 'clamp(20px,4vw,28px)', position: 'relative' }}>
            <span style={{ position: 'absolute', top: 14, right: 20, fontFamily: TITLE, fontSize: 40, color: alpha(m.cor, 0.22) }}>{i + 1}</span>
            <m.icon size={30} color={m.cor} />
            <div style={{ fontFamily: TITLE, fontSize: 26, fontWeight: 700, color: m.cor, margin: '14px 0 2px' }}>{m.titulo}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{m.sub}</div>
            <p style={{ fontSize: T.body, lineHeight: 1.7, color: C.text }}><Rich t={m.texto} /></p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {m.refs.map(r => <span key={r} style={{ fontSize: 16, padding: '4px 11px', borderRadius: 20, background: alpha(m.cor, 0.14), color: m.cor, fontWeight: 700 }}>{r}</span>)}
            </div>
          </div>
        ))}
      </div>

      <Destaque tipo="dica">Memorize um versículo para cada verdade — <strong>Gn 1.27 · Rm 3.23 · 2Co 5.21 · Mc 1.15</strong>. Com eles você explica o evangelho em 3 minutos.</Destaque>
      <Destaque tipo="lembre">A salvação é <strong>somente pela graça, mediante a fé, somente em Cristo</strong>: “não de obras, para que ninguém se glorie” (Ef 2.8-9). Ao apresentar o evangelho, <strong>abra a Bíblia e leia os textos</strong>: é a Palavra que gera fé (Rm 10.17).</Destaque>
      <div style={{ marginTop: 52 }}>
        <H3>Distorções comuns a evitar<Sup nums={supErros} /></H3>
        <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
          {ERROS_MENSAGEM.map(e => (
            <div key={e.erro} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 10, background: C.panel, border: `1px solid ${C.border}`, borderRadius: 14, padding: '16px 20px' }}>
              <strong style={{ color: C.rose, fontSize: T.body }}>✕ {e.erro}</strong>
              <span style={{ color: C.soft, fontSize: T.body, lineHeight: 1.6 }}><Rich t={e.fix} /></span>
            </div>
          ))}
        </div>
      </div>

      <Painel cor={C.gold} style={{ marginTop: 36 }}>
        <p style={{ margin: 0, fontSize: T.body, lineHeight: 1.7 }}>
          <strong style={{ color: C.gold }}>Recurso:</strong> leia o livreto{' '}
          <Link to="/biblioteca/livretos/o-evangelho-de-jesus-cristo" style={{ color: C.blue, fontWeight: 700 }}>“O Evangelho de Jesus Cristo” (Paul Washer)</Link>{' '}
          na Biblioteca — ótimo para estudar e entregar a alguém.
        </p>
      </Painel>
      <NotasRodape lista={lista} />
    </section>
  );
}

// ─── 3. Prática diária ──────────────────────────────────────────
const RITMO = [
  { hora: 'Manhã', icon: Sun, cor: C.gold, itens: ['Ore por 3 pessoas pelo nome (sua “lista dos 3”).', 'Peça a Deus uma porta aberta hoje (Cl 4.3).', 'Leia um trecho de João e memorize um versículo.'] },
  { hora: 'Durante o dia', icon: Footprints, cor: C.blue, itens: ['Trate pessoas como almas eternas, não como interrupções.', 'Faça uma pergunta além do superficial.', 'Ofereça-se para orar por alguém — e ore ali mesmo.', 'Deixe sua fé aparecer naturalmente na conversa.'] },
  { hora: 'Noite', icon: BookOpen, cor: C.purple, itens: ['Anote as conversas e o próximo passo com cada pessoa.', 'Agradeça pelas portas abertas — e pelas fechadas.', 'Em família, ore pelos vizinhos e pelos missionários.'] },
];
const PONTES = [
  { titulo: 'Pergunta diagnóstica', texto: '“Se você morresse hoje e Deus perguntasse por que deveria deixá-lo entrar no céu, o que responderia?”' },
  { titulo: 'Pergunta espiritual', texto: '“Você tem alguma crença espiritual? Quem você acha que Jesus é?”' },
  { titulo: 'Ponte pela dor', texto: '“Sinto muito pelo que você está passando. Posso compartilhar o que me sustenta em momentos assim?”' },
  { titulo: 'Ponte pelo testemunho', texto: 'Em 2 minutos: quem eu era → como conheci Cristo → o que mudou. Termine apontando para Ele.' },
  { titulo: 'Ponte pela leitura', texto: '“Você toparia ler o Evangelho de João comigo, um trecho por semana?”' },
];
const CHECKLIST = ['Orei pela minha lista dos 3', 'Pedi uma porta aberta', 'Tive uma conversa intencional', 'Mencionei Jesus ou a Escritura', 'Anotei o próximo passo'];

function SecaoPratica() {
  const { lista, marcar } = criarNotas();
  const sup = marcar(PRATICA_NOTAS);
  const hoje = new Date().toISOString().slice(0, 10);
  const [feitos, toggle, limpar] = useStoredList('bve-evangelismo-check-' + hoje);
  const [nomes, setNomes] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('bve-evangelismo-lista3') || '["","",""]'); } catch { return ['', '', '']; }
  });
  useEffect(() => { try { localStorage.setItem('bve-evangelismo-lista3', JSON.stringify(nomes)); } catch { /* ignore */ } }, [nomes]);

  return (
    <section>
      <Titulo modulo={3} sub="Evangelismo não é um evento, é um estilo de vida. Um ritmo simples para cada dia.">
        Prática Diária<Sup nums={sup} />
      </Titulo>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 18 }}>
        {RITMO.map(r => (
          <Painel key={r.hora} cor={r.cor}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><r.icon size={22} color={r.cor} /><H3 cor={r.cor}>{r.hora}</H3></div>
            <Lista itens={r.itens} cor={r.cor} />
          </Painel>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 20, marginTop: 28 }}>
        <Painel cor={C.green}>
          <H3 cor={C.green}>Minha lista dos 3</H3>
          <p style={{ color: C.soft, fontSize: T.small, lineHeight: 1.6 }}>Pessoas por quem você ora todos os dias e com quem busca falar de Cristo. Fica salvo neste aparelho.</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {nomes.map((nome, i) => (
              <input key={i} value={nome} placeholder={`Pessoa ${i + 1}`}
                onChange={e => setNomes(l => l.map((x, j) => j === i ? e.target.value : x))}
                style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: 10, padding: '12px 14px', color: C.text, fontSize: T.body, outline: 'none' }} />
            ))}
          </div>
        </Painel>
        <Painel cor={C.blue}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <H3 cor={C.blue}>Checklist de hoje</H3>
            <span style={{ fontSize: T.small, color: C.muted }}>{feitos.length}/{CHECKLIST.length}</span>
          </div>
          <div style={{ display: 'grid', gap: 8, marginTop: 14 }}>
            {CHECKLIST.map(c => <CheckItem key={c} feito={feitos.includes(c)} onClick={() => toggle(c)} cor={C.blue}>{c}</CheckItem>)}
          </div>
          {feitos.length > 0 && <button onClick={limpar} style={{ marginTop: 10, background: 'none', border: 'none', color: C.muted, fontSize: 16, cursor: 'pointer' }}>Limpar</button>}
        </Painel>
      </div>

      <div style={{ marginTop: 48 }}>
        <H3>Pontes para iniciar conversas</H3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 14, marginTop: 18 }}>
          {PONTES.map(p => (
            <div key={p.titulo} style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 800, color: C.gold, marginBottom: 8, fontSize: T.small, letterSpacing: '0.04em' }}>{p.titulo}</div>
              <div style={{ fontFamily: SERIF, fontSize: 'clamp(19px,2.2vw,21px)', lineHeight: 1.5, color: C.text }}>{p.texto}</div>
            </div>
          ))}
        </div>
      </div>
      <Destaque tipo="lembre">Sem a Palavra é impossível conhecer a Deus: <strong>leve sempre um versículo para a conversa</strong> e convide a pessoa a ler a Bíblia (Rm 10.17; 2Tm 3.15).</Destaque>
      <Destaque tipo="dica">Comece pequeno: <strong>uma oração pelo nome e uma pergunta por dia</strong> já transformam sua rotina.</Destaque>
      <NotasRodape lista={lista} />
    </section>
  );
}

// ─── 4. Cidade & Redes ──────────────────────────────────────────
function Trilha({ itens, cor }: { itens: Estrategia[]; cor: string }) {
  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {itens.map((e, i) => (
        <Painel key={e.titulo} cor={cor}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <span style={{ fontFamily: TITLE, fontSize: 30, color: alpha(cor, 0.5), lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</span>
            <div style={{ flex: 1 }}>
              <H3 cor={cor}>{e.titulo}</H3>
              <p style={{ fontSize: T.body, lineHeight: 1.75, color: C.soft, margin: '10px 0 0' }}><Rich t={e.texto} /></p>
              <Lista itens={e.passos} cor={cor} />
            </div>
          </div>
        </Painel>
      ))}
    </div>
  );
}

function SecaoCidadeRedes() {
  const [modo, setModo] = useState<'cidade' | 'redes'>('cidade');
  const { lista, marcar } = criarNotas();
  const supC = marcar(CIDADE_NOTAS);
  const supR = marcar(REDES_NOTAS);
  const opcoes = [
    { id: 'cidade' as const, label: 'Presencial na cidade', icon: Building2, cor: C.orange, sup: supC },
    { id: 'redes' as const, label: 'Online nas redes', icon: Smartphone, cor: C.purple, sup: supR },
  ];
  return (
    <section>
      <Titulo modulo={4} sub="Duas trilhas de aprendizado: alcançar pessoas nas ruas, casas e instituições da sua cidade, e alcançar pessoas pelas redes sociais — sempre levando à igreja local.">
        Cidade &amp; Redes
      </Titulo>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 14, marginBottom: 34 }}>
        {opcoes.map(o => {
          const ativo = modo === o.id;
          return (
            <button key={o.id} onClick={() => setModo(o.id)} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '20px 18px', borderRadius: 16, cursor: 'pointer',
              background: ativo ? alpha(o.cor, 0.14) : C.panel, border: `1.5px solid ${ativo ? o.cor : C.border}`,
              color: ativo ? o.cor : C.soft, fontFamily: TITLE, fontSize: 'clamp(17px,2vw,20px)', fontWeight: 700,
            }}>
              <o.icon size={24} /> {o.label}<Sup nums={o.sup} />
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={modo} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          {modo === 'cidade' ? <Trilha itens={CIDADE} cor={C.orange} /> : <Trilha itens={REDES} cor={C.purple} />}
        </motion.div>
      </AnimatePresence>
      <Destaque tipo="lembre">Na rua ou na tela, o método muda, mas a mensagem não: <strong>salvação pela graça</strong> (Ef 2.8-9) anunciada <strong>pela Palavra</strong> (Rm 10.17).</Destaque>
      <Destaque tipo="atencao">Nas redes, <strong>nunca exponha conversas, nomes ou testemunhos sem autorização</strong>. Na rua, respeite as leis locais.</Destaque>
      <Destaque tipo="lembre">Em qualquer trilha, o alvo é o mesmo: <strong>levar a pessoa à Palavra e à igreja local</strong>.</Destaque>
      <NotasRodape lista={lista} />
    </section>
  );
}

// ─── 5. Conversas ───────────────────────────────────────────────
function SecaoConversas() {
  const { lista, marcar } = criarNotas();
  const supP = marcar(PRINCIPIOS_NOTAS);
  const supsObj = OBJECOES.map(o => marcar(o.nota ? [o.nota] : []));
  return (
    <section>
      <Titulo modulo={5} sub="Como conduzir conversas com mansidão e responder às objeções mais comuns.">
        Conversas &amp; Objeções
      </Titulo>
      <Painel cor={C.purple} style={{ marginBottom: 30 }}>
        <H3 cor={C.purple}>Princípios de uma boa conversa<Sup nums={supP} /></H3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))', gap: 12, marginTop: 16 }}>
          {PRINCIPIOS_CONVERSA.map(p => (
            <div key={p} style={{ display: 'flex', gap: 10, fontSize: T.body, lineHeight: 1.55 }}>
              <Check size={20} color={C.purple} style={{ flexShrink: 0, marginTop: 3 }} /> {p}
            </div>
          ))}
        </div>
      </Painel>
      <div style={{ display: 'grid', gap: 12 }}>
        {OBJECOES.map((o, i) => (
          <Acordeao key={o.q} titulo={o.q} cor={C.orange} sup={supsObj[i]}>
            <p style={{ margin: 0, fontSize: T.body, lineHeight: 1.8, color: C.soft }}><Rich t={o.r} /></p>
          </Acordeao>
        ))}
      </div>
      <Destaque tipo="dica">Diante de qualquer objeção, <strong>leve a pessoa ao texto bíblico</strong>. Argumentos podem remover obstáculos, mas <strong>só a Palavra gera fé</strong> (Rm 10.17; 1Pe 1.23).</Destaque>
      <Destaque tipo="lembre">A pessoa à sua frente <strong>não é um argumento a vencer, mas uma alma a amar</strong>.</Destaque>
      <NotasRodape lista={lista} />
    </section>
  );
}

// ─── 6. Pregando o NT — perícope por perícope ───────────────────
function CampoPericope({ rotulo, cor, children }: { rotulo: string; cor: string; children: ReactNode }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: cor, marginBottom: 6 }}>{rotulo}</div>
      <div style={{ fontSize: T.body, lineHeight: 1.75, color: C.text }}>{children}</div>
    </div>
  );
}

// Introdução: cena + diálogo (gancho) + transição
const CORES_FALA = [C.blue, C.green, C.orange, C.purple];
function DialogoIntro({ intro }: { intro: Introducao }) {
  const pessoas = [...new Set(intro.dialogo.map(f => f.quem))];
  return (
    <>
      <p style={{ margin: '0 0 14px', fontSize: T.small, color: C.muted, fontStyle: 'italic' }}>Cena: {intro.cena}</p>
      <div style={{ display: 'grid', gap: 10 }}>
        {intro.dialogo.map((f, i) => {
          const cor = CORES_FALA[pessoas.indexOf(f.quem) % CORES_FALA.length];
          const direita = pessoas.indexOf(f.quem) % 2 === 1;
          return (
            <div key={i} style={{ display: 'flex', justifyContent: direita ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '88%', background: alpha(cor, 0.08), border: `1px solid ${alpha(cor, 0.3)}`,
                borderRadius: direita ? '14px 14px 4px 14px' : '14px 14px 14px 4px', padding: '10px 14px',
              }}>
                <div style={{ fontFamily: SANS, fontSize: 15, fontWeight: 700, color: cor, marginBottom: 4 }}>{f.quem}</div>
                <div style={{ fontSize: T.body, lineHeight: 1.55, color: C.text }}>{f.fala}</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Ponte({ texto, rotulo }: { texto: string; rotulo: string }) {
  return (
    <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px dashed ${C.border}` }}>
      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.gold, marginBottom: 6 }}>{rotulo}</div>
      <div style={{ fontFamily: SERIF, fontSize: 'clamp(19px,2.3vw,22px)', lineHeight: 1.55, color: C.text }}>{texto}</div>
    </div>
  );
}

function PerguntaImpacto({ g }: { g: PerguntaGancho }) {
  return (
    <div>
      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.purple }}>❓ PERGUNTE, OLHANDO NOS OLHOS</div>
      <div style={{
        marginTop: 10, padding: 'clamp(18px,3.5vw,28px)', borderRadius: 16,
        background: `linear-gradient(135deg, ${alpha(C.purple, 0.18)}, ${alpha(C.blue, 0.1)})`,
        border: `1px solid ${alpha(C.purple, 0.5)}`,
      }}>
        <div style={{ fontSize: 'clamp(23px,3.2vw,32px)', fontWeight: 800, lineHeight: 1.35, color: '#fff', letterSpacing: '-0.01em' }}>
          “{g.pergunta}”
        </div>
      </div>
      <div style={{ marginTop: 10, fontSize: T.small, color: C.soft, lineHeight: 1.55 }}>
        ⏸️ Faça uma pausa. Deixe a pergunta tocar o coração e ouça a resposta antes de abrir o texto.
      </div>
      <Ponte texto={g.ponte} rotulo="📖 A PONTE PARA O TEXTO" />
    </div>
  );
}

function BlocoIntroducao({ intro }: { intro: Introducao }) {
  return (
    <div style={{ marginTop: 20, border: `1px solid ${alpha(C.blue, 0.3)}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ background: alpha(C.blue, 0.1), padding: '10px 16px', fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.blue }}>
        INTRODUÇÃO · GANCHO EVANGELÍSTICO
      </div>
      <div style={{ padding: 'clamp(14px,3vw,20px)' }}>
        {intro.gancho ? <PerguntaImpacto g={intro.gancho} /> : (
          <>
            <DialogoIntro intro={intro} />
            <Ponte texto={intro.transicao} rotulo="TRANSIÇÃO PARA O TEMA" />
          </>
        )}
      </div>
    </div>
  );
}

// Perícopes de João que já têm e-book (número → trecho usado no nome do arquivo e na rota)
const EBOOKS_JOAO: Record<number, string> = { 1: '1-1-18', 2: '1-19-34' };

function BotoesMateriais({ p, livroNome, livroSlug }: { p: Pericope; livroNome: string; livroSlug: string }) {
  const ebook = livroSlug === 'joao' ? EBOOKS_JOAO[p.n] : undefined;
  const [gerando, setGerando] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const base: CSSProperties = {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 54, padding: '12px 18px',
    borderRadius: 14, cursor: 'pointer', fontFamily: SANS, fontSize: 16, fontWeight: 800, flex: '1 1 240px',
  };
  const folheto = async () => {
    setGerando(true);
    try { await baixarFolheto(p, livroNome, livroSlug); } finally { setGerando(false); }
  };
  const copiarLink = async () => {
    try { await navigator.clipboard.writeText(urlPericope(livroSlug, p.ref)); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* ignore */ }
  };
  return (
    <div style={{ marginTop: 22, paddingTop: 20, borderTop: `1px dashed ${C.border}` }}>
      <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.16em', color: C.muted, marginBottom: 12 }}>📥 MATERIAIS PARA EVANGELIZAR</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <button onClick={() => baixarLegenda(p, livroNome, livroSlug)} style={{ ...base, background: C.cyan, color: '#0A1628', border: 'none' }}>
          <FileText size={20} /> Baixar legenda + esboço
        </button>
        <button onClick={folheto} disabled={gerando} style={{ ...base, background: C.gold, color: '#0A1628', border: 'none', opacity: gerando ? 0.7 : 1 }}>
          <ImageDown size={20} /> {gerando ? 'Gerando folheto…' : 'Baixar folheto evangelístico'}
        </button>
        {ebook && (
          <a href={`/ebooks/ebook-evangelismo-joao-${ebook}.pdf`} download={`ebook-evangelismo-joao-${ebook}.pdf`} style={{
            ...base, textDecoration: 'none', color: '#fff', border: `1px solid ${alpha(C.purple, 0.7)}`,
            background: `linear-gradient(135deg, ${alpha(C.purple, 0.55)}, ${alpha(C.blue, 0.35)})`,
          }}>
            <BookOpen size={20} /> Baixar e-book da perícope
          </a>
        )}
      </div>
      {ebook && (
        <a href={`/evangelismo/joao/${ebook}/ebook`} target="_blank" rel="noopener" style={{ display: 'inline-block', marginTop: 8, marginRight: 14, color: C.purple, fontSize: 15, fontWeight: 700 }}>
          📘 Ler o e-book online
        </a>
      )}
      <button onClick={copiarLink} style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: copiado ? C.green : C.muted, fontSize: 15, cursor: 'pointer', padding: 4 }}>
        <Link2 size={16} /> {copiado ? 'Link copiado!' : 'Copiar link direto desta perícope'}
      </button>
    </div>
  );
}

// Estrutura literária: quiasmas (em espelho) e paralelos, conforme o site Literary Structure
const CORES_PAR = [C.gold, C.cyan, C.green, C.purple, C.orange, C.rose, C.blue, C.gold];
function EstruturaUnica({ q }: { q: Quiasma }) {
  const prof = (r: string) => r === 'P' ? -1 : Math.max(0, r.charCodeAt(0) - 65);
  const fundo = Math.max(...q.elementos.map(e => prof(e.rotulo)));
  const ehCentro = (r: string) => q.tipo === 'quiasma' && prof(r) === fundo;
  const recuo = (r: string) => q.tipo === 'quiasma' ? Math.max(0, prof(r)) : Math.max(0, prof(r)) * 0.6;
  const rot = (r: string) => r.replace("'", '′');
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontWeight: 900, color: '#fff', fontSize: 'clamp(18px,2.2vw,21px)' }}>{q.titulo}</span>
        <span style={{ fontWeight: 800, color: C.gold }}>{q.ref}</span>
        <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', padding: '2px 9px', borderRadius: 99, color: q.tipo === 'quiasma' ? C.gold : C.cyan, border: `1px solid ${alpha(q.tipo === 'quiasma' ? C.gold : C.cyan, 0.5)}` }}>
          {q.tipo === 'quiasma' ? 'QUIASMA · ESPELHO' : 'PARALELO'}
        </span>
      </div>
      <div style={{ marginTop: 12, display: 'grid', gap: 6 }}>
        {q.elementos.map(el => {
          const d = prof(el.rotulo);
          const cor = d < 0 ? C.muted : CORES_PAR[d % CORES_PAR.length];
          const centro = ehCentro(el.rotulo);
          const r = recuo(el.rotulo);
          return (
            <div key={el.rotulo + el.ref} style={{
              marginLeft: `min(${r * 4}vw, ${r * 26}px)`, display: 'flex', gap: 10, alignItems: 'baseline',
              padding: '7px 12px', borderRadius: 10, borderLeft: `4px solid ${cor}`,
              background: centro ? alpha(C.gold, 0.16) : alpha(cor, 0.06),
              boxShadow: centro ? `0 0 0 1px ${alpha(C.gold, 0.55)}` : undefined,
            }}>
              <span style={{ fontWeight: 900, color: cor, minWidth: 30, fontSize: 18 }}>{rot(el.rotulo)}</span>
              <span style={{ fontSize: T.small, lineHeight: 1.5, color: C.text }}>
                <strong style={{ color: cor, whiteSpace: 'nowrap' }}>{el.ref}</strong> · {el.texto}
                {el.grego && <span style={{ color: C.muted, marginLeft: 6, fontStyle: 'italic' }}>({el.grego})</span>}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {q.pares.map((tema, i) => {
          const L = String.fromCharCode(65 + i);
          const cor = CORES_PAR[i % CORES_PAR.length];
          return (
            <span key={L} style={{ fontSize: 14, padding: '4px 10px', borderRadius: 99, border: `1px solid ${alpha(cor, 0.5)}`, color: C.soft }}>
              <strong style={{ color: cor }}>{L}</strong> {tema}
            </span>
          );
        })}
      </div>
      <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 10, background: alpha(C.gold, 0.1), fontSize: T.small, lineHeight: 1.6, color: C.text }}>
        <strong style={{ color: C.gold }}>🎯 {q.tipo === 'quiasma' ? 'Centro do quiasma' : 'Ênfase'}: </strong>{q.centro}
      </div>
    </div>
  );
}

function BlocoQuiasma({ lista }: { lista: Quiasma[] }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div style={{ marginTop: 20, borderRadius: 14, padding: '16px clamp(12px,2.5vw,20px)', background: 'rgba(255,255,255,0.03)', border: `1px solid ${alpha(C.gold, 0.3)}` }}>
      <button
        type="button" onClick={() => setAberto(a => !a)} aria-expanded={aberto}
        style={{ all: 'unset', cursor: 'pointer', display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between', gap: 12, boxSizing: 'border-box' }}
      >
        <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.gold }}>
          🪞 ESTRUTURA QUIÁSTICA · O TEXTO EM ESPELHO{lista.length > 1 ? ` · ${lista.length} PARTES` : ''}
        </span>
        <span style={{ flexShrink: 0, fontSize: 14, fontWeight: 800, letterSpacing: '0.08em', color: '#0A1628', background: C.gold, padding: '5px 12px', borderRadius: 99, whiteSpace: 'nowrap' }}>
          {aberto ? 'FECHAR ▲' : 'VER ▼'}
        </span>
      </button>
      {aberto && (
        <>
          <div style={{ marginTop: 10, fontSize: T.small, color: C.soft, lineHeight: 1.55 }}>
            Os elementos com a mesma letra se correspondem. No <strong style={{ color: C.gold }}>quiasma</strong> o texto se espelha (A B C B′ A′) e o <strong style={{ color: C.gold }}>centro</strong> revela a ênfase; no <strong style={{ color: C.cyan }}>paralelo</strong> ele se repete (A B A′ B′). <strong>P</strong> marca uma abertura ou conclusão.
          </div>
          <div style={{ marginTop: 16, display: 'grid', gap: 26 }}>
            {lista.map(q => <EstruturaUnica key={q.ref} q={q} />)}
          </div>
        </>
      )}
    </div>
  );
}

// História da redenção: as quatro fases da grande história de Deus, vistas no texto
const FASES = [
  { emoji: '🌱', nome: 'Criação', cor: C.green, pergunta: 'Como Deus fez?' },
  { emoji: '💔', nome: 'Queda', cor: C.rose, pergunta: 'O que deu errado?' },
  { emoji: '✝️', nome: 'Redenção', cor: C.gold, pergunta: 'O que Cristo fez?' },
  { emoji: '👑', nome: 'Glorificação', cor: C.cyan, pergunta: 'Como tudo termina?' },
];
function BlocoRedencao({ h }: { h: HistoriaRedencao }) {
  return (
    <div style={{ marginTop: 20, borderRadius: 14, padding: '16px clamp(12px,2.5vw,20px)', background: 'rgba(255,255,255,0.03)', border: `1px solid ${alpha(C.cyan, 0.3)}` }}>
      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.cyan }}>🧭 A HISTÓRIA DA REDENÇÃO NESTE TEXTO</div>
      <div style={{ marginTop: 6, fontSize: T.small, color: C.soft, lineHeight: 1.55 }}>
        Toda a Bíblia conta uma só história. Veja onde esta perícope se encaixa nela:
      </div>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,210px),1fr))', gap: 10 }}>
        {FASES.map((f, i) => (
          <div key={f.nome} style={{ position: 'relative', borderRadius: 12, padding: '12px 14px', background: alpha(f.cor, 0.08), border: `1px solid ${alpha(f.cor, 0.35)}`, borderTop: `4px solid ${f.cor}` }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#0A1628', background: f.cor, borderRadius: 99, padding: '1px 8px' }}>{i + 1}</span>
              <span style={{ fontWeight: 900, color: f.cor, fontSize: 18 }}>{f.emoji} {f.nome}</span>
            </div>
            <div style={{ marginTop: 2, fontSize: 13, color: C.muted, fontWeight: 700 }}>{f.pergunta}</div>
            <div style={{ marginTop: 8, fontSize: T.small, lineHeight: 1.55, color: C.text }}>{h[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Palavra-chave: número + substantivo que define a lógica dos pontos
function BlocoPalavraChave({ k }: { k: PalavraChave }) {
  return (
    <div style={{ marginTop: 20, borderRadius: 14, padding: '16px 18px', background: alpha(C.blue, 0.09), border: `1px solid ${alpha(C.blue, 0.4)}`, borderLeft: `5px solid ${C.blue}` }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 12 }}>
        <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.blue }}>🔑 PALAVRA-CHAVE</span>
        <span style={{ fontSize: 'clamp(22px,2.6vw,26px)', fontWeight: 900, color: '#fff', letterSpacing: '-0.01em' }}>3 {k.plural}</span>
      </div>
      <div style={{ marginTop: 8, fontSize: T.body, lineHeight: 1.6, color: C.text }}>
        <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.12em', color: C.muted, marginRight: 8 }}>TRANSIÇÃO:</span>
        <span style={{ fontStyle: 'italic' }}>“{k.transicao}”</span>
      </div>
    </div>
  );
}

function CartaoPericope({ p, aberto = false, livroNome = 'João', livroSlug = 'joao' }: { p: Pericope; aberto?: boolean; livroNome?: string; livroSlug?: string }) {
  return (
    <Acordeao
      id={slugPericope(livroSlug, p.ref)}
      abertoInicial={aberto}
      cor={C.gold}
      titulo={
        <span style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: TITLE, color: C.gold, fontSize: 17, minWidth: 30 }}>{String(p.n).padStart(2, '0')}</span>
          <span style={{ fontFamily: TITLE, fontSize: 'clamp(17px,2vw,20px)' }}>{p.titulo}</span>
          <span style={{ color: C.muted, fontSize: T.small, fontWeight: 600 }}>João {p.ref}</span>
        </span>
      }
    >
      {JOAO_INTRO_PERICOPES[p.n] && <BlocoIntroducao intro={JOAO_INTRO_PERICOPES[p.n]} />}
      {/* Tema e condição decaída, conectados: a boa notícia responde ao problema */}
      <div style={{ marginTop: 20, background: alpha(C.gold, 0.08), border: `1px solid ${alpha(C.gold, 0.3)}`, borderRadius: 12, padding: '14px 18px' }}>
        <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.gold, marginBottom: 6 }}>✝️ TEMA DA MENSAGEM</div>
        <div style={{ fontFamily: SERIF, fontSize: 'clamp(19px,2.3vw,22px)', lineHeight: 1.5, fontStyle: 'italic', color: C.text }}>{p.ideia}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '10px 0 0 18px', color: C.muted, fontSize: T.small, fontWeight: 700 }}>
        <span style={{ fontSize: 20, color: C.rose }}>↓</span> Por que precisamos disso?
      </div>
      <div style={{ marginTop: 8, background: alpha(C.rose, 0.07), border: `1px solid ${alpha(C.rose, 0.3)}`, borderRadius: 12, padding: '14px 18px' }}>
        <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.rose, marginBottom: 6 }}>💔 CONDIÇÃO DECAÍDA</div>
        <div style={{ fontSize: T.body, lineHeight: 1.7, color: C.text }}>{p.condicao}</div>
      </div>
      {JOAO_QUIASMAS[p.n] && <BlocoQuiasma lista={JOAO_QUIASMAS[p.n]} />}
      {JOAO_CHAVES[p.n] && <BlocoPalavraChave k={JOAO_CHAVES[p.n]} />}
      <CampoPericope rotulo="Esboço homilético" cor={C.blue}>
        <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
          {p.esboco.map((e, i) => (
            <li key={e} style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
              <span style={{ fontFamily: TITLE, fontWeight: 900, color: C.gold, minWidth: 26 }}>{['I', 'II', 'III'][i]}</span>
              <span>
                {JOAO_CHAVES[p.n] && (
                  <span style={{ display: 'inline-block', marginRight: 8, fontSize: 14, fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0A1628', background: C.blue, padding: '2px 9px', borderRadius: 99, verticalAlign: 'middle' }}>
                    {rotuloPonto(JOAO_CHAVES[p.n], i)}
                  </span>
                )}
                {(() => {
                  const vk = JOAO_CHAVES[p.n]?.versiculos[i];
                  if (!vk) return e;
                  const { texto, faixa } = separarFaixa(e);
                  return (
                    <>
                      {texto}{' '}
                      <span style={{ whiteSpace: 'nowrap' }}>
                        ({faixa && <>{faixa} · </>}
                        <strong style={{ color: C.gold, fontWeight: 900, background: alpha(C.gold, 0.14), padding: '1px 7px', borderRadius: 6 }}>🔑 {vk}</strong>)
                      </span>
                    </>
                  );
                })()}
              </span>
            </li>
          ))}
        </ol>
      </CampoPericope>
      <CampoPericope rotulo="Cristo no texto" cor={C.gold}>{p.cristo}</CampoPericope>
      {JOAO_REDENCAO[p.n] && <BlocoRedencao h={JOAO_REDENCAO[p.n]} />}
      <CampoPericope rotulo="Apelo evangelístico" cor={C.green}>{p.apelo}</CampoPericope>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 14, marginTop: 18 }}>
        <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.purple, marginBottom: 6 }}>PERGUNTA PARA CONVERSA</div>
          <div style={{ fontFamily: SERIF, fontSize: 'clamp(18px,2.1vw,20px)', lineHeight: 1.5 }}>“{p.pergunta}”</div>
        </div>
        <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: C.orange, marginBottom: 6 }}>NA PRÁTICA</div>
          <div style={{ fontSize: T.small, lineHeight: 1.65, color: C.soft }}>{p.pratica}</div>
        </div>
      </div>
      <BotoesMateriais p={p} livroNome={livroNome} livroSlug={livroSlug} />
    </Acordeao>
  );
}

function SecaoPericopes({ alvo }: { alvo?: string | null }) {
  const [livro, setLivro] = useState('joao');
  useEffect(() => {
    if (!alvo) return;
    // Rola até a perícope do link; repete depois que as animações de entrada terminam
    const ir = () => {
      const el = document.getElementById(alvo);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 170, behavior: 'auto' });
    };
    const ts = [300, 900, 1600].map(ms => setTimeout(ir, ms));
    return () => ts.forEach(clearTimeout);
  }, [alvo]);
  const { lista, marcar } = criarNotas();
  const supMetodo = marcar(METODO_NOTAS.filter(n => n.ref === 'chapell' || n.ref === 'lloyd-jones'));
  const supJoao = marcar(METODO_NOTAS.filter(n => n.ref !== 'chapell' && n.ref !== 'lloyd-jones'));
  return (
    <section>
      <Titulo modulo={6} sub="Como apresentar o evangelho perícope por perícope, livro a livro do Novo Testamento, de forma homilética e prática. Começamos pelo Evangelho de João.">
        Pregando o Novo Testamento
      </Titulo>

      {/* Seletor de livros */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 40 }}>
        {LIVROS_NT.map(l => {
          const ativo = l.slug === livro;
          return (
            <button key={l.slug} disabled={!l.pronto} onClick={() => setLivro(l.slug)} title={l.pronto ? '' : 'Em breve'} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 30, fontSize: 16, fontWeight: 700,
              cursor: l.pronto ? 'pointer' : 'not-allowed',
              background: ativo ? C.gold : 'transparent', color: ativo ? '#06081a' : l.pronto ? C.text : 'rgba(255,255,255,0.32)',
              border: `1px solid ${ativo ? C.gold : 'rgba(255,255,255,0.12)'}`,
            }}>
              {!l.pronto && <Lock size={12} />}{l.nome}
            </button>
          );
        })}
      </div>

      {/* Método */}
      <Painel cor={C.blue} style={{ marginBottom: 36 }}>
        <H3 cor={C.blue}>Método: oito passos para cada perícope<Sup nums={supMetodo} /></H3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))', gap: 14, marginTop: 18 }}>
          {METODO_PERICOPE.map((m, i) => (
            <div key={m.passo} style={{ display: 'flex', gap: 12 }}>
              <span style={{ width: 34, height: 34, borderRadius: 40, border: `1.5px solid ${C.blue}`, color: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>{i + 1}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: T.body }}>{m.passo}</div>
                <div style={{ color: C.soft, fontSize: T.small, lineHeight: 1.6 }}>{m.texto}</div>
              </div>
            </div>
          ))}
        </div>
      </Painel>

      {/* Introdução a João */}
      <Citacao autor={JOAO_INTRO.proposito.ref.toUpperCase()}>“{JOAO_INTRO.proposito.texto}”</Citacao>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 18, marginTop: 36 }}>
        <Painel cor={C.gold}>
          <H3>Por que começar por João<Sup nums={supJoao} /></H3>
          <Lista itens={JOAO_INTRO.porque} />
        </Painel>
        <Painel cor={C.green}>
          <H3 cor={C.green}>Os sete sinais</H3>
          <ol style={{ margin: '16px 0 0', paddingLeft: 26, listStyle: 'decimal', display: 'grid', gap: 8, fontSize: T.body }}>
            {JOAO_INTRO.sinais.map(s => <li key={s.ref}>{s.t} <span style={{ color: C.muted, fontSize: T.small }}>({s.ref})</span></li>)}
          </ol>
        </Painel>
        <Painel cor={C.purple}>
          <H3 cor={C.purple}>Os sete “Eu Sou”</H3>
          <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, display: 'grid', gap: 10 }}>
            {JOAO_INTRO.euSou.map(e => (
              <li key={e.ref} style={{ fontSize: T.body, lineHeight: 1.45 }}>
                <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: '1.08em' }}>Eu sou {e.t}</span>{' '}
                <span style={{ color: C.muted, fontSize: T.small }}>({e.ref}) → {e.nec}</span>
              </li>
            ))}
          </ul>
        </Painel>
      </div>

      <Destaque tipo="lembre">Cada perícope é Palavra de Deus: <strong>é o texto que salva, não a ilustração</strong> (Rm 10.17). E todo apelo aponta para a graça: <strong>Cristo fez tudo; recebemos pela fé</strong> (Ef 2.8-9).</Destaque>
      <Destaque tipo="dica">Antes de usar uma perícope, <strong>leia a introdução em voz alta e treine o diálogo com um irmão</strong>. Depois memorize a frase de transição.</Destaque>

      {/* Perícopes */}
      <div style={{ marginTop: 52, display: 'grid', gap: 40 }}>
        {JOAO.map(sec => (
          <div key={sec.titulo}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 16, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: TITLE, fontSize: T.h3, color: C.text }}>{sec.titulo}</span>
              <span style={{ color: C.gold, fontWeight: 700, fontSize: T.small }}>João {sec.ref}</span>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {sec.pericopes.map(p => <CartaoPericope key={p.n} p={p} aberto={slugPericope('joao', p.ref) === alvo} />)}
            </div>
          </div>
        ))}
      </div>
      <NotasRodape lista={lista} />
    </section>
  );
}

// ─── 7. Plano de 30 dias ────────────────────────────────────────
const SEMANAS = [
  { titulo: 'Semana 1 — Coração', cor: C.gold, dias: ['Leia Rm 1.16-17 e escreva o que é o evangelho em 3 frases.', 'Monte sua lista dos 3 (pessoas não crentes próximas).', 'Leia Lc 15 e peça compaixão pelos perdidos.', 'Confesse medos e desculpas que o impedem de falar.', 'Memorize 1Co 15.3-4.', 'Leia At 4.23-31 e ore pedindo ousadia.', 'Leia Ef 2.1-10 e agradeça: a salvação é pela graça, não por obras.'] },
  { titulo: 'Semana 2 — Mensagem', cor: C.blue, dias: ['Estude o ponto “Deus” (Gn 1; Is 6).', 'Estude o ponto “Homem” (Rm 3.10-23).', 'Estude o ponto “Cristo” (Is 53; 2Co 5.21).', 'Estude o ponto “Resposta” (Mc 1.15; At 20.21).', 'Explique o evangelho em voz alta em 3 minutos.', 'Escreva seu testemunho em até 200 palavras.', 'Apresente o evangelho a um irmão para treinar.'] },
  { titulo: 'Semana 3 — Relacionamentos', cor: C.green, dias: ['Convide alguém da lista para um café ou refeição.', 'Faça uma pergunta espiritual numa conversa.', 'Ofereça-se para orar por alguém.', 'Receba alguém em casa.', 'Compartilhe seu testemunho com alguém.', 'Envie uma mensagem com um versículo de João.', 'Leve alguém à igreja ou a um estudo bíblico.'] },
  { titulo: 'Semana 4 — Proclamação', cor: C.rose, dias: ['Apresente o evangelho completo a uma pessoa.', 'Responda a uma objeção que ouviu (estude e volte).', 'Convide alguém para ler João com você.', 'Saia com um irmão para evangelizar na cidade.', 'Publique um conteúdo bíblico nas redes com um convite.', 'Ore pelas nações e por um missionário.', 'Avalie os dias e trace o próximo passo com cada pessoa.'] },
];

function SecaoPlano() {
  const [feitos, toggle, limpar] = useStoredList('bve-evangelismo-plano-v1');
  const total = SEMANAS.reduce((n, s) => n + s.dias.length, 0);
  const pct = Math.round((feitos.length / total) * 100);
  let n = 0;
  return (
    <section>
      <Titulo modulo={7} sub="Do coração à proclamação: um passo por dia durante quatro semanas. Seu progresso fica salvo neste aparelho.">
        Plano de 30 dias
      </Titulo>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.small, color: C.soft, marginBottom: 8 }}>
          <span>{feitos.length} de {total} passos</span><span>{pct}%</span>
        </div>
        <div style={{ height: 10, background: 'rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: `linear-gradient(90deg,${C.gold},${C.rose})`, transition: 'width .3s' }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,290px),1fr))', gap: 18 }}>
        {SEMANAS.map(s => (
          <Painel key={s.titulo} cor={s.cor}>
            <H3 cor={s.cor}>{s.titulo}</H3>
            <div style={{ display: 'grid', gap: 8, marginTop: 14 }}>
              {s.dias.map(d => {
                n += 1;
                const id = `d${n}`;
                return <CheckItem key={id} feito={feitos.includes(id)} onClick={() => toggle(id)} cor={s.cor}><strong style={{ color: s.cor }}>Dia {n}.</strong> {d}</CheckItem>;
              })}
            </div>
          </Painel>
        ))}
      </div>
      <Painel cor={C.green} style={{ marginTop: 18 }}>
        <p style={{ margin: 0, fontSize: T.body }}><strong style={{ color: C.green }}>Dias 29 e 30:</strong> repita a semana que foi mais difícil e celebre com sua igreja o que Deus fez.</p>
      </Painel>
      <Destaque tipo="lembre">Este plano não é para você merecer algo de Deus: <strong>você já foi aceito pela graça</strong> (Ef 2.8-9). Cada passo começa e termina <strong>com a Palavra aberta</strong>.</Destaque>
      <Destaque tipo="lembre">Perdeu um dia? <strong>Não desista: retome no dia seguinte.</strong> Constância vale mais que perfeição.</Destaque>
      {feitos.length > 0 && <button onClick={limpar} style={{ marginTop: 14, background: 'none', border: `1px solid ${C.border}`, borderRadius: 8, padding: '8px 14px', color: C.muted, fontSize: 16, cursor: 'pointer' }}>Recomeçar o plano</button>}
    </section>
  );
}

// ─── Referências (ABNT) ─────────────────────────────────────────
function Referencias() {
  return (
    <section id="referencias" style={{ marginTop: 90 }}>
      <Titulo kicker="PARA CONSULTA" sub="Obras que alicerçam esta área, em ordem alfabética, conforme a ABNT NBR 6023.">
        Referências
      </Titulo>
      <Painel cor={C.gold}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 16 }}>
          {[...REFERENCIAS].sort((a, b) => a.abnt.localeCompare(b.abnt, 'pt')).map(r => (
            <li key={r.id} style={{ fontSize: T.small, lineHeight: 1.7, color: C.soft, display: 'flex', gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: r.origem === 'brasil' ? C.green : C.blue, minWidth: 64, marginTop: 4 }}>
                {r.origem === 'brasil' ? 'BRASIL' : 'MUNDO'}
              </span>
              <span><RefABNT id={r.id} /></span>
            </li>
          ))}
        </ul>
      </Painel>
    </section>
  );
}

// ─── Os dois pilares: graça e Palavra ───────────────────────────
function Pilares() {
  const itens = [
    { emoji: '✨', titulo: 'Salvos somente pela graça', texto: '“Pela graça sois salvos, mediante a fé; e isto não vem de vós; é dom de Deus; não de obras.”', ref: 'Efésios 2.8-9 · Tito 3.5 · Romanos 3.24', cor: C.gold },
    { emoji: '📖', titulo: 'Somente pela Palavra', texto: 'Sem a Palavra de Deus é impossível conhecer a Deus: “a fé vem pela pregação, e a pregação, pela palavra de Cristo.”', ref: 'Romanos 10.17 · 2 Timóteo 3.15 · 1 Coríntios 1.21', cor: C.cyan },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 16, marginTop: 40, textAlign: 'left' }}>
      {itens.map(i => (
        <div key={i.titulo} style={{ borderRadius: 20, padding: 'clamp(20px,3.4vw,28px)', background: alpha(i.cor, 0.09), border: `1px solid ${alpha(i.cor, 0.45)}`, borderTop: `5px solid ${i.cor}` }}>
          <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', color: i.cor, marginBottom: 8 }}>{i.emoji} PILAR DESTA FORMAÇÃO</div>
          <div style={{ fontSize: 'clamp(22px,2.6vw,26px)', fontWeight: 900, letterSpacing: '-0.01em', color: '#fff', lineHeight: 1.2 }}>{i.titulo}</div>
          <p style={{ fontSize: T.body, lineHeight: 1.55, color: C.text, margin: '10px 0 8px' }}>{i.texto}</p>
          <div style={{ fontSize: 15, fontWeight: 800, color: i.cor }}>{i.ref}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Página ─────────────────────────────────────────────────────
type TabId = 'teoria' | 'mensagem' | 'pratica' | 'cidade' | 'conversas' | 'pericopes' | 'plano';

const MODULOS: { id: TabId; label: string; icon: typeof Flame; emoji: string; cor: string; desc: string; objetivos: string[]; fixar: string[] }[] = [
  {
    id: 'teoria', emoji: '📖', cor: 'rgba(212,175,55,1)', label: 'Teologia da Evangelização', icon: BookOpen,
    desc: 'O que é evangelizar, por que fazemos e quem age.',
    objetivos: ['Definir biblicamente o que é evangelizar.', 'Firmar que somos salvos pela graça e que só pela Palavra conhecemos a Deus.', 'Entender os motivos da missão, a soberania de Deus e o papel da igreja.'],
    fixar: ['Somos salvos somente pela graça, mediante a fé (Ef 2.8-9).', 'Sem a Palavra é impossível conhecer a Deus (Rm 10.17).', 'Evangelizar é anunciar; converter é obra de Deus.'],
  },
  {
    id: 'mensagem', emoji: '✝️', cor: 'rgba(0,229,255,1)', label: 'A Mensagem', icon: Cross,
    desc: 'O evangelho em quatro verdades: Deus, Homem, Cristo, Resposta.',
    objetivos: ['Apresentar o evangelho em quatro verdades.', 'Memorizar textos-chave para cada verdade.', 'Reconhecer e evitar distorções do evangelho.'],
    fixar: ['Deus — Homem — Cristo — Resposta.', 'Sem a má notícia do pecado não há boa notícia.', 'A resposta é fé e arrependimento, pela graça (Ef 2.8-9).'],
  },
  {
    id: 'pratica', emoji: '☀️', cor: 'rgba(52,211,153,1)', label: 'Prática Diária', icon: Sun,
    desc: 'Um ritmo simples para evangelizar todos os dias.',
    objetivos: ['Criar um ritmo diário de oração e testemunho.', 'Montar sua lista dos 3.', 'Iniciar conversas espirituais com naturalidade.'],
    fixar: ['Evangelismo é estilo de vida, não evento.', 'Ore pelo nome antes de falar com a pessoa.', 'Uma boa pergunta abre portas.'],
  },
  {
    id: 'cidade', emoji: '🏙️', cor: 'rgba(251,146,60,1)', label: 'Cidade & Redes', icon: Building2,
    desc: 'Evangelismo presencial na cidade e online nas redes sociais.',
    objetivos: ['Conhecer estratégias presenciais para a sua cidade.', 'Usar as redes sociais com propósito e ética.', 'Levar pessoas do online para a igreja local.'],
    fixar: ['O meio muda; a mensagem não.', 'Relacionamentos são pontes, mas o evangelho precisa ser falado.', 'O alvo é discípulo na igreja local, não seguidor.'],
  },
  {
    id: 'conversas', emoji: '💬', cor: 'rgba(167,139,250,1)', label: 'Conversas & Objeções', icon: MessageCircle,
    desc: 'Como dialogar com mansidão e responder às dúvidas.',
    objetivos: ['Conduzir conversas com mansidão e respeito.', 'Responder às objeções mais comuns.', 'Convidar à fé sem pressionar.'],
    fixar: ['Ouça mais do que fala.', 'Abra a Bíblia: é a Palavra que gera fé (Rm 10.17).', 'Sempre volte à pessoa e à obra de Cristo.'],
  },
  {
    id: 'pericopes', emoji: '📜', cor: 'rgba(251,113,133,1)', label: 'Pregando o Novo Testamento', icon: ScrollText,
    desc: 'Perícope por perícope, com introdução, esboço e apelo. Começando por João.',
    objetivos: ['Aplicar um método de oito passos.', 'Preparar introdução, palavra-chave, esboço simétrico e apelo.', 'Pregar o Evangelho de João perícope por perícope.'],
    fixar: ['Cada texto revela uma necessidade e aponta para Cristo.', 'Introdução com gancho, transição clara, três pontos.', 'Termine sempre com um chamado ao arrependimento e à fé.'],
  },
  {
    id: 'plano', emoji: '📅', cor: 'rgba(96,165,250,1)', label: 'Plano de 30 dias', icon: CalendarCheck,
    desc: 'Um passo por dia, do coração à proclamação.',
    objetivos: ['Praticar um passo de evangelismo por dia.', 'Acompanhar seu progresso.', 'Formar um hábito duradouro com a sua igreja.'],
    fixar: ['Pequenos passos diários formam evangelistas.', 'Faça o plano com um irmão.', 'Celebre com a igreja o que Deus fizer.'],
  },
];

function useAlturaNavbar() {
  const [h, setH] = useState(72);
  useEffect(() => {
    const medir = () => { const n = document.querySelector('nav'); if (n) setH(n.getBoundingClientRect().height); };
    medir();
    window.addEventListener('resize', medir);
    // overflow-x: hidden no body/html impede position: sticky; 'clip' corta igual sem criar contêiner de rolagem
    const alvos = [document.documentElement, document.body];
    const antes = alvos.map(e => e.style.overflowX);
    alvos.forEach(e => { e.style.overflowX = 'clip'; });
    return () => {
      window.removeEventListener('resize', medir);
      alvos.forEach((e, i) => { e.style.overflowX = antes[i]; });
    };
  }, []);
  return h;
}

export default function EvangelizacaoPage() {
  const [lang, setLang] = useLanguage();
  const [params] = useSearchParams();
  const alvo = params.get('pericope');
  const [idx, setIdx] = useState(() => (alvo ? MODULOS.findIndex(m => m.id === 'pericopes') : 0));
  const navH = useAlturaNavbar();
  const W = { maxWidth: 980, margin: '0 auto', width: '100%' } as const;
  const atual = MODULOS[idx];

  const abrir = (i: number) => {
    setIdx(i);
    requestAnimationFrame(() => document.getElementById('evangelismo-conteudo')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const BotaoNav = ({ alvo, lado }: { alvo: number; lado: 'ant' | 'prox' }) => {
    const m = MODULOS[alvo];
    if (!m) return <span />;
    return (
      <button onClick={() => abrir(alvo)} style={{
        flex: '1 1 260px', textAlign: lado === 'ant' ? 'left' : 'right', cursor: 'pointer',
        background: alpha(m.cor, 0.07), border: `1px solid ${alpha(m.cor, 0.35)}`, borderRadius: 18, padding: '18px 22px', color: C.text,
      }}>
        <div style={{ fontFamily: SANS, fontSize: 14, fontWeight: 900, letterSpacing: '0.16em', color: m.cor }}>
          {lado === 'ant' ? '← ETAPA ANTERIOR' : 'PRÓXIMA ETAPA →'}
        </div>
        <div style={{ fontFamily: TITLE, fontSize: 'clamp(18px,2.2vw,22px)', fontWeight: 800, marginTop: 6 }}>{m.emoji} {alvo + 1}. {m.label}</div>
      </button>
    );
  };

  return (
    <div className="sem-justificar" style={{
      minHeight: '100vh', color: C.text, overflowX: 'clip',
      background: `radial-gradient(ellipse at 0% 0%, rgba(0,229,255,0.10), transparent 50%), radial-gradient(ellipse at 100% 0%, rgba(212,175,55,0.10), transparent 50%), ${C.bg}`,
    }}>
      <style>{`.sem-justificar p, .sem-justificar li { text-align: left; hyphens: manual; -webkit-hyphens: manual; }
        .evg-mod:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.35); }
        .evg-dots::-webkit-scrollbar { display: none; }
        @media (max-width: 640px) { .evg-dots { display: none !important; } }`}</style>
      <Navbar lang={lang} onToggleLang={() => setLang(l => l === 'pt' ? 'en' : 'pt')} />

      <div style={{ width: '100%', padding: 'clamp(100px,12vw,136px) clamp(16px,5vw,40px) 80px', boxSizing: 'border-box', fontFamily: SERIF }}>
        {/* Abertura */}
        <motion.header initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ ...W, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#0A1628', background: C.cyan, padding: '7px 14px', borderRadius: 99 }}>Formação em Evangelismo</span>
            <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.gold, border: `1px solid ${alpha(C.gold, 0.5)}`, padding: '6px 14px', borderRadius: 99 }}>7 etapas · teoria à prática</span>
          </div>
          <h1 style={{ fontFamily: TITLE, fontSize: 'clamp(38px,6.4vw,68px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.05, margin: '22px 0 22px', color: '#fff' }}>
            Da teoria à <span style={{ color: C.gold }}>prática diária</span>
          </h1>
          <p style={{ color: C.soft, fontSize: 'clamp(19px,2.3vw,22px)', lineHeight: 1.65, maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
            Uma formação completa, da teoria à prática: sete etapas para anunciar o evangelho com fidelidade — na conversa, na cidade, nas redes e no púlpito.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 22 }}>
            {MODULOS.map(m => (
              <span key={m.id} style={{ fontSize: 15, color: C.text, background: alpha(m.cor, 0.1), border: `1px solid ${alpha(m.cor, 0.4)}`, padding: '6px 12px', borderRadius: 99 }}>{m.emoji} {m.label}</span>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <Citacao autor="ROMANOS 10.14">
              “Como crerão naquele de quem nada ouviram? E como ouvirão, se não há quem pregue?”
            </Citacao>
          </div>
          <Pilares />
        </motion.header>

        {/* Etapas da formação */}
        <section style={{ ...W, marginTop: 64 }}>
          <div style={{ fontFamily: SANS, textAlign: 'center', color: C.muted, fontSize: 14, fontWeight: 700, letterSpacing: '0.24em', marginBottom: 20 }}>
            AS SETE ETAPAS DA FORMAÇÃO
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,290px),1fr))', gap: 14 }}>
            {MODULOS.map((m, i) => {
              const ativo = i === idx;
              return (
                <button key={m.id} className="evg-mod" onClick={() => abrir(i)} style={{
                  display: 'flex', gap: 16, alignItems: 'flex-start', textAlign: 'left', cursor: 'pointer',
                  padding: '20px 22px', borderRadius: 18, color: C.text, transition: 'all .2s',
                  background: ativo ? alpha(m.cor, 0.12) : C.panel, border: `1px solid ${ativo ? m.cor : alpha(m.cor, 0.28)}`, borderTop: `4px solid ${m.cor}`,
                }}>
                  <span style={{
                    width: 46, height: 46, borderRadius: 46, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: m.cor, color: '#0A1628', fontFamily: TITLE, fontSize: 20, fontWeight: 900,
                  }}>{i + 1}</span>
                  <span>
                    <span style={{ display: 'block', fontSize: 13, fontWeight: 900, letterSpacing: '0.16em', color: m.cor, marginBottom: 4 }}>{m.emoji} ETAPA {i + 1}</span>
                    <span style={{ display: 'block', fontFamily: TITLE, fontSize: 'clamp(19px,2vw,21px)', fontWeight: 800, lineHeight: 1.25, color: '#fff' }}>{m.label}</span>
                    <span style={{ display: 'block', color: C.soft, fontSize: 17, lineHeight: 1.5, marginTop: 6 }}>{m.desc}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <p style={{ textAlign: 'center', color: C.muted, fontSize: 18, marginTop: 22 }}>
            Fundamentado em Mark Dever, John Piper, J. I. Packer, C. H. Spurgeon, Martyn Lloyd-Jones, Hernandes Dias Lopes, Augustus Nicodemus e outros ·{' '}
            <a href="#referencias" style={{ color: C.gold }}>ver referências</a>
          </p>
        </section>

        {/* Barra fixa da etapa atual */}
        <div id="evangelismo-conteudo" style={{ ...W, position: 'sticky', top: navH, zIndex: 20, marginTop: 56, marginBottom: 40, scrollMarginTop: navH + 8 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 16,
            background: 'rgba(10,22,40,0.96)', border: `1px solid ${alpha(atual.cor, 0.45)}`, borderLeft: `5px solid ${atual.cor}`, backdropFilter: 'blur(14px)', fontFamily: SANS,
          }}>
            <button onClick={() => idx > 0 && abrir(idx - 1)} disabled={idx === 0} aria-label="Etapa anterior" style={{
              width: 40, height: 40, borderRadius: 40, border: `1px solid ${C.border}`, background: 'transparent',
              color: idx === 0 ? C.muted : atual.cor, cursor: idx === 0 ? 'default' : 'pointer', fontSize: 20, flexShrink: 0,
            }}>‹</button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.16em', color: atual.cor, whiteSpace: 'nowrap' }}>{atual.emoji} ETAPA {idx + 1} DE {MODULOS.length}</div>
              <div style={{ fontFamily: TITLE, fontSize: 'clamp(16px,2vw,19px)', fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{atual.label}</div>
            </div>
            <div className="evg-dots" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
              {MODULOS.map((m, i) => (
                <button key={m.id} onClick={() => abrir(i)} title={m.label} aria-label={m.label} style={{
                  width: 34, height: 34, borderRadius: 34, flexShrink: 0, cursor: 'pointer', fontWeight: 700, fontSize: 15,
                  border: `1.5px solid ${i === idx ? m.cor : alpha(m.cor, 0.45)}`, background: i === idx ? m.cor : 'transparent',
                  color: i === idx ? '#0A1628' : m.cor, fontWeight: 900,
                }}>{i + 1}</button>
              ))}
            </div>
            <button onClick={() => idx < MODULOS.length - 1 && abrir(idx + 1)} disabled={idx === MODULOS.length - 1} aria-label="Próxima etapa" style={{
              width: 40, height: 40, borderRadius: 40, border: `1px solid ${C.border}`, background: 'transparent',
              color: idx === MODULOS.length - 1 ? C.muted : atual.cor, cursor: idx === MODULOS.length - 1 ? 'default' : 'pointer', fontSize: 20, flexShrink: 0,
            }}>›</button>
          </div>
        </div>

        <div style={W}>
          <AnimatePresence mode="wait">
            <motion.div key={atual.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
             <CorEtapa.Provider value={atual.cor}>
              {atual.id === 'teoria' && <SecaoTeoria />}
              {atual.id === 'mensagem' && <SecaoMensagem />}
              {atual.id === 'pratica' && <SecaoPratica />}
              {atual.id === 'cidade' && <SecaoCidadeRedes />}
              {atual.id === 'conversas' && <SecaoConversas />}
              {atual.id === 'pericopes' && <SecaoPericopes alvo={alvo} />}
              {atual.id === 'plano' && <SecaoPlano />}

              {/* Para fixar */}
              <div style={{ marginTop: 48, borderRadius: 20, padding: 'clamp(22px,4vw,32px)', background: alpha(atual.cor, 0.09), border: `1px solid ${alpha(atual.cor, 0.4)}`, borderLeft: `5px solid ${atual.cor}` }}>
                <div style={{ fontFamily: SANS, fontSize: 14, fontWeight: 900, letterSpacing: '0.18em', color: atual.cor, marginBottom: 14 }}>🧠 PARA FIXAR</div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
                  {atual.fixar.map(f => (
                    <li key={f} style={{ display: 'flex', gap: 12, fontSize: T.body, lineHeight: 1.5 }}>
                      <Check size={22} color={atual.cor} style={{ flexShrink: 0, marginTop: 3 }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
             </CorEtapa.Provider>
            </motion.div>
          </AnimatePresence>

          {/* Anterior / próximo */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 28 }}>
            <BotaoNav alvo={idx - 1} lado="ant" />
            <BotaoNav alvo={idx + 1} lado="prox" />
          </div>

          <div style={{ marginTop: 56, display: 'flex', alignItems: 'center', gap: 12, color: C.soft, fontSize: T.small, justifyContent: 'center', textAlign: 'center' }}>
            <Users size={22} color={C.gold} /> Evangelize em comunidade: chame um irmão da sua igreja para percorrer esta formação com você.
          </div>

          <Referencias />
        </div>
      </div>

      <Footer lang={lang} />
    </div>
  );
}
