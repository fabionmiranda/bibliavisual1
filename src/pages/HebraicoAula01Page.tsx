import { createContext, useContext, useState, type CSSProperties, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VideoAula from '../components/VideoAula';
import { HEBRAICO_AULA_01 } from '../data/compartilharAulas';
import { Pal, TextoOriginal, Explica, trHebraico, glosaHebraico, GlosaProvider } from '../components/OriginalKit';
import MotivosEstudo, { NotasRodape, MOTIVOS_HEBRAICO, EQUILIBRIO_HEBRAICO, NOTAS_HEBRAICO } from '../components/MotivosEstudo';

/* Hebraico Bíblico · Nível 1 · Aula 01 — Por que estudar hebraico?
   Cinco textos do Antigo Testamento (BHS, conferidos com o Westminster Leningrad Codex).
   A página mostra só a seção “O que cada um enxerga”: cada caso tem explicação simples,
   fundamento exegético e de 2 a 4 infográficos. Toda palavra hebraica traz a transliteração abaixo.
   Cada parte traz explicação em palavras simples e o fundamento exegético. */

const BG = '#060d1f';
const OURO = '#fbbf24';
const ROXO = '#c084fc';
const VERDE = '#34d399';
const AZUL = '#60a5fa';
const ROSA = '#fb7185';
const CINZA = '#94a3b8';
const VOLTAR = '/teologia/area/exegetica?trilha=hebraico';
/** Link da videoaula no YouTube (watch?v=…, youtu.be/… ou só o ID). Vazio = “Em breve”. */
const VIDEO_AULA = 'https://youtu.be/UKtVBakdw_Y';
/** Uma cor de destaque para cada caso (01 a 05). */
export const CORES = ['#fbbf24', '#fb7185', '#34d399', '#60a5fa', '#c084fc'];

const txt: CSSProperties = { margin: 0, fontSize: 'clamp(17px,1.9vw,19.5px)', lineHeight: 1.75, color: 'rgba(230,238,255,0.9)' };
const mono = (c: string, size = 13.5): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: size, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c });
const T = ({ t }: { t: string }) => <TextoOriginal t={t} trCor="#fcd34d" />;
const He = ({ t, size = 26, cor = '#fff', centro }: { t: string; size?: number | string; cor?: string; centro?: boolean }) => (
  <Pal t={t} lang="he" size={size} cor={cor} trCor={cor === '#fff' ? undefined : cor} centro={centro} />
);
function Sup({ n }: { n: number }) {
  const abrir = () => { const d = document.getElementById(`nota-${n}`)?.closest('details'); if (d) d.open = true; };
  return <sup><a href={`#nota-${n}`} onClick={abrir} style={{ color: OURO, fontWeight: 800, textDecoration: 'none', marginLeft: 2 }}>{n}</a></sup>;
}

/* ─── Camadas do texto (BHS) ─────────────────────────────────────────────── */
const BHS_GN_2_18 = 'וַיֹּ֨אמֶר֙ יְהוָ֣ה אֱלֹהִ֔ים לֹא־ט֛וֹב הֱי֥וֹת הָֽאָדָ֖ם לְבַדּ֑וֹ אֶֽעֱשֶׂהּ־לּ֥וֹ עֵ֖זֶר כְּנֶגְדּֽוֹ׃';
const semAcentos = (s: string) => s.replace(/[֑-ֽ֯]/g, '');
const soConsoantes = (s: string) => semAcentos(s).replace(/[ְ-ׇּׁׂ]/g, '');

type Camada = 'cons' | 'vog' | 'bhs';
const CAMADAS: { id: Camada; rot: string; desc: string; f: (s: string) => string }[] = [
  { id: 'cons', rot: 'Consoantes', desc: 'O texto como foi escrito e copiado por séculos: só as 22 consoantes, sem vogais.', f: soConsoantes },
  { id: 'vog', rot: '+ Vogais', desc: 'Os massoretas (c. 600–1000 d.C.) acrescentaram pontos e traços que marcam as vogais, sem mudar uma letra.', f: semAcentos },
  { id: 'bhs', rot: '+ Acentos (BHS)', desc: 'Os acentos massoréticos marcam a cantilação, a sílaba tônica e a pontuação do versículo. É o texto impresso na BHS.', f: s => s },
];
const GN_1_1 = 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃';

/** Versículo da BHS com botões de camada (consoantes / vogais / acentos) e transliteração sob cada palavra. */
/** true dentro do e-book (impressão): componentes interativos mostram tudo aberto, sem botões. */
export const EbookCtx = createContext(false);

function CamadasImpressas({ texto, destaques }: { texto: string; destaques: Record<string, string> }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {CAMADAS.map((cam, k) => (
        <div key={cam.id} style={{ padding: '10px 14px', borderRadius: 14, background: 'rgba(0,0,0,0.35)', border: `1px solid ${OURO}${['30', '50', '80'][k]}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
            <span style={mono(OURO, 11.5)}>{k + 1} · {cam.rot}</span>
            <span style={{ ...mono(CINZA, 10.5) }}>leia nesta direção ←</span>
          </div>
          <div lang="he" dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px 12px' }}>
            {texto.split(' ').map((w, i) => {
              const c = destaques[semAcentos(w).replace('׃', '')];
              return <span key={i} style={{ fontFamily: 'var(--font-hebrew)', fontSize: 29, lineHeight: 1.5, color: c ?? '#fff' }}>{cam.f(w)}</span>;
            })}
          </div>
          <p style={{ margin: '4px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'rgba(230,238,255,0.85)' }}>{cam.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Camadas({ texto, destaques }: { texto: string; destaques: Record<string, string> }) {
  const [camada, setCamada] = useState<Camada>('vog');
  const ebook = useContext(EbookCtx);
  const cam = CAMADAS.find(c => c.id === camada)!;
  if (ebook) return <CamadasImpressas texto={texto} destaques={destaques} />;
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
        <div role="tablist" aria-label="Camadas do texto" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CAMADAS.map(c => {
            const on = c.id === camada;
            return <button key={c.id} role="tab" aria-selected={on} className="ha-btn" onClick={() => setCamada(c.id)}
              style={{ padding: '7px 13px', fontSize: 14.5, color: on ? '#0a0f1e' : '#fff', background: on ? OURO : 'rgba(255,255,255,0.05)', border: `1px solid ${on ? OURO : 'rgba(255,255,255,0.15)'}` }}>{c.rot}</button>;
          })}
        </div>
        <span style={{ ...mono(OURO, 12.5), display: 'inline-flex', alignItems: 'center', gap: 8 }}>leia nesta direção <span style={{ fontSize: 20 }}>←</span></span>
      </div>
      <div lang="he" dir="rtl" translate="no" className="notranslate" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 16px', padding: 'clamp(12px,2.6vw,22px) clamp(6px,2vw,16px)', borderRadius: 16, background: 'rgba(0,0,0,0.35)' }}>
        {texto.split(' ').map((w, i) => {
          const c = destaques[semAcentos(w).replace('׃', '')];
          return (
            <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '0 6px', borderRadius: 10, background: c ? `${c}1f` : undefined, boxShadow: c ? `inset 0 -3px 0 ${c}` : undefined }}>
              <span style={{ fontFamily: 'var(--font-hebrew)', fontSize: 'clamp(34px,5vw,54px)', lineHeight: 1.5, color: c ?? '#fff' }}>{cam.f(w)}</span>
              <span dir="ltr" style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(14px,1.7vw,18px)', fontWeight: 600, color: c ?? 'rgba(186,206,240,0.9)' }}>{trHebraico(w)}</span>
              {glosaHebraico(w) && <span dir="ltr" lang="pt-BR" style={{ fontStyle: 'italic', fontSize: 'clamp(13px,1.5vw,16px)', fontWeight: 600, color: c ? '#fff' : 'rgba(167,243,208,0.92)', paddingBottom: 4, whiteSpace: 'nowrap' }}>{glosaHebraico(w)}</span>}
            </span>
          );
        })}
      </div>
      <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)', marginTop: 12 }}><b style={{ color: OURO }}>{cam.rot}:</b> {cam.desc}</p>
    </div>
  );
}

/* ─── Interlinear (segmentos: p = prefixo, r = núcleo, s = sufixo) ──── */
type Seg = [string, 'p' | 'r' | 's'];
const PALAVRAS: { segs: Seg[]; gl: string; mo: string; foco?: string }[] = [
  { segs: [['וַ', 'p'], ['יֹּאמֶר', 'r']], gl: 'e disse', mo: 'conj. + verbo' },
  { segs: [['יְהוָה', 'r']], gl: 'o SENHOR', mo: 'nome próprio' },
  { segs: [['אֱלֹהִים', 'r']], gl: 'Deus', mo: 'substantivo' },
  { segs: [['לֹא', 'r']], gl: 'não', mo: 'negação', foco: ROSA },
  { segs: [['טוֹב', 'r']], gl: 'bom', mo: 'adjetivo', foco: ROSA },
  { segs: [['הֱיוֹת', 'r']], gl: 'estar', mo: 'infinitivo' },
  { segs: [['הָ', 'p'], ['אָדָם', 'r']], gl: 'o homem', mo: 'artigo + subst.' },
  { segs: [['לְ', 'p'], ['בַדּ', 'r'], ['וֹ', 's']], gl: 'só (sozinho)', mo: 'prep. + subst. + sufixo' },
  { segs: [['אֶעֱשֶׂהּ', 'r']], gl: 'farei', mo: 'verbo, 1ª pessoa' },
  { segs: [['לּ', 'p'], ['וֹ', 's']], gl: 'para ele', mo: 'prep. + sufixo' },
  { segs: [['עֵזֶר', 'r']], gl: 'socorro', mo: 'substantivo', foco: OURO },
  { segs: [['כְּ', 'p'], ['נֶגְדּ', 'r'], ['וֹ', 's']], gl: 'correspondente a ele', mo: 'prep. + prep. + sufixo', foco: OURO },
];
const COR_SEG = { p: ROXO, r: '#ffffff', s: VERDE };

const PALAVRAS_GN11: typeof PALAVRAS = [
  { segs: [['בְּ', 'p'], ['רֵאשִׁית', 'r']], gl: 'no princípio', mo: 'prep. + subst.' },
  { segs: [['בָּרָא', 'r']], gl: 'criou', mo: 'verbo Qal, 3ª sing.', foco: OURO },
  { segs: [['אֱלֹהִים', 'r']], gl: 'Deus', mo: 'subst. plural', foco: OURO },
  { segs: [['אֵת', 'r']], gl: '(objeto)', mo: 'marca do objeto direto' },
  { segs: [['הַ', 'p'], ['שָּׁמַיִם', 'r']], gl: 'os céus', mo: 'artigo + subst.' },
  { segs: [['וְ', 'p'], ['אֵת', 'r']], gl: 'e (objeto)', mo: 'conj. + marca do objeto' },
  { segs: [['הָ', 'p'], ['אָרֶץ', 'r']], gl: 'a terra', mo: 'artigo + subst.' },
];

/** Cartões palavra por palavra, da direita para a esquerda. */
function Interlinear({ palavras }: { palavras: typeof PALAVRAS }) {
  return (
    <ol className="ha-inter" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {palavras.map((p, i) => {
        const c = p.foco;
        const palavra = p.segs.map(x => x[0]).join('');
        return (
          <li key={i} style={{ padding: '14px 10px 12px', borderRadius: 16, textAlign: 'center', background: c ? `${c}16` : 'rgba(255,255,255,0.03)', border: `${c ? 2 : 1}px solid ${c ?? 'rgba(255,255,255,0.10)'}`, boxShadow: c ? `0 0 22px ${c}30` : 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: CINZA }}>{String(i + 1).padStart(2, '0')}</span>
            <span lang="he" dir="rtl" translate="no" className="notranslate" style={{ fontFamily: 'var(--font-hebrew)', fontSize: 'clamp(32px,4vw,40px)', lineHeight: 1.4 }}>
              {p.segs.map(([t, k], j) => <span key={j} style={{ color: k === 'r' && c ? c : COR_SEG[k] }}>{t}</span>)}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 700, color: c ?? '#93c5fd' }}>{trHebraico(palavra)}</span>
            <span style={{ fontSize: 17, fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>{p.gl}</span>
            <span style={{ fontSize: 13.5, color: 'rgba(230,238,255,0.6)', lineHeight: 1.3 }}>{p.mo}</span>
          </li>
        );
      })}
    </ol>
  );
}

/* ─── Raiz destacada dentro da palavra ───────────────────────────────── */
const clusters = (w: string) => w.match(/[א-ת][֑-ׇ]*|./g) ?? [];
function ComRaiz({ w, raiz, size = 44 }: { w: string; raiz: string; size?: number }) {
  const alvo = [...raiz];
  let k = 0, fim = false;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <span lang="he" dir="rtl" translate="no" className="notranslate" style={{ fontFamily: 'var(--font-hebrew)', fontSize: size, lineHeight: 1.4 }}>
        {clusters(w).map((c, i) => {
          let cor = ROXO;
          if (!fim && k < alvo.length && c[0] === alvo[k]) { cor = OURO; k++; if (k === alvo.length) fim = true; }
          else if (k > 0) cor = fim ? VERDE : OURO;
          return <span key={i} style={{ color: cor, textShadow: cor === OURO ? `0 0 18px ${OURO}70` : 'none' }}>{c}</span>;
        })}
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: Math.max(13, size * 0.36), fontWeight: 600, color: OURO }}>{trHebraico(w)}</span>
    </span>
  );
}

/* ─── Peças visuais ──────────────────────────────────────────────────── */
function Quadro({ cor, titulo, simples, children }: { cor: string; titulo: ReactNode; simples: ReactNode; children: ReactNode }) {
  return (
    <figure style={{ margin: '16px 0 0', padding: 'clamp(16px,2.6vw,24px)', borderRadius: 20, background: 'rgba(0,0,0,0.28)', border: `1px dashed ${cor}55` }}>
      <figcaption style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <span style={{ ...mono('#0a0f1e', 11.5), background: cor, padding: '3px 9px', borderRadius: 6 }}>Infográfico</span>
        <span style={{ fontSize: 'clamp(17px,1.9vw,19.5px)', fontWeight: 900, color: '#fff' }}>{titulo}</span>
      </figcaption>
      {children}
      <div style={{ marginTop: 16, padding: '12px 14px', borderRadius: 14, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.35)', display: 'flex', gap: 10 }}>
        <span aria-hidden>💡</span>
        <p style={{ margin: 0, fontSize: 'clamp(15.5px,1.7vw,17px)', lineHeight: 1.65, color: 'rgba(230,238,255,0.92)' }}><b style={{ color: VERDE }}>Em palavras simples: </b>{simples}</p>
      </div>
    </figure>
  );
}

function Card({ cor, children, style }: { cor: string; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ padding: '14px 16px', borderRadius: 14, background: `${cor}10`, border: `1px solid ${cor}40`, ...style }}>{children}</div>;
}

function Legenda() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 14 }}>
      {[['prefixo', ROXO], ['palavra / raiz', OURO], ['sufixo', VERDE]].map(([t, c]) => (
        <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, color: 'rgba(230,238,255,0.85)' }}>
          <span style={{ width: 14, height: 14, borderRadius: 4, background: c }} />{t}
        </span>
      ))}
    </div>
  );
}

/* ─── Os cinco casos ─────────────────────────────────────────────────── */
export interface Nota { autor: string; cit: string; interp: string; aplic: string }
export interface Caso {
  ref: string; tema: string; traducao: string; impressao: string;
  original: string; completo: string; destaques: string[];
  explic: string; simples: string; diferenca: string; notas: [Nota, Nota];
}

export const CASOS: Caso[] = [
  {
    ref: 'Gênesis 1.1', tema: 'Verbo exclusivo',
    traducao: '“No princípio, criou Deus os céus e a terra.”',
    impressao: 'Criar é fazer algo novo, como o artista que cria uma obra ou o cozinheiro que cria uma receita.',
    original: 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים',
    completo: 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃',
    destaques: ['בָּרָ֣א'],
    explic: 'O verbo בָּרָא é reservado. No tronco simples (Qal), o sujeito dele no Antigo Testamento é sempre Deus, e o texto nunca menciona o material de que algo foi feito. Para “fazer” e “formar”, o hebraico tem outros verbos, עָשָׂה e יָצַר, usados também para pessoas.',
    simples: 'Em português, todo mundo “cria”: o pintor, o cozinheiro, a criança brincando. No hebraico de Gênesis 1.1 o verbo é especial: na Bíblia, só Deus faz esse tipo de criação. O primeiro versículo já ensina que Deus não é um artesão trabalhando com material emprestado.',
    diferenca: 'A criação não é obra de artesão com matéria-prima já existente: é ato exclusivo de Deus. O próprio vocabulário do texto guarda essa verdade.',
    notas: [
      { autor: 'HALOT', cit: 'KOEHLER; BAUMGARTNER, 1994–2000', interp: 'O léxico registra que בָּרָא, no Qal, tem sempre Deus como sujeito e nunca vem acompanhado da matéria de que algo é feito.', aplic: 'O mundo não se explica por si mesmo. Tudo o que existe depende do Criador e pertence a ele.' },
      { autor: 'Calvino', cit: 'CALVIN, 1847', interp: 'Calvino observa que Moisés não usou יָצַר, “formar”, mas בָּרָא, para ensinar que aquilo que antes não existia passou a existir.', aplic: 'Contra a ideia de um mundo eterno, Calvino lembra que só Deus é eterno: a criação teve começo e depende inteiramente dele.' },
    ],
  },
  {
    ref: 'Gênesis 2.18', tema: 'Morfologia e raiz',
    traducao: '“Far-lhe-ei uma auxiliadora que lhe seja idônea.”',
    impressao: 'A mulher é uma assistente, alguém de menor valor.',
    original: 'אֶֽעֱשֶׂהּ־לּ֥וֹ עֵ֖זֶר כְּנֶגְדּֽוֹ׃',
    completo: BHS_GN_2_18,
    destaques: ['עֵ֖זֶר', 'כְּנֶגְדּֽוֹ׃'],
    explic: 'עֵזֶר é a mesma palavra usada para Deus: “o meu socorro vem do SENHOR” (Sl 121.2). כְּנֶגְדּוֹ significa “correspondente a ele”, “diante dele”.',
    simples: 'Muita gente lê “auxiliadora” e imagina uma ajudante de segunda categoria. Em hebraico, a palavra é a mesma que a Bíblia usa para Deus quando ele socorre o seu povo. E “idônea” quer dizer “que está diante dele, que corresponde a ele”: alguém da mesma natureza, frente a frente.',
    diferenca: 'A mulher é socorro forte e correspondente. Isso muda a forma de ensinar sobre o casamento.',
    notas: [
      { autor: 'Waltke', cit: 'WALTKE; FREDRICKS, 2001; KOEHLER; BAUMGARTNER, 1994–2000', interp: 'Waltke observa que עֵזֶר é usado com frequência para o próprio Deus como socorro de Israel, de modo que o termo não implica inferioridade. כְּנֶגְדּוֹ indica alguém que corresponde ao homem, igual em natureza e adequado a ele.', aplic: 'O casal reflete a imagem de Deus em parceria. A mulher não é acessório do homem: é ajuda indispensável que Deus mesmo planejou.' },
      { autor: 'Calvino', cit: 'CALVIN, 1847', interp: 'Calvino entende que Deus deu a mulher ao homem como companheira e associada para toda a vida, e que o “não é bom” mostra que o casamento é instituição divina e boa.', aplic: 'O casamento é dom de Deus contra a solidão. Marido e esposa devem tratar-se como companheiros dados pelo próprio Criador.' },
    ],
  },
  {
    ref: 'Salmo 1.2', tema: 'Sentido do verbo',
    traducao: '“Antes, o seu prazer está na lei do SENHOR, e na sua lei medita de dia e de noite.”',
    impressao: 'Meditar é pensar em silêncio, sozinho, de olhos fechados.',
    original: 'וּֽבְתוֹרָת֥וֹ יֶהְגֶּ֗ה יוֹמָ֥ם וָלָֽיְלָה׃',
    completo: 'כִּ֤י אִ֥ם בְּתוֹרַ֥ת יְהוָ֗ה חֶ֫פְצ֥וֹ וּֽבְתוֹרָת֥וֹ יֶהְגֶּ֗ה יוֹמָ֥ם וָלָֽיְלָה׃',
    destaques: ['יֶהְגֶּ֗ה'],
    explic: 'הָגָה significa “murmurar, falar em voz baixa”. O mesmo verbo descreve o leão que rosna sobre a presa (Is 31.4) e o gemido da pomba (Is 38.14). No Salmo 1, meditar é repetir a lei de Deus com a boca, ruminando-a de dia e de noite.',
    simples: 'No tempo do salmista, quase ninguém lia em silêncio. Meditar era ler em voz baixa, repetir, mastigar o texto como quem rumina. O justo do Salmo 1 não esvazia a mente: ele enche a boca e o coração com a Palavra.',
    diferenca: 'Meditação bíblica não é silêncio vazio: é a Palavra repetida, lida em voz baixa e guardada no coração.',
    notas: [
      { autor: 'HALOT', cit: 'KOEHLER; BAUMGARTNER, 1994–2000', interp: 'O léxico dá a הָגָה os sentidos de “gemer, rosnar, murmurar” e, no Sl 1.2, de “ler em voz baixa”, “recitar para si mesmo”.', aplic: 'Ler a Bíblia em voz alta, repetir versículos e decorá-los são formas antigas e bíblicas de meditar.' },
      { autor: 'Calvino', cit: 'CALVIN, 1845', interp: 'Calvino entende que o salmista descreve o amor constante à lei de Deus: o justo não a estuda por um momento, mas se dedica a ela continuamente, de dia e de noite.', aplic: 'A Palavra deve ocupar a vida inteira, e não apenas um momento da semana.' },
    ],
  },
  {
    ref: 'Salmo 23.6', tema: 'Campo semântico',
    traducao: '“Bondade e misericórdia certamente me seguirão todos os dias da minha vida.”',
    impressao: 'A bondade de Deus vem atrás de mim, acompanhando.',
    original: 'אַ֤ךְ ׀ ט֤וֹב וָחֶ֣סֶד יִ֭רְדְּפוּנִי',
    completo: 'אַ֤ךְ ׀ ט֤וֹב וָחֶ֣סֶד יִ֭רְדְּפוּנִי כָּל־יְמֵ֣י חַיָּ֑י וְשַׁבְתִּ֥י בְּבֵית־יְ֝הוָ֗ה לְאֹ֣רֶךְ יָמִֽים׃',
    destaques: ['יִ֭רְדְּפוּנִי', 'ט֤וֹב', 'וָחֶ֣סֶד'],
    explic: 'רָדַף é “perseguir”, verbo usado para exércitos no encalço do inimigo. חֶסֶד é o amor leal da aliança.',
    simples: 'A tradução dá a ideia de alguém que vem andando atrás de você, sem pressa. O verbo hebraico é o de um exército que corre atrás do inimigo para alcançá-lo. No Salmo 23 a imagem se inverte: quem corre atrás do crente é a bondade e o amor fiel de Deus.',
    diferenca: 'A bondade de Deus não apenas segue você: ela o persegue, determinada a alcançá-lo.',
    notas: [
      { autor: 'HALOT', cit: 'KOEHLER; BAUMGARTNER, 1994–2000', interp: 'O léxico dá a רָדַף o sentido de “perseguir, ir no encalço”. No Salmo 23, o verbo de perseguição é aplicado ao bem e ao חֶסֶד de Deus: a imagem de ameaça é invertida em imagem de graça.', aplic: 'O crente que se vê perseguido por inimigos (Sl 23.5) descobre que há uma perseguição mais forte: a da fidelidade de Deus.' },
      { autor: 'Calvino e Spurgeon', cit: 'CALVIN, 1845; SPURGEON, 1869', interp: 'Calvino vê no versículo a confiança de Davi de que a bondade divina, já experimentada, continuará até o fim da vida. Spurgeon, pregador batista reformado, descreve bondade e misericórdia como companheiras constantes que guardam o crente todos os dias, nos bons e nos maus.', aplic: 'A perseverança do santo descansa na perseverança da graça de Deus: o mesmo amor que começou a obra a levará até a casa do Senhor.' },
    ],
  },
  {
    ref: 'Isaías 6.3', tema: 'Repetição e superlativo',
    traducao: '“Santo, santo, santo é o SENHOR dos Exércitos; toda a terra está cheia da sua glória.”',
    impressao: 'Os serafins repetem a palavra por estilo, como o refrão de um cântico.',
    original: 'קָד֧וֹשׁ ׀ קָד֛וֹשׁ קָד֖וֹשׁ יְהוָ֣ה צְבָא֑וֹת',
    completo: 'וְקָרָ֨א זֶ֤ה אֶל־זֶה֙ וְאָמַ֔ר קָד֧וֹשׁ ׀ קָד֛וֹשׁ קָד֖וֹשׁ יְהוָ֣ה צְבָא֑וֹת מְלֹ֥א כָל־הָאָ֖רֶץ כְּבוֹדֽוֹ׃',
    destaques: ['קָד֧וֹשׁ'],
    explic: 'O hebraico bíblico não tem uma terminação de superlativo como o nosso “-íssimo”. Um dos recursos para expressar o grau máximo é repetir a palavra. Repetido três vezes, קָדוֹשׁ proclama a santidade de Deus no grau mais alto possível.',
    simples: 'Em português, para dizer “o mais santo de todos”, usamos “santíssimo”. O hebraico faz isso repetindo a palavra. Os serafins não estão enfeitando o louvor: estão dizendo, com a gramática da língua, que ninguém é santo como Deus.',
    diferenca: 'A repetição é gramática, não só poesia: Deus é santo no grau máximo. Por isso Isaías diz em seguida: “Ai de mim!” (Is 6.5).',
    notas: [
      { autor: 'Gesenius', cit: 'GESENIUS; KAUTZSCH; COWLEY, 1910', interp: 'A gramática de Gesenius registra a repetição da palavra como um dos recursos hebraicos para expressar o superlativo, o grau mais intenso de uma qualidade.', aplic: 'Diante da santidade de Deus, a reação correta é a de Isaías: reconhecer o próprio pecado e receber a purificação que vem do altar (Is 6.5-7).' },
      { autor: 'Calvino', cit: 'CALVIN, 1850', interp: 'Calvino entende que a repetição exprime a santidade perfeita de Deus, que nenhum louvor esgota. Ele registra que os antigos viram aqui as três pessoas da Trindade; não rejeita essa leitura, mas prefere apoiar a doutrina em provas mais firmes.', aplic: 'Quem conhece a santidade de Deus aprende a adorá-lo com reverência e humildade.' },
    ],
  },
];

/* ─── Outros dados ───────────────────────────────────────────────────── */
const USOS_EZER = [
  { w: 'עֵזֶר', ref: 'Gn 2.18', gl: 'socorro', pt: 'far-lhe-ei um socorro que lhe corresponda', suf: '' },
  { w: 'עֶזְרִי', ref: 'Sl 121.2', gl: 'meu socorro', pt: 'o meu socorro vem do SENHOR', suf: 'final î = “meu”' },
  { w: 'עֶזְרֵנוּ', ref: 'Sl 33.20', gl: 'nosso socorro', pt: 'ele é o nosso auxílio e o nosso escudo', suf: 'final ênû = “nosso”' },
  { w: 'עֶזְרֶךָ', ref: 'Dt 33.29', gl: 'teu socorro', pt: 'o SENHOR, escudo do teu socorro', suf: 'final ekha = “teu”' },
  { w: 'בְּעֶזְרִי', ref: 'Êx 18.4', gl: 'em meu socorro', pt: 'o Deus de meu pai foi o meu socorro', suf: 'início be = “em” · final î = “meu”' },
  { w: 'אֱלִיעֶזֶר', ref: 'Êx 18.4', gl: 'Eliézer', pt: '“meu Deus é socorro”: o nome do filho de Moisés', suf: 'início elî = “meu Deus”' },
];
const TOV = ['1.4', '1.10', '1.12', '1.18', '1.21', '1.25', '1.31'];
/* ─── Infográficos dos casos ─────────────────────────────────────────── */
function I1() {
  const verbos = [
    { w: 'בָּרָא', pt: 'criar', quem: 'só Deus', ex: 'Gn 1.1; 1.27 (três vezes no mesmo versículo)', c: OURO, forte: true },
    { w: 'עָשָׂה', pt: 'fazer', quem: 'Deus e pessoas', ex: 'Deus “faz” a mulher (Gn 2.18); Noé “faz” a arca (Gn 6.22)', c: AZUL },
    { w: 'יָצַר', pt: 'formar', quem: 'Deus e o oleiro', ex: 'Deus “forma” o homem do pó (Gn 2.7), como o oleiro forma o barro (Jr 18.4)', c: ROXO },
  ];
  return (
    <Quadro cor={OURO} titulo="Três verbos para “fazer”: só um é exclusivo de Deus" simples="em português, criar, fazer e formar parecem quase a mesma coisa. Em hebraico, cada verbo tem o seu campo. Gênesis 1.1 escolhe o único que a Bíblia reserva para Deus.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 12 }}>
        {verbos.map(v => (
          <Card key={v.w} cor={v.c} style={{ textAlign: 'center', ...(v.forte ? { borderWidth: 2, boxShadow: `0 0 26px ${OURO}35` } : {}) }}>
            <He t={v.w} size={46} cor={v.c} centro />
            <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', marginTop: 4 }}>{v.pt}</div>
            <div style={{ ...mono(v.c, 12), margin: '6px 0' }}>Sujeito: {v.quem}</div>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: 'rgba(230,238,255,0.8)' }}>{v.ex}</p>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 16, padding: '14px', borderRadius: 14, background: 'rgba(0,0,0,0.3)', textAlign: 'center' }}>
        <div style={{ ...mono(CINZA, 12), marginBottom: 8 }}>Gênesis 1.1 · sete palavras em hebraico · BHS</div>
        <Pal t="בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃" lang="he" size="clamp(28px,3.6vw,38px)" destaques={['בָּרָ֣א']} corDestaque={OURO} centro />
      </div>
    </Quadro>
  );
}

function I2() {
  return (
    <Quadro cor={OURO} titulo={<>Desmontando <He t="כְּנֶגְדּוֹ" size={24} cor={OURO} /></>} simples="a palavra que a tradução chama de “idônea” é, na verdade, três peças: “como” + “diante de” + “ele”. Juntas, elas descrevem alguém que está frente a frente com o homem, à altura dele.">
      <div dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: 'clamp(8px,2vw,18px)' }}>
        {[['כְּ', 'como', 'correspondência', ROXO], ['נֶגֶד', 'diante de', 'face a face, defronte', OURO], ['וֹ', 'ele', 'sufixo: “dele”', VERDE]].map(([h, t, d, c], i) => (
          <div key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 'clamp(8px,2vw,18px)' }}>
            {i > 0 && <span style={{ fontSize: 34, color: CINZA, marginTop: 26 }}>+</span>}
            <div dir="ltr" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 110 }}>
              <span style={{ padding: '4px 20px', borderRadius: 16, background: `${c}22`, border: `2px solid ${c}`, boxShadow: `0 0 24px ${c}40` }}><He t={h} size="clamp(46px,6.5vw,66px)" cor={c} centro /></span>
              <span style={mono(c, 13)}>{t}</span>
              <span style={{ fontSize: 15, color: 'rgba(230,238,255,0.75)' }}>{d}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', margin: '14px 0 4px', fontSize: 30, color: CINZA }}>=</div>
      <div style={{ textAlign: 'center' }}>
        <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <span lang="he" dir="rtl" className="notranslate" style={{ fontFamily: 'var(--font-hebrew)', fontSize: 'clamp(52px,8vw,78px)', lineHeight: 1.4 }}>
            <span style={{ color: ROXO }}>כְּ</span><span style={{ color: OURO }}>נֶגְדּ</span><span style={{ color: VERDE }}>וֹ</span>
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(17px,2vw,21px)', fontWeight: 700 }}>
            <span style={{ color: ROXO }}>ke</span><span style={{ color: OURO }}>negd</span><span style={{ color: VERDE }}>ô</span>
          </span>
        </span>
        <div style={{ fontSize: 'clamp(19px,2.2vw,22px)', fontWeight: 900, color: '#fff', marginTop: 6 }}>“correspondente a ele, face a face”</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'clamp(16px,5vw,48px)', marginTop: 18, padding: 14, borderRadius: 16, background: 'rgba(0,0,0,0.3)' }}>
        <span style={{ fontSize: 'clamp(40px,6vw,56px)' }}>🧍‍♂️</span>
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span style={{ fontSize: 26, color: OURO }}>⇄</span><span style={mono(OURO, 12)}>diante um do outro</span></span>
        <span style={{ fontSize: 'clamp(40px,6vw,56px)' }}>🧍‍♀️</span>
      </div>
      <Legenda />
    </Quadro>
  );
}

function I3() {
  const usos = [
    { ic: '📖', w: 'יֶהְגֶּה', ref: 'Sl 1.2', quem: 'o justo', o: 'murmura a lei do SENHOR', c: OURO },
    { ic: '🦁', w: 'יֶהְגֶּה', ref: 'Is 31.4', quem: 'o leão', o: 'rosna sobre a presa', c: ROSA },
    { ic: '🕊️', w: 'אֶהְגֶּה', ref: 'Is 38.14', quem: 'Ezequias doente', o: 'geme como a pomba', c: AZUL },
  ];
  return (
    <Quadro cor={OURO} titulo={<>Um verbo que se ouve: <He t="הָגָה" size={24} cor={OURO} /></>} simples="o mesmo verbo serve para o leão que rosna, para a pomba que geme e para o justo que medita. Em todos os casos há som. Meditar, na Bíblia, é falar a Palavra baixinho para si mesmo.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 12 }}>
        {usos.map(u => (
          <Card key={u.ref} cor={u.c} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 34 }}>{u.ic}</div>
            <He t={u.w} size={40} cor={u.c} centro />
            <div style={{ ...mono(u.c, 12), margin: '6px 0 4px' }}>{u.ref} · {u.quem}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{u.o}</div>
            <div aria-hidden style={{ marginTop: 8, letterSpacing: 2, color: u.c, fontSize: 18 }}>〰〰〰</div>
          </Card>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 12, marginTop: 14 }}>
        <Card cor={CINZA}><div style={mono(CINZA, 12)}>Leitura comum</div><div style={{ fontSize: 18, fontWeight: 900, color: '#fff', margin: '4px 0' }}>🤫 pensar calado</div><p style={{ margin: 0, fontSize: 15, color: 'rgba(230,238,255,0.8)' }}>a meditação acontece só dentro da cabeça</p></Card>
        <Card cor={VERDE} style={{ borderWidth: 2 }}><div style={mono(VERDE, 12)}>No hebraico</div><div style={{ fontSize: 18, fontWeight: 900, color: '#fff', margin: '4px 0' }}>🗣️ murmurar a Palavra</div><p style={{ margin: 0, fontSize: 15, color: 'rgba(230,238,255,0.8)' }}>a meditação passa pela boca: ler, repetir, ruminar</p></Card>
      </div>
    </Quadro>
  );
}

function I4() {
  return (
    <Quadro cor={OURO} titulo="A perseguição invertida" simples="no versículo 5, os inimigos estão por perto. No versículo 6, quem corre atrás de Davi não são eles: é a bondade e o amor fiel de Deus. O verbo é o mesmo de um exército em perseguição.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: 10, marginBottom: 16 }}>
        <Card cor={ROSA} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28 }}>⚔️</div><div style={mono(ROSA, 11.5)}>v. 5 · adversários</div>
          <He t="צֹרְרָי" size={30} centro />
          <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(230,238,255,0.8)' }}>a mesa é posta diante deles</p>
        </Card>
        <Card cor={CINZA} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28 }}>🚶</div><div style={mono(CINZA, 11.5)}>o crente</div>
          <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'rgba(230,238,255,0.8)' }}>caminha “todos os dias da minha vida”</p>
        </Card>
        <Card cor={OURO} style={{ textAlign: 'center', borderWidth: 2, boxShadow: `0 0 26px ${OURO}30` }}>
          <div style={{ fontSize: 28 }}>🏃‍♂️💨</div><div style={mono(OURO, 11.5)}>v. 6 · no encalço</div>
          <He t="טוֹב וָחֶסֶד" size={30} cor={OURO} centro />
          <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(230,238,255,0.8)' }}>bondade e amor leal correm atrás dele</p>
        </Card>
      </div>
      <div style={{ ...mono(OURO), marginBottom: 8 }}>Intensidade do verbo</div>
      {([['“seguir”', 35, CINZA, 'acompanhar atrás, sem pressa', ''], ['“perseguir”', 100, OURO, 'ir no encalço para alcançar', 'רָדַף']] as const).map(([t, w, c, d, h]) => (
        <div key={t} style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 190px) 1fr', gap: 12, alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontWeight: 800, color: '#fff', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>{h && <He t={h} size={24} cor={OURO} />}{t}</span>
          <div>
            <div style={{ height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}><div style={{ width: `${w}%`, height: '100%', background: c }} /></div>
            <div style={{ fontSize: 14, color: 'rgba(230,238,255,0.7)', marginTop: 2 }}>{d}</div>
          </div>
        </div>
      ))}
      <div style={{ ...mono(OURO), margin: '14px 0 8px' }}>Onde mais aparece o verbo “perseguir”</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 10 }}>
        {[['Êx 14.8', 'Faraó perseguiu os filhos de Israel'], ['1Sm 23.25', 'Saul perseguiu Davi no deserto'], ['Sl 7.1', 'Livra-me de todos os que me perseguem']].map(([r, t]) => (
          <Card key={r} cor={OURO}><div style={mono(OURO, 11.5)}>{r}</div><div style={{ fontSize: 15.5, color: '#fff', marginTop: 4 }}>{t}</div></Card>
        ))}
      </div>
    </Quadro>
  );
}

function I5() {
  return (
    <Quadro cor={OURO} titulo="Como o hebraico diz “o mais santo”" simples="o português acrescenta um final à palavra (santo → santíssimo). O hebraico repete a palavra. Uma vez é “santo”; três vezes é “santo no grau máximo”.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 12, marginBottom: 16 }}>
        <Card cor={CINZA}>
          <div style={mono(CINZA, 12)}>Português · sufixo</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#fff', margin: '8px 0 2px' }}>santo → <span style={{ color: OURO }}>santíssimo</span></div>
          <p style={{ margin: 0, fontSize: 15, color: 'rgba(230,238,255,0.8)' }}>muda a terminação da palavra</p>
        </Card>
        <Card cor={OURO} style={{ borderWidth: 2 }}>
          <div style={mono(OURO, 12)}>Hebraico · repetição</div>
          <div style={{ margin: '8px 0 2px' }}><He t="קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ" size={30} cor={OURO} /></div>
          <p style={{ margin: 0, fontSize: 15, color: 'rgba(230,238,255,0.8)' }}>repete a palavra inteira</p>
        </Card>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[1, 2, 3].map(n => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 12, alignItems: 'center' }}>
            <span style={{ ...mono(OURO, 12), minWidth: 30 }}>{n}×</span>
            <div style={{ width: `${34 + n * 22}%`, minWidth: 'fit-content', padding: '6px 12px', borderRadius: 12, background: `${OURO}${['18', '28', '3d'][n - 1]}`, border: `1px solid ${OURO}${n === 3 ? '' : '55'}`, boxShadow: n === 3 ? `0 0 26px ${OURO}45` : 'none', display: 'flex', justifyContent: 'flex-end' }}>
              <He t={Array(n).fill('קָדוֹשׁ').join(' ')} size={26} />
            </div>
          </div>
        ))}
      </div>
      <p style={{ margin: '12px 0 0', fontSize: 15.5, lineHeight: 1.7, color: 'rgba(230,238,255,0.8)' }}>Na BHS, um traço vertical (paseq) separa o primeiro <He t="קָדוֹשׁ" size={22} cor={OURO} /> dos outros dois: uma pausa na leitura que dá ainda mais peso à proclamação.</p>
    </Quadro>
  );
}


const CIANO = '#22d3ee';
const LARANJA = '#fb923c';

function I1b() {
  const ebook = useContext(EbookCtx);
  return (
    <Quadro cor={OURO} titulo="Gênesis 1.1 em três camadas e sete palavras" simples={`${ebook ? 'as três faixas mostram' : 'toque nos botões para ver'} como o versículo foi escrito (só consoantes), como os massoretas marcaram as vogais e como a BHS imprime o texto com acentos. Embaixo, cada uma das sete palavras aparece separada, com o significado e a função.`}>
      <Camadas texto={GN_1_1} destaques={{ 'בָּרָא': OURO, 'אֱלֹהִים': OURO }} />
      <div style={{ height: 14 }} />
      <Interlinear palavras={PALAVRAS_GN11} />
      <Legenda />
    </Quadro>
  );
}

function I1c() {
  return (
    <Quadro cor={CIANO} titulo="Um sujeito no plural, um verbo no singular" simples="a palavra “Deus” em hebraico tem forma de plural: termina em -îm, como “ímpios” no Salmo 1.1. Mas o verbo “criou” está no singular: “ele criou”. O plural expressa a grandeza de Deus; o verbo no singular deixa claro que ele é um só.">
      <div dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: 'clamp(14px,4vw,40px)' }}>
        <div dir="ltr" style={{ textAlign: 'center' }}>
          <span lang="he" dir="rtl" className="notranslate" style={{ fontFamily: 'var(--font-hebrew)', fontSize: 'clamp(50px,7vw,70px)', lineHeight: 1.4 }}>
            <span style={{ color: '#fff' }}>אֱלֹהִ</span><span style={{ color: CIANO, textShadow: `0 0 20px ${CIANO}` }}>ים</span>
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700 }}><span style={{ color: '#fff' }}>eloh</span><span style={{ color: CIANO }}>îm</span></div>
          <div style={{ ...mono(CIANO, 12), marginTop: 6 }}>forma plural · “Deus”</div>
        </div>
        <div dir="ltr" style={{ textAlign: 'center' }}>
          <He t="בָּרָא" size="clamp(50px,7vw,70px)" cor={OURO} centro />
          <div style={{ ...mono(OURO, 12), marginTop: 6 }}>verbo singular · “ele criou”</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 12, marginTop: 16 }}>
        <Card cor={CIANO}><div style={mono(CIANO, 12)}>A terminação -îm</div><p style={{ margin: '6px 0 0', fontSize: 15.5, color: 'rgba(230,238,255,0.85)', lineHeight: 1.6 }}>é o plural masculino comum: <He t="רְשָׁעִים" size={22} cor={CIANO} /> “ímpios” (Sl 1.1).</p></Card>
        <Card cor={OURO}><div style={mono(OURO, 12)}>A concordância</div><p style={{ margin: '6px 0 0', fontSize: 15.5, color: 'rgba(230,238,255,0.85)', lineHeight: 1.6 }}>o verbo concorda com o sentido, não com a forma: um só Deus age.</p></Card>
        <Card cor={VERDE}><div style={mono(VERDE, 12)}>O nome técnico</div><p style={{ margin: '6px 0 0', fontSize: 15.5, color: 'rgba(230,238,255,0.85)', lineHeight: 1.6 }}>os gramáticos chamam isso de plural de majestade ou de plenitude.</p></Card>
      </div>
    </Quadro>
  );
}

function I2a() {
  return (
    <Quadro cor={ROSA} titulo="Gênesis 2.18 palavra por palavra" simples="em hebraico, palavras pequenas como “e”, “o”, “para” e “dele” se grudam na palavra principal. Por isso estas doze palavras viram cerca de vinte em português. As cores mostram o que é prefixo, o que é a palavra principal e o que é sufixo.">
      <Interlinear palavras={PALAVRAS} />
      <Legenda />
    </Quadro>
  );
}

function I2b() {
  return (
    <Quadro cor={OURO} titulo="A raiz ע־ז־ר: três consoantes, uma família" simples="quase toda palavra hebraica nasce de três consoantes, a raiz. Como um sobrenome, ela aparece em toda a família de palavras. Encontre a raiz em dourado: em quase todos os exemplos, quem socorre é o próprio Deus.">
      <div dir="rtl" style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(10px,3vw,26px)', marginBottom: 14 }}>
        {[['ע', 'Ayin', '‘'], ['ז', 'Zayin', 'z'], ['ר', 'Resh', 'r']].map(([l, n, sx]) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div lang="he" style={{ width: 'clamp(72px,11vw,100px)', aspectRatio: '1', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${OURO}22`, border: `2px solid ${OURO}`, boxShadow: `0 0 30px ${OURO}40`, fontFamily: 'var(--font-hebrew)', fontSize: 'clamp(50px,7vw,70px)', color: '#fff' }}>{l}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: OURO, marginTop: 6 }}>{sx}</div>
            <div style={mono(OURO, 12)}>{n}</div>
          </div>
        ))}
      </div>
      <div className="ha-g3">
        {USOS_EZER.map(u => (
          <div key={u.ref + u.w} style={{ padding: '14px 16px', borderRadius: 16, background: 'rgba(0,0,0,0.3)', border: `1px solid ${u.ref === 'Gn 2.18' ? OURO : OURO + '30'}`, textAlign: 'center' }}>
            <ComRaiz w={u.w} raiz="עזר" size={44} />
            <div style={{ ...mono(OURO, 12.5), marginTop: 4 }}>{u.ref} · {u.gl}</div>
            <div style={{ fontSize: 15.5, color: '#fff', marginTop: 6, lineHeight: 1.45 }}>{u.pt}</div>
            {u.suf && <div style={{ fontSize: 14.5, color: 'rgba(230,238,255,0.7)', marginTop: 6 }}>{u.suf}</div>}
          </div>
        ))}
      </div>
      <Legenda />
    </Quadro>
  );
}

function I2c() {
  return (
    <Quadro cor={VERDE} titulo="Sete vezes “bom”, e então “não é bom”" simples="em Gênesis 1, Deus olha o que fez e diz “bom” sete vezes; na última, “muito bom”. Em Gênesis 2.18, pela primeira vez, ele diz “não é bom”. O problema não é o pecado, que ainda não existe: é o homem estar sozinho.">
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 8, flexWrap: 'wrap', paddingBottom: 6 }}>
        {TOV.map((r, i) => (
          <div key={r} style={{ flex: '1 0 92px', textAlign: 'center', padding: '12px 6px', borderRadius: 14, background: `${VERDE}14`, border: `1px solid ${VERDE}55` }}>
            <div style={{ fontSize: 20, color: VERDE }}>✓</div>
            <He t={i === 6 ? 'טוֹב מְאֹד' : 'טוֹב'} size={i === 6 ? 22 : 30} cor={VERDE} centro />
            <div style={{ ...mono(VERDE, 12), marginTop: 4 }}>Gn {r}</div>
          </div>
        ))}
        <div style={{ flex: '0 0 auto', alignSelf: 'center', fontSize: 26, color: CINZA, padding: '0 4px' }}>→</div>
        <div style={{ flex: '1.4 0 130px', textAlign: 'center', padding: '12px 8px', borderRadius: 14, background: `${ROSA}22`, border: `2px solid ${ROSA}`, boxShadow: `0 0 26px ${ROSA}45` }}>
          <div style={{ fontSize: 20, color: ROSA }}>✕</div>
          <He t="לֹא־טוֹב" size={34} cor={ROSA} centro />
          <div style={{ ...mono(ROSA, 12), marginTop: 4 }}>Gn 2.18</div>
        </div>
      </div>
    </Quadro>
  );
}

function I3b() {
  const degraus = [
    { ic: '🚶', v: 'הָלַךְ', pt: 'andar', onde: 'בַּעֲצַת רְשָׁעִים', ondePt: 'no conselho dos ímpios', c: LARANJA },
    { ic: '🧍', v: 'עָמָד', pt: 'deter-se', onde: 'וּבְדֶרֶךְ חַטָּאִים', ondePt: 'no caminho dos pecadores', c: ROSA },
    { ic: '🪑', v: 'יָשָׁב', pt: 'assentar-se', onde: 'וּבְמוֹשַׁב לֵצִים', ondePt: 'na roda dos escarnecedores', c: ROXO },
  ];
  return (
    <Quadro cor={VERDE} titulo="Salmo 1: andar, parar, sentar… ou meditar" simples="o versículo 1 descreve uma descida em três passos: andar com os ímpios, parar com eles e, por fim, sentar-se de vez. O versículo 2 mostra o caminho oposto: ter prazer na lei de Deus e murmurá-la “de dia e de noite”, isto é, o tempo todo.">
      <div style={{ ...mono(ROSA), marginBottom: 8 }}>v. 1 · o caminho que o justo NÃO segue</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 10, alignItems: 'end' }}>
        {degraus.map((d, i) => (
          <Card key={d.v} cor={d.c} style={{ textAlign: 'center', marginTop: i * 18 }}>
            <div style={{ fontSize: 30 }}>{d.ic}</div>
            <He t={d.v} size={36} cor={d.c} centro />
            <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>{d.pt}</div>
            <div style={{ marginTop: 6 }}><He t={d.onde} size={20} centro /></div>
            <div style={{ fontSize: 14.5, color: 'rgba(230,238,255,0.8)' }}>{d.ondePt}</div>
          </Card>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontSize: 24, color: CINZA, margin: '10px 0' }}>⇅</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 10 }}>
        <Card cor={VERDE} style={{ borderWidth: 2 }}>
          <div style={mono(VERDE, 12)}>v. 2 · o caminho do justo</div>
          <div style={{ margin: '6px 0' }}><He t="יֶהְגֶּה" size={34} cor={VERDE} /></div>
          <p style={{ margin: 0, fontSize: 15.5, color: '#fff' }}>em vez de sentar com os escarnecedores, ele murmura a lei de Deus</p>
        </Card>
        <Card cor={CIANO}>
          <div style={mono(CIANO, 12)}>Merismo · os dois extremos = tudo</div>
          <div style={{ margin: '6px 0' }}><He t="יוֹמָם וָלָיְלָה" size={30} cor={CIANO} /></div>
          <p style={{ margin: 0, fontSize: 15.5, color: '#fff' }}>☀️ “de dia” + 🌙 “de noite” = o tempo todo</p>
        </Card>
      </div>
    </Quadro>
  );
}

function I4b() {
  const cenas = [
    { ic: '🐑', ref: 'v. 1', he: 'יְהוָה רֹעִי', pt: 'o SENHOR é o meu pastor', papel: 'Pastor', c: VERDE },
    { ic: '🍽️', ref: 'v. 5', he: 'תַּעֲרֹךְ לְפָנַי שֻׁלְחָן נֶגֶד צֹרְרָי', pt: 'preparas-me uma mesa na presença dos meus adversários', papel: 'Anfitrião', c: LARANJA },
    { ic: '🏠', ref: 'v. 6', he: 'וְשַׁבְתִּי בְּבֵית־יְהוָה לְאֹרֶךְ יָמִים', pt: 'e habitarei na Casa do SENHOR para todo o sempre', papel: 'Destino', c: AZUL },
  ];
  return (
    <Quadro cor={AZUL} titulo="Do campo à casa: a viagem do Salmo 23" simples="o salmo começa no campo, com Deus como pastor; passa pela mesa, com Deus como anfitrião que serve Davi diante dos inimigos; e termina na casa de Deus. A bondade que “persegue” Davi no v. 6 o leva até essa casa.">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {cenas.map((c, i) => (
          <div key={c.ref}>
            <div style={{ display: 'grid', gridTemplateColumns: '54px 1fr', gap: 12, alignItems: 'center', padding: '12px 14px', borderRadius: 14, background: `linear-gradient(110deg, ${c.c}22, rgba(8,14,34,0.9) 70%)`, borderLeft: `5px solid ${c.c}` }}>
              <span style={{ fontSize: 34, textAlign: 'center' }}>{c.ic}</span>
              <div>
                <div style={mono(c.c, 12)}>{c.ref} · {c.papel}</div>
                <div style={{ margin: '6px 0', textAlign: 'right' }}><He t={c.he} size={26} /></div>
                <div style={{ fontSize: 15.5, color: '#fff' }}>{c.pt}</div>
              </div>
            </div>
            {i < cenas.length - 1 && <div style={{ textAlign: 'center', color: CINZA, fontSize: 18, lineHeight: 1.3 }}>↓</div>}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 14, background: `${ROSA}12`, border: `1px solid ${ROSA}45`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 24 }}>🔗</span>
        <span style={{ fontSize: 15.5, color: '#fff', flex: '1 1 260px', lineHeight: 1.6 }}>Reparou? No v. 5 aparece <He t="נֶגֶד" size={24} cor={ROSA} />, “diante de”: a mesma palavra que está dentro de <He t="כְּנֶגְדּוֹ" size={24} cor={ROSA} /> em Gênesis 2.18. Quem conhece a raiz reconhece a palavra em outro texto.</span>
      </div>
    </Quadro>
  );
}

function I5b() {
  return (
    <Quadro cor={ROXO} titulo="Glória que pesa: da visão ao “ai de mim”" simples="a palavra hebraica para “glória” vem de uma raiz que significa “ser pesado”. A glória de Deus não é enfeite: tem peso, enche a terra inteira. Diante dela, Isaías sente o peso do próprio pecado e grita “ai de mim!”.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 12, marginBottom: 14 }}>
        <Card cor={CINZA} style={{ textAlign: 'center' }}>
          <div style={mono(CINZA, 12)}>A raiz</div>
          <div style={{ margin: '6px 0' }}><He t="כ־ב־ד" size={40} centro /></div>
          <div style={{ fontSize: 15.5, color: '#fff' }}>⚖️ ser pesado</div>
        </Card>
        <Card cor={LARANJA} style={{ textAlign: 'center' }}>
          <div style={mono(LARANJA, 12)}>Adjetivo</div>
          <div style={{ margin: '6px 0' }}><He t="כָּבֵד" size={40} cor={LARANJA} centro /></div>
          <div style={{ fontSize: 15.5, color: '#fff' }}>pesado</div>
        </Card>
        <Card cor={OURO} style={{ textAlign: 'center', borderWidth: 2, boxShadow: `0 0 26px ${OURO}35` }}>
          <div style={mono(OURO, 12)}>Substantivo</div>
          <div style={{ margin: '6px 0' }}><He t="כָּבוֹד" size={40} cor={OURO} centro /></div>
          <div style={{ fontSize: 15.5, color: '#fff' }}>✨ glória, “peso” de honra</div>
        </Card>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {[
          { ref: 'Is 6.3a', he: 'קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ יְהוָה צְבָאוֹת', pt: 'Santo, santo, santo é o SENHOR dos Exércitos', c: ROXO, ic: '🔥' },
          { ref: 'Is 6.3b', he: 'מְלֹא כָל־הָאָרֶץ כְּבוֹדוֹ', pt: 'toda a terra está cheia da sua glória', c: OURO, ic: '🌍' },
          { ref: 'Is 6.5', he: 'אוֹי־לִי כִי־נִדְמֵיתִי', pt: 'Ai de mim! Estou perdido!', c: ROSA, ic: '😔' },
        ].map((l, i, arr) => (
          <div key={l.ref}>
            <div style={{ display: 'grid', gridTemplateColumns: '50px 1fr', gap: 12, alignItems: 'center', padding: '12px 14px', borderRadius: 14, background: `${l.c}14`, border: `1px solid ${l.c}50` }}>
              <span style={{ fontSize: 30, textAlign: 'center' }}>{l.ic}</span>
              <div>
                <div style={mono(l.c, 12)}>{l.ref}</div>
                <div style={{ margin: '6px 0', textAlign: 'right' }}><He t={l.he} size={26} /></div>
                <div style={{ fontSize: 15.5, color: '#fff' }}>{l.pt}</div>
              </div>
            </div>
            {i < arr.length - 1 && <div style={{ textAlign: 'center', color: CINZA, fontSize: 18, lineHeight: 1.3 }}>↓</div>}
          </div>
        ))}
      </div>
    </Quadro>
  );
}

export const INFOS: (() => ReactNode)[][] = [
  [I1, I1b, I1c],
  [I2a, I2, I2b, I2c],
  [I3, I3b],
  [I4, I4b],
  [I5, I5b],
];

/* ─── Bloco de caso ──────────────────────────────────────────────────── */
function CasoView({ c, i, original }: { c: Caso; i: number; original: boolean }) {
  const n1 = i * 2 + 1, n2 = i * 2 + 2;
  const cor = CORES[i] ?? OURO;
  return (
    <article className={`ha-caso${original ? '' : ' ha-apagado'}`}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap', marginBottom: 16 }}>
        <h3 style={{ margin: 0, fontSize: 'clamp(26px,3.4vw,36px)', fontWeight: 900, color: '#fff' }}>{c.ref}</h3>
        <span style={mono(cor)}>Caso {String(i + 1).padStart(2, '0')} de {String(CASOS.length).padStart(2, '0')} · {c.tema} · {INFOS[i].length} infográficos</span>
      </div>
      <div className="ha-cmp">
        <div style={{ padding: 'clamp(18px,2.6vw,26px)', borderRadius: 20, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.10)', minWidth: 0 }}>
          <div style={{ ...mono(CINZA), marginBottom: 14 }}>Quem lê só a tradução</div>
          <p style={{ ...txt, fontSize: 'clamp(19px,2.2vw,22px)', color: '#fff', fontStyle: 'italic', marginBottom: 16 }}>{c.traducao}</p>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.04)' }}>
            <span aria-hidden style={{ fontSize: 18 }}>💭</span>
            <p style={{ ...txt, fontSize: 'clamp(16px,1.8vw,18px)', color: CINZA }}>{c.impressao}</p>
          </div>
        </div>
        <div style={{ position: 'relative', padding: 'clamp(18px,2.6vw,26px)', borderRadius: 20, background: `linear-gradient(150deg, ${cor}1c, rgba(8,14,34,0.96) 65%)`, border: `1px solid ${cor}55`, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={mono(cor)}>Quem lê o original</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, padding: '3px 9px', borderRadius: 7, color: '#0a0f1e', background: cor }}>BHS</span>
          </div>
          <div className="ha-orig">
            <div style={{ textAlign: 'right', marginBottom: 16 }}><Pal t={c.original} lang="he" size="clamp(38px,5vw,52px)" destaques={c.destaques} corDestaque={cor} /></div>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.3)', border: `1px solid ${OURO}25`, textAlign: 'right' }}>
              <div style={{ ...mono(CINZA, 12), marginBottom: 8, textAlign: 'left' }}>Versículo completo · BHS</div>
              <Pal t={c.completo} lang="he" size="clamp(26px,3vw,30px)" destaques={c.destaques} corDestaque={cor} cor="rgba(240,245,255,0.92)" />
            </div>
          </div>
          {!original && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14.5, fontWeight: 700, color: CINZA, padding: '8px 14px', borderRadius: 10, background: 'rgba(6,13,31,0.85)', border: '1px solid rgba(255,255,255,0.12)' }}>🔒 Original apagado · você só vê a ponte</span>
            </div>
          )}
        </div>
      </div>

      <Explica simples={c.simples} fundamento={<><T t={c.explic} /><Sup n={n1} /></>} />

      <div className="ha-orig">{INFOS[i].map((G, k) => <G key={k} />)}</div>

      <div style={{ marginTop: 16, padding: 'clamp(16px,2.4vw,22px)', borderRadius: 18, background: `linear-gradient(120deg, ${VERDE}1c, rgba(8,14,34,0.9) 70%)`, borderLeft: `5px solid ${VERDE}` }}>
        <div style={{ ...mono(VERDE), marginBottom: 8 }}>A diferença</div>
        <p style={{ ...txt, fontSize: 'clamp(18px,2.1vw,21px)', color: '#fff', fontWeight: 600 }}>{c.diferenca}<Sup n={n2} /></p>
      </div>

      <details className="ha-nota" style={{ marginTop: 16, borderRadius: 18, border: `1px solid ${OURO}30`, background: 'rgba(0,0,0,0.25)' }}>
        <summary style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px' }}>
          <span style={mono(OURO)}>Notas · comentaristas</span>
          <span style={{ fontSize: 15.5, color: 'rgba(230,238,255,0.7)' }}>{c.notas.map(n => n.autor).join(' · ')}</span>
          <span className="ha-seta" aria-hidden style={{ marginLeft: 'auto', color: OURO, transition: 'transform .2s' }}>▾</span>
        </summary>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 14, padding: '0 18px 18px' }}>
          {c.notas.map((n, k) => (
            <div key={k} id={`nota-${i * 2 + k + 1}`} style={{ scrollMarginTop: 100, padding: '14px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', marginBottom: 10, flexWrap: 'wrap' }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#0a0f1e', background: OURO }}>{i * 2 + k + 1}</span>
                <span style={{ fontWeight: 900, fontSize: 18, color: '#fff' }}>{n.autor}</span>
                <span className="notranslate" translate="no" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: CINZA }}>({n.cit})</span>
              </div>
              <div style={{ ...mono(AZUL, 12.5), marginBottom: 4 }}>Interpretação</div>
              <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)', marginBottom: 12 }}><T t={n.interp} /></p>
              <div style={{ ...mono(VERDE, 12.5), marginBottom: 4 }}>Aplicação</div>
              <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)' }}><T t={n.aplic} /></p>
            </div>
          ))}
        </div>
      </details>
    </article>
  );
}

export const REFERENCIAS = [
  'BÍBLIA. Português. Bíblia Sagrada: Almeida Revista e Atualizada. 2. ed. Barueri: Sociedade Bíblica do Brasil, 1993.',
  'CALVIN, John. Commentary on the book of Psalms. Translated by James Anderson. Edinburgh: Calvin Translation Society, 1845–1849. 5 v.',
  'CALVIN, John. Commentaries on the first book of Moses called Genesis. Translated by John King. Edinburgh: Calvin Translation Society, 1847. 2 v.',
  'CALVIN, John. Commentary on the book of the prophet Isaiah. Translated by William Pringle. Edinburgh: Calvin Translation Society, 1850–1854. 4 v.',
  'ELLIGER, Karl; RUDOLPH, Wilhelm (ed.). Biblia Hebraica Stuttgartensia. 5. ed. Stuttgart: Deutsche Bibelgesellschaft, 1997.',
  'GESENIUS, Wilhelm; KAUTZSCH, Emil; COWLEY, A. E. Gesenius’ Hebrew grammar. 2. ed. Oxford: Clarendon Press, 1910.',
  'KOEHLER, Ludwig; BAUMGARTNER, Walter. The Hebrew and Aramaic lexicon of the Old Testament. Leiden: Brill, 1994–2000. 5 v.',
  'SPURGEON, Charles Haddon. The treasury of David. London: Passmore & Alabaster, 1869–1885. 7 v.',
  'WALTKE, Bruce K.; FREDRICKS, Cathi J. Genesis: a commentary. Grand Rapids: Zondervan, 2001.',
];

export const CSS_HEBRAICO_A01 = `
  .ha-btn { all: unset; box-sizing: border-box; cursor: pointer; padding: 10px 18px; border-radius: 12px; font-weight: 800; font-size: 16px; transition: background .2s, color .2s; }
  .ha-btn:focus-visible, .ha-tab:focus-visible, .ha-chave:focus-visible { outline: 2px solid ${OURO}; outline-offset: 3px; }
  .ha-btn:disabled { opacity: .35; cursor: default; }
  .ha-inter { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; direction: rtl; }
  .ha-inter > * { direction: ltr; }
  .ha-g3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 12px; }
  .ha-g4 { display: grid; grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)); gap: 10px; }
  .ha-cmp { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.3fr); gap: 16px; }
  .ha-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: thin; }
  .ha-tab, .ha-btn, .ha-chave { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  @media (max-width: 640px) {
    .ha-tabs { flex-wrap: wrap; overflow-x: visible; }
    .ha-tab { min-height: 44px; display: inline-flex; align-items: center; }
    .ha-btn { min-height: 44px; display: inline-flex; align-items: center; }
  }
  .ha-tab { all: unset; box-sizing: border-box; cursor: pointer; flex-shrink: 0; padding: 8px 14px; border-radius: 999px; font-weight: 800; font-size: 15px; white-space: nowrap; }
  .ha-chave { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 12px; padding: 8px 14px 8px 8px; border-radius: 999px; font-weight: 800; font-size: 15.5px; }
  .ha-orig { transition: filter .35s ease, opacity .35s ease; }
  .ha-apagado .ha-orig { filter: blur(7px) grayscale(1); opacity: .18; user-select: none; }
  .ha-nota summary { cursor: pointer; list-style: none; }
  .ha-nota summary::-webkit-details-marker { display: none; }
  .ha-nota[open] .ha-seta { transform: rotate(180deg); }
  @keyframes ha-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  .ha-caso { animation: ha-in .35s ease; }
  @media (prefers-reduced-motion: reduce) { .ha-caso { animation: none; } .ha-orig { transition: none; } }
  @media (max-width: 820px) { .ha-cmp { grid-template-columns: 1fr; } }
  @media (max-width: 560px) { .ha-inter { grid-template-columns: repeat(2, 1fr); } .ha-g4 { grid-template-columns: repeat(2, 1fr); } }
`;

/* ─── Página ─────────────────────────────────────────────────────────── */
export const TEMAS = [
  { ic: '✨', t: 'Verbo exclusivo de Deus' },
  { ic: '🧩', t: 'Prefixo, raiz e sufixo' },
  { ic: '🗣️', t: 'Um verbo que se ouve' },
  { ic: '🏃', t: 'Perseguição invertida' },
  { ic: '🔁', t: 'Repetição = superlativo' },
];

export default function HebraicoAula01Page() {
  const navigate = useNavigate();
  const [original, setOriginal] = useState(true);
  const [atual, setAtual] = useState(() => {
    const n = Number(new URLSearchParams(window.location.search).get('caso'));
    return n >= 1 && n <= CASOS.length ? n - 1 : 0;
  });
  const ir = (i: number) => { setAtual(i); document.getElementById('casos')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  return (
    <div className="sem-justificar" style={{ minHeight: '100vh', background: BG, color: 'rgba(255,255,255,0.92)' }}>
      <style>{CSS_HEBRAICO_A01}</style>
      <Navbar />

      {/* Abertura: por que estudar o original */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(100px,12vw,124px) clamp(16px,4vw,40px) 0' }}>
        <button className="ha-btn" onClick={() => navigate(VOLTAR)} style={{ fontSize: 15.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: OURO, padding: '8px 16px', borderRadius: 999, border: `1px solid ${OURO}45`, background: `${OURO}0d`, marginBottom: 28 }}>← Hebraico Bíblico</button>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {['Teologia Exegética', 'Hebraico · Nível 1', 'Aula 01', 'Texto: BHS'].map(t => (
            <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, padding: '5px 12px', borderRadius: 9, color: '#fff', background: `${OURO}16`, border: `1px solid ${OURO}40` }}>{t}</span>
          ))}
        </div>
        <VideoAula url={VIDEO_AULA} cor={OURO} titulo="Aula 01 · Por que estudar hebraico? Todos leem o mesmo versículo, nem todos ouvem o mesmo"
          ebook={{ href: '/ebooks/ebook-aula-01-hebraico.pdf', arquivo: 'ebook-aula-01-hebraico.pdf', capa: 'בָּרָא', info: 'PDF · 32 páginas · 8 MB · colorido' }}
          compartilhar={HEBRAICO_AULA_01} />

        <MotivosEstudo prefixo="mot-he" cor={OURO} trCor="#fcd34d" kicker="Antes dos exemplos"
          titulo="Por que estudar o hebraico bíblico, e não só as traduções?"
          intro=""
          motivos={MOTIVOS_HEBRAICO} equilibrio={EQUILIBRIO_HEBRAICO} />
      </div>

      {/* Cabeçalho */}
      <header style={{ position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${OURO}30`, background: `radial-gradient(ellipse 60% 90% at 15% 20%, ${OURO}1c, transparent 65%), linear-gradient(180deg, #050b1c, ${BG})` }}>
        <span aria-hidden lang="he" className="notranslate" style={{ position: 'absolute', left: '-1%', bottom: '-22%', fontFamily: 'var(--font-hebrew)', fontSize: 'clamp(150px,28vw,340px)', color: OURO, opacity: 0.06, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>עֵזֶר</span>
        <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto', padding: 'clamp(40px,6vw,64px) clamp(16px,4vw,40px) clamp(40px,6vw,64px)' }}>
          <h1 style={{ margin: '0 0 18px', fontSize: 'clamp(34px,5.6vw,62px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em', maxWidth: 900 }}>
            Todos leem o mesmo versículo.<br /><span style={{ color: OURO }}>Nem todos ouvem o mesmo.</span>
          </h1>
          <p style={{ ...txt, fontSize: 'clamp(19px,2.2vw,23px)', maxWidth: 820 }}>
            Cinco textos do Antigo Testamento mostram a diferença entre ler só a tradução e ler o hebraico. Em cada um, a tradução está certa, mas o original mostra <b style={{ color: '#fff' }}>o que a palavra carrega, de onde ela vem e com quem ela anda</b>.
          </p>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(40px,6vw,64px) clamp(16px,4vw,40px) 90px' }}>
        <GlosaProvider>
        <section id="casos" style={{ scrollMarginTop: 80, marginBottom: 'clamp(40px,6vw,56px)' }}>
          <div style={{ marginBottom: 22 }}>
            <div style={{ ...mono(OURO), marginBottom: 6 }}>Cinco textos, dois leitores</div>
            <h2 style={{ margin: 0, fontSize: 'clamp(28px,3.8vw,40px)', fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>O que cada um enxerga</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <button className="ha-chave" role="switch" aria-checked={original} onClick={() => setOriginal(o => !o)}
              style={{ color: original ? '#fff' : CINZA, background: original ? `${OURO}1a` : 'rgba(255,255,255,0.04)', border: `1px solid ${original ? OURO + '70' : 'rgba(255,255,255,0.15)'}` }}>
              <span aria-hidden style={{ position: 'relative', width: 46, height: 26, borderRadius: 999, background: original ? OURO : 'rgba(255,255,255,0.15)' }}>
                <span style={{ position: 'absolute', top: 3, left: original ? 23 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'left .2s' }} />
              </span>
              {original ? 'Com o original' : 'Só a tradução'}
            </button>
            <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)', color: 'rgba(230,238,255,0.72)', flex: '1 1 300px' }}>
              Use a chave para apagar o hebraico e sentir o que se perde. Cada caso traz a explicação em palavras simples, o fundamento exegético, uma série de infográficos e as notas dos comentaristas.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginBottom: 18, padding: '10px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span style={mono(CINZA, 12.5)}>Como ler cada palavra</span>
            <Pal t="עֵזֶר" lang="he" size={34} />
            <span style={{ fontSize: 15, color: 'rgba(230,238,255,0.85)', lineHeight: 1.6 }}>1ª linha: <b style={{ color: '#fff' }}>hebraico</b> (da direita para a esquerda) · 2ª linha: <b style={{ color: '#93c5fd' }}>transliteração</b> · 3ª linha: <b style={{ color: '#a7f3d0' }}>tradução em português (ARA)</b></span>
          </div>

          {/* Mapa da aula */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: 10, marginBottom: 22 }}>
            {CASOS.map((c, i) => {
              const cor = CORES[i];
              const on = i === atual;
              return (
                <button key={c.ref} className="ha-tab" onClick={() => setAtual(i)} aria-label={`Ir ao caso ${i + 1}: ${c.ref}`}
                  style={{ whiteSpace: 'normal', display: 'flex', flexDirection: 'column', gap: 6, padding: 14, borderRadius: 16, background: on ? `${cor}26` : 'rgba(255,255,255,0.03)', border: `1px solid ${on ? cor : cor + '40'}`, boxShadow: on ? `0 0 24px ${cor}35` : 'none' }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: cor }}>{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ fontSize: 20 }}>{TEMAS[i].ic}</span>
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>{TEMAS[i].t}</span>
                  <span style={mono(on ? cor : CINZA, 11.5)}>{c.ref}</span>
                </button>
              );
            })}
          </div>

          <CasoView key={atual} c={CASOS[atual]} i={atual} original={original} />

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 22 }}>
            <button className="ha-btn" disabled={atual === 0} onClick={() => ir(atual - 1)} style={{ color: OURO, border: `1px solid ${OURO}55` }}>← Anterior</button>
            <span style={{ alignSelf: 'center', fontFamily: 'var(--font-mono)', fontSize: 14, color: CINZA }}>{atual + 1} / {CASOS.length}</span>
            <button className="ha-btn" disabled={atual === CASOS.length - 1} onClick={() => ir(atual + 1)} style={{ color: '#0a0f1e', background: CORES[atual + 1] ?? OURO }}>Próximo caso →</button>
          </div>
        </section>
        </GlosaProvider>

        <details className="ha-nota" style={{ padding: 'clamp(16px,2.6vw,24px)', borderRadius: 22, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <summary style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={mono(OURO)}>Referências</span>
            <span style={{ fontSize: 16, color: 'rgba(230,238,255,0.75)' }}>Obras citadas nas notas (ABNT NBR 6023)</span>
            <span className="ha-seta" aria-hidden style={{ marginLeft: 'auto', color: OURO, transition: 'transform .2s' }}>▾</span>
          </summary>
          <ul className="notranslate" translate="no" style={{ margin: '14px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {REFERENCIAS.map(r => (
              <li key={r} style={{ fontSize: 'clamp(15px,1.7vw,16.5px)', lineHeight: 1.65, color: 'rgba(230,238,255,0.86)', paddingLeft: 14, borderLeft: `2px solid ${OURO}40`, overflowWrap: 'anywhere' }}>{r}</li>
            ))}
          </ul>
        </details>

        <NotasRodape prefixo="mot-he" cor={OURO} notas={NOTAS_HEBRAICO} />

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
          <button className="ha-btn" onClick={() => navigate(VOLTAR)} style={{ color: OURO, border: `1px solid ${OURO}55` }}>← Todas as aulas</button>
          <span style={{ fontWeight: 800, fontSize: 16, padding: '10px 18px', borderRadius: 12, color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.15)' }}>Próxima aula: Alfabeto e escrita · em breve</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
