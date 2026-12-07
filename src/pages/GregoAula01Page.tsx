import { useState, type CSSProperties, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VideoAula from '../components/VideoAula';
import { CSS_GRAFICOS, MapaFerramentas, InfograficoCaso } from '../components/GregoAula01Graficos';
import { Pal, TextoOriginal, Explica, GlosaProvider } from '../components/OriginalKit';
import MotivosEstudo, { NotasRodape, MOTIVOS_GREGO, EQUILIBRIO_GREGO, NOTAS_GREGO } from '../components/MotivosEstudo';

/* Grego Bíblico · Nível 1 · Aula 01 — Por que estudar grego?
   Toda palavra grega aparece com a transliteração logo abaixo (OriginalKit).
   Cada caso traz explicação em palavras simples e o fundamento exegético. */

const BG = '#060d1f';
const AZUL = '#60a5fa';
const OURO = '#fbbf24';
const VERDE = '#34d399';
const CINZA = '#94a3b8';
const VOLTAR = '/teologia/area/exegetica?trilha=grego';
/** Link da videoaula no YouTube (watch?v=…, youtu.be/… ou só o ID). Vazio = “Em breve”. */
const VIDEO_AULA = 'https://youtu.be/UKtVBakdw_Y';
/** Uma cor de destaque para cada caso (01 a 05) e quantos infográficos cada um tem. */
export const INFOS_POR_CASO = [3, 3, 2, 3, 2];
export const CORES = ['#60a5fa', '#34d399', '#c084fc', '#22d3ee', '#fbbf24'];

/* Texto em português com grego em linha (transliteração abaixo). */
const T = ({ t }: { t: string }) => <TextoOriginal t={t} trCor="#93c5fd" />;

function Sup({ n }: { n: number }) {
  const abrir = () => {
    const el = document.getElementById(`nota-${n}`);
    const d = el?.closest('details');
    if (d) d.open = true;
  };
  return <sup><a href={`#nota-${n}`} onClick={abrir} style={{ color: OURO, fontWeight: 800, textDecoration: 'none', marginLeft: 2 }}>{n}</a></sup>;
}

const txt: CSSProperties = { margin: 0, fontSize: 'clamp(17px,1.9vw,19.5px)', lineHeight: 1.75, color: 'rgba(230,238,255,0.9)' };
const mono = (c: string): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c });

/* ─── Conteúdo ───────────────────────────────────────────────────────── */
export interface Nota { autor: string; cit: string; interp: string; aplic: string }
export interface Caso {
  ref: string; he?: boolean;
  traducao: string; impressao: string;
  original: string; translit: string; explic: string;
  diferenca: string; simples: string; notas: [Nota, Nota];
}

export const CASOS: Caso[] = [
  {
    ref: 'João 1.1',
    traducao: '“No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.”',
    impressao: '“Verbo” ou “Palavra”: parece questão de gosto do tradutor.',
    original: 'καὶ θεὸς ἦν ὁ λόγος', translit: 'kai theós ên ho lógos',
    explic: 'Além do rico sentido de λόγος, a gramática fala: θεός vem antes do verbo e sem artigo, e o artigo de ὁ λόγος marca o sujeito. O Logos é plenamente Deus e, ao mesmo tempo, distinto do Pai (πρὸς τὸν θεόν).',
    diferenca: 'Quem lê o grego responde com segurança tanto a quem diz “era um deus” quanto a quem diz que o Filho é o próprio Pai.',
    simples: 'João não diz que Jesus é “um deus”, nem que ele é o próprio Pai. Ele diz duas coisas ao mesmo tempo: Jesus tem a mesma natureza de Deus e está junto do Pai. São duas pessoas e um só Deus. A ordem das palavras e o pequeno artigo “o” bastam para mostrar isso.',
    notas: [
      { autor: 'Carson', cit: 'CARSON, 1991; COLWELL, 1933; HARNER, 1973', interp: 'Carson mostra que θεός sem artigo e anteposto é predicativo: não é “um deus” nem identifica o Logos com o Pai. A ordem das palavras destaca a natureza divina do Logos, enquanto πρὸς τὸν θεόν preserva a distinção de pessoas.', aplic: 'O evangelho começa afirmando quem Jesus é. Toda fé e toda pregação sobre Cristo precisam partir de sua divindade plena.' },
      { autor: 'Calvino', cit: 'CALVIN, 1847', interp: 'Calvino lê o versículo como resposta antecipada a dois erros: o de Ário, que negava a eternidade e a divindade do Filho, e o de Sabélio, que confundia o Filho com o Pai. O Verbo é eterno, é Deus e é pessoa distinta.', aplic: 'Ler bem o texto é uma forma de guardar a igreja de heresias antigas que continuam reaparecendo.' },
    ],
  },
  {
    ref: 'Mateus 28.19',
    traducao: '“Ide, portanto, fazei discípulos de todas as nações.”',
    impressao: 'A ordem é ir. Missão é atravessar fronteiras.',
    original: 'πορευθέντες οὖν μαθητεύσατε πάντα τὰ ἔθνη', translit: 'poreuthéntes oun mathêteúsate pánta ta éthnê',
    explic: 'O único imperativo é μαθητεύσατε, “fazei discípulos”. πορευθέντες é particípio de circunstância concomitante: participa da força da ordem (“ide e fazei”), mas o alvo da frase é o discipulado.',
    diferenca: 'Ir é necessário, mas não é o fim. A missão só se cumpre quando há discípulos batizados e ensinados a obedecer.',
    simples: 'Jesus deu uma ordem principal: fazer discípulos. “Ir”, “batizar” e “ensinar” mostram o caminho para cumprir essa ordem. Quem viaja, mas não forma discípulos, ainda não terminou a tarefa; quem quer discípulos, mas nunca sai do lugar, também não.',
    notas: [
      { autor: 'Wallace', cit: 'WALLACE, 1996', interp: 'Wallace mostra que, nesse padrão (particípio aoristo antes de um imperativo aoristo), o particípio funciona como circunstância concomitante e recebe força imperativa. Por isso “ide” não deve ser reduzido a “enquanto estiverem indo”.', aplic: 'O grego impede dois extremos: desprezar o “ide” e reduzir a missão ao deslocamento.' },
      { autor: 'Carson', cit: 'CARSON, 1984', interp: 'Carson destaca que o centro da comissão é fazer discípulos, e que batizar e ensinar descrevem como isso acontece. A ordem alcança “todas as nações”, judeus e gentios.', aplic: 'Uma igreja mede sua obediência à Grande Comissão pelos discípulos formados, não só pelas viagens ou eventos realizados.' },
    ],
  },
  {
    ref: 'João 21.15–17',
    traducao: '“Simão, filho de João, tu me amas?… Sim, Senhor, tu sabes que te amo.”',
    impressao: 'Jesus repete a mesma pergunta três vezes, com as mesmas palavras.',
    original: 'ἀγαπᾷς με…; σὺ οἶδας ὅτι φιλῶ σε', translit: 'agapás me…? sy oídas hóti philô se',
    explic: 'Jesus pergunta duas vezes com ἀγαπάω; Pedro responde com φιλέω. Na terceira vez Jesus adota a palavra de Pedro: φιλεῖς με;',
    diferenca: 'Estudiosos discutem se a troca é de sentido ou de estilo. Só quem vê o grego sabe que existe algo a discutir.',
    simples: 'Pedro tinha negado Jesus três vezes. Agora Jesus pergunta três vezes se Pedro o ama e, a cada resposta, devolve a ele a tarefa de cuidar das ovelhas. A troca de verbos chama a atenção, mas o centro da cena é o perdão e o novo chamado.',
    notas: [
      { autor: 'Carson', cit: 'CARSON, 1991', interp: 'Carson conclui que, no Evangelho de João, ἀγαπάω e φιλέω são usados de modo intercambiável, e que a troca aqui é sobretudo estilística. O peso da cena está na pergunta repetida três vezes, que lembra as três negações.', aplic: 'Mesmo quando a conclusão é “não há diferença de sentido”, só o grego permite chegar a ela com honestidade.' },
      { autor: 'Calvino', cit: 'CALVIN, 1847', interp: 'Calvino vê na tripla pergunta a restauração pública de Pedro depois da tripla negação, e no “apascenta” a confirmação de seu ofício.', aplic: 'Ninguém apascenta bem o rebanho se não amar a Cristo. O amor ao Senhor é o requisito primeiro do pastor e de todo servo na igreja.' },
    ],
  },
  {
    ref: 'Romanos 12.2',
    traducao: '“Não vos conformeis com este século, mas transformai-vos.”',
    impressao: 'Preciso me esforçar mais para mudar.',
    original: 'μὴ συσχηματίζεσθε… ἀλλὰ μεταμορφοῦσθε', translit: 'mê syschêmatízesthe… allá metamorphoústhe',
    explic: 'É o verbo da transfiguração de Jesus (Mt 17.2), de onde vem “metamorfose”. Presente, ação contínua, e voz passiva: “deixai-vos transformar”.',
    diferenca: 'A santificação não é autoajuda: é uma transformação profunda e contínua que Deus opera em nós, e à qual somos chamados a nos render.',
    simples: 'Paulo não diz: “esforce-se sozinho para mudar”. Ele diz: “deixe-se transformar”. Quem muda o crente por dentro é Deus, aos poucos e todos os dias, como uma lagarta que vira borboleta. O crente obedece se entregando a essa obra.',
    notas: [
      { autor: 'Murray', cit: 'MURRAY, 1965', interp: 'Murray entende a transformação como a santificação progressiva do crente: uma mudança interior e contínua, cuja fonte é a renovação da mente operada pelo Espírito, em contraste com a conformidade exterior a esta era.', aplic: 'O crente não se molda ao mundo por fora; é refeito por dentro, e essa obra continua ao longo de toda a vida.' },
      { autor: 'Moo', cit: 'MOO, 1996', interp: 'Moo destaca a tensão do imperativo passivo: a transformação é obra de Deus, mas o crente recebe a ordem de se submeter a ela. Os presentes apontam para um processo, não para um evento único.', aplic: 'Graça e responsabilidade andam juntas: Deus transforma, e nós buscamos os meios pelos quais ele renova a mente, como a Palavra, a oração e a igreja.' },
    ],
  },
  {
    ref: 'João 3.16',
    traducao: '“Porque Deus amou ao mundo de tal maneira…”',
    impressao: 'Deus amou muito, muito mesmo.',
    original: 'Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'hoútôs gar êgápêsen ho theós ton kósmon',
    explic: 'οὕτως significa basicamente “assim”, “desta maneira”: aponta para o modo do amor, explicado na oração seguinte, o Filho dado. O versículo anterior fala da serpente levantada no deserto (Jo 3.14).',
    diferenca: 'O versículo mostra a forma do amor de Deus: o Filho dado e levantado na cruz. A intensidade está implícita; o modo está escrito.',
    simples: 'O versículo não mede só o tamanho do amor de Deus; ele mostra o jeito como Deus amou: dando o seu Filho, levantado na cruz como a serpente foi levantada no deserto. O amor de Deus tem forma, data e lugar.',
    notas: [
      { autor: 'BDAG', cit: 'BAUER et al., 2000', interp: 'O léxico registra como sentido básico de οὕτως “deste modo, assim”, referindo-se ao que vem antes ou depois. Em Jo 3.16 o “assim” se explica pela oração com ὥστε: “que deu o seu Filho unigênito”.', aplic: 'Quem prega o versículo pode mostrar não só que Deus ama, mas como esse amor se revelou na história.' },
      { autor: 'Calvino', cit: 'CALVIN, 1847', interp: 'Calvino afirma que a primeira causa da salvação é o amor gratuito de Deus, que esse amor se manifesta no Filho entregue, e que a fé é o meio pelo qual o recebemos. O termo “mundo” mostra que Deus convida a todos sem distinção.', aplic: 'A segurança do crente não está na força da própria fé, mas no amor de Deus revelado no Filho, que a fé apenas recebe.' },
    ],
  },
];


/* Texto completo (NA28 / BHS) e palavras-chave destacadas em cada caso. */
export const TEXTO: Record<string, { completo: string; destaques: string[] }> = {
  'João 1.1': { completo: 'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.', destaques: ['θεὸς', 'ὁ', 'λόγος', 'λόγος,', 'λόγος.'] },
  'Mateus 28.19': { completo: 'πορευθέντες οὖν μαθητεύσατε πάντα τὰ ἔθνη, βαπτίζοντες αὐτοὺς εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος,', destaques: ['μαθητεύσατε', 'πορευθέντες', 'βαπτίζοντες'] },
  'João 21.15–17': { completo: 'Σίμων Ἰωάννου, ἀγαπᾷς με πλέον τούτων; λέγει αὐτῷ· Ναί, κύριε, σὺ οἶδας ὅτι φιλῶ σε. (v. 15)', destaques: ['ἀγαπᾷς', 'φιλῶ'] },
  'Romanos 12.2': { completo: 'καὶ μὴ συσχηματίζεσθε τῷ αἰῶνι τούτῳ, ἀλλὰ μεταμορφοῦσθε τῇ ἀνακαινώσει τοῦ νοός,', destaques: ['συσχηματίζεσθε', 'μεταμορφοῦσθε'] },
  'João 3.16': { completo: 'Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν,', destaques: ['Οὕτως', 'ὥστε'] },
};

export const REFERENCIAS = [
  'BAUER, Walter; DANKER, Frederick William; ARNDT, William F.; GINGRICH, F. Wilbur. A Greek-English lexicon of the New Testament and other early Christian literature. 3. ed. Chicago: University of Chicago Press, 2000.',
  'BÍBLIA. Português. Bíblia Sagrada: Almeida Revista e Atualizada. 2. ed. Barueri: Sociedade Bíblica do Brasil, 1993.',
  'CALVIN, John. Commentary on the Gospel according to John. Translated by William Pringle. Edinburgh: Calvin Translation Society, 1847. 2 v.',
  'CARSON, D. A. Matthew. In: GAEBELEIN, Frank E. (ed.). The Expositor’s Bible Commentary. Grand Rapids: Zondervan, 1984. v. 8.',
  'CARSON, D. A. The Gospel according to John. Leicester: Inter-Varsity Press; Grand Rapids: Eerdmans, 1991. (The Pillar New Testament Commentary).',
  'COLWELL, Ernest Cadman. A definite rule for the use of the article in the Greek New Testament. Journal of Biblical Literature, v. 52, n. 1, p. 12-21, 1933.',
  'HARNER, Philip B. Qualitative anarthrous predicate nouns: Mark 15:39 and John 1:1. Journal of Biblical Literature, v. 92, n. 1, p. 75-87, 1973.',
  'MOO, Douglas J. The Epistle to the Romans. Grand Rapids: Eerdmans, 1996. (The New International Commentary on the New Testament).',
  'MURRAY, John. The Epistle to the Romans. Grand Rapids: Eerdmans, 1959–1965. 2 v. (The New International Commentary on the New Testament).',
  'NESTLE, Eberhard; ALAND, Barbara; ALAND, Kurt et al. Novum Testamentum Graece. 28. ed. Stuttgart: Deutsche Bibelgesellschaft, 2012.',
  'WALLACE, Daniel B. Greek grammar beyond the basics: an exegetical syntax of the New Testament. Grand Rapids: Zondervan, 1996.',
];

/* ─── Estilos ────────────────────────────────────────────────────────── */
const CSS = `
  .ga-duo { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.35fr); gap: 16px; }
  .ga-cmp { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.25fr); gap: 16px; }
  .ga-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: thin; }
  .ga-tab, .ga-btn, .ga-chave { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  @media (max-width: 640px) {
    .ga-tabs { flex-wrap: wrap; overflow-x: visible; }
    .ga-tab { min-height: 44px; display: inline-flex; align-items: center; }
    .ga-btn { min-height: 44px; display: inline-flex; align-items: center; }
  }
  .ga-tab { all: unset; box-sizing: border-box; cursor: pointer; flex-shrink: 0; padding: 8px 14px; border-radius: 999px; font-weight: 800; font-size: 15px; white-space: nowrap; transition: background .2s, color .2s, border-color .2s; }
  .ga-tab:focus-visible, .ga-btn:focus-visible, .ga-chave:focus-visible { outline: 2px solid ${AZUL}; outline-offset: 3px; }
  .ga-btn { all: unset; box-sizing: border-box; cursor: pointer; padding: 10px 18px; border-radius: 12px; font-weight: 800; font-size: 16px; }
  .ga-btn:disabled { opacity: .35; cursor: default; }
  .ga-chave { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 12px; padding: 8px 14px 8px 8px; border-radius: 999px; font-weight: 800; font-size: 15.5px; }
  .ga-orig { transition: filter .35s ease, opacity .35s ease; }
  .ga-apagado .ga-orig { filter: blur(7px) grayscale(1); opacity: .18; user-select: none; }
  .ga-nota summary { cursor: pointer; list-style: none; }
  .ga-nota summary::-webkit-details-marker { display: none; }
  .ga-nota[open] .ga-seta { transform: rotate(180deg); }
  @keyframes ga-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  .ga-caso { animation: ga-in .35s ease; }
  @media (prefers-reduced-motion: reduce) { .ga-caso { animation: none; } .ga-orig { transition: none; } }
  @media (max-width: 820px) { .ga-duo, .ga-cmp { grid-template-columns: 1fr; } }
`;

/* ─── Blocos ─────────────────────────────────────────────────────────── */
function Painel({ cor, rotulo, apagado, children, orig }: { cor: string; rotulo: string; apagado?: boolean; children: ReactNode; orig?: boolean }) {
  return (
    <div className={orig ? 'ga-orig-wrap' : undefined} style={{ position: 'relative', padding: 'clamp(18px,2.6vw,26px)', borderRadius: 20, background: orig ? `linear-gradient(150deg, ${cor}1f, rgba(8,14,34,0.96) 65%)` : 'rgba(255,255,255,0.03)', border: `1px solid ${orig ? cor + '55' : 'rgba(255,255,255,0.10)'}`, minWidth: 0 }}>
      <div style={{ ...mono(cor), marginBottom: 14 }}>{rotulo}</div>
      <div className={orig ? 'ga-orig' : undefined}>{children}</div>
      {orig && apagado && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14.5, fontWeight: 700, color: CINZA, padding: '8px 14px', borderRadius: 10, background: 'rgba(6,13,31,0.85)', border: '1px solid rgba(255,255,255,0.12)' }}>🔒 Original apagado · você só vê a ponte</span>
        </div>
      )}
    </div>
  );
}

function Chave({ ligada, onTroca }: { ligada: boolean; onTroca: () => void }) {
  return (
    <button className="ga-chave" role="switch" aria-checked={ligada} onClick={onTroca}
      style={{ color: ligada ? '#fff' : CINZA, background: ligada ? `${AZUL}1a` : 'rgba(255,255,255,0.04)', border: `1px solid ${ligada ? AZUL + '70' : 'rgba(255,255,255,0.15)'}` }}>
      <span aria-hidden style={{ position: 'relative', width: 46, height: 26, borderRadius: 999, background: ligada ? AZUL : 'rgba(255,255,255,0.15)', transition: 'background .2s' }}>
        <span style={{ position: 'absolute', top: 3, left: ligada ? 23 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'left .2s' }} />
      </span>
      {ligada ? 'Com o original' : 'Só a tradução'}
    </button>
  );
}

function CasoView({ c, i, original }: { c: Caso; i: number; original: boolean }) {
  const cor = CORES[i] ?? AZUL;
  const n1 = i * 2 + 1, n2 = i * 2 + 2;
  return (
    <article key={i} className={`ga-caso${original ? '' : ' ga-apagado'}`}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap', marginBottom: 16 }}>
        <h3 style={{ margin: 0, fontSize: 'clamp(26px,3.4vw,36px)', fontWeight: 900, color: '#fff' }}>{c.ref}</h3>
        <span style={mono(cor)}>Caso {String(i + 1).padStart(2, '0')} de {String(CASOS.length).padStart(2, '0')} · {INFOS_POR_CASO[i]} infográficos</span>
      </div>

      <div className="ga-cmp">
        <Painel cor={CINZA} rotulo="Quem lê só a tradução">
          <p style={{ ...txt, fontSize: 'clamp(19px,2.2vw,22px)', color: '#fff', fontStyle: 'italic', marginBottom: 16 }}>{c.traducao}</p>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.04)' }}>
            <span aria-hidden style={{ fontSize: 18 }}>💭</span>
            <p style={{ ...txt, fontSize: 'clamp(16px,1.8vw,18px)', color: CINZA }}>{c.impressao}</p>
          </div>
        </Painel>

        <Painel cor={cor} rotulo="Quem lê o original" orig apagado={!original}>
          <span style={{ position: 'absolute', top: 'clamp(16px,2.4vw,24px)', right: 'clamp(16px,2.4vw,24px)', fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.08em', padding: '3px 9px', borderRadius: 7, color: '#0a0f1e', background: cor }}>{c.he ? 'BHS' : 'NA28'}</span>
          <div style={{ margin: '6px 0 16px' }}>
            <Pal t={c.original} size="clamp(34px,4.6vw,46px)" destaques={TEXTO[c.ref]?.destaques ?? []} corDestaque={cor} />
          </div>
          {TEXTO[c.ref] && (
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.3)', border: `1px solid ${cor}25` }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: CINZA, marginBottom: 8 }}>Versículo completo · Nestle-Aland 28</div>
              <Pal t={TEXTO[c.ref].completo} size="clamp(22px,2.6vw,26px)" destaques={TEXTO[c.ref].destaques} corDestaque={cor} cor="rgba(240,245,255,0.92)" />
            </div>
          )}
        </Painel>
      </div>

      <Explica simples={c.simples} fundamento={<><T t={c.explic} /><Sup n={n1} /></>} />

      <div className="ga-orig"><InfograficoCaso i={i} /></div>

      <div style={{ marginTop: 16, padding: 'clamp(16px,2.4vw,22px)', borderRadius: 18, background: `linear-gradient(120deg, ${VERDE}1c, rgba(8,14,34,0.9) 70%)`, borderLeft: `5px solid ${VERDE}` }}>
        <div style={{ ...mono(VERDE), marginBottom: 8 }}>A diferença</div>
        <p style={{ ...txt, fontSize: 'clamp(18px,2.1vw,21px)', color: '#fff', fontWeight: 600 }}>{c.diferenca}<Sup n={n2} /></p>
      </div>

      <details className="ga-nota" style={{ marginTop: 16, borderRadius: 18, border: `1px solid ${OURO}30`, background: 'rgba(0,0,0,0.25)' }}>
        <summary style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px' }}>
          <span style={mono(OURO)}>Notas · comentaristas</span>
          <span style={{ fontSize: 15.5, color: 'rgba(230,238,255,0.7)' }}>{c.notas.map(n => n.autor).join(' · ')}</span>
          <span className="ga-seta" aria-hidden style={{ marginLeft: 'auto', color: OURO, transition: 'transform .2s' }}>▾</span>
        </summary>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 14, padding: '0 18px 18px' }}>
          {c.notas.map((n, k) => (
            <div key={k} id={`nota-${i * 2 + k + 1}`} style={{ scrollMarginTop: 100, padding: '14px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', marginBottom: 10, flexWrap: 'wrap' }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#0a0f1e', background: OURO }}>{i * 2 + k + 1}</span>
                <span style={{ fontWeight: 900, fontSize: 18, color: '#fff' }}>{n.autor}</span>
                <span className="notranslate" translate="no" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: CINZA }}>({n.cit})</span>
              </div>
              <div style={{ ...mono(AZUL), fontSize: 12.5, marginBottom: 4 }}>Interpretação</div>
              <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)', marginBottom: 12 }}><T t={n.interp} /></p>
              <div style={{ ...mono(VERDE), fontSize: 12.5, marginBottom: 4 }}>Aplicação</div>
              <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)' }}><T t={n.aplic} /></p>
            </div>
          ))}
        </div>
      </details>
    </article>
  );
}

function Titulo({ cor, kicker, children }: { cor: string; kicker: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ ...mono(cor), marginBottom: 8 }}>{kicker}</div>
      <h2 style={{ margin: 0, fontSize: 'clamp(28px,3.8vw,40px)', fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>{children}</h2>
    </div>
  );
}

/* ─── Página ─────────────────────────────────────────────────────────── */
export default function GregoAula01Page() {
  const navigate = useNavigate();
  const [atual, setAtual] = useState(() => {
    const n = Number(new URLSearchParams(window.location.search).get('caso'));
    return n >= 1 && n <= CASOS.length ? n - 1 : 0;
  });
  const [original, setOriginal] = useState(true);
  const ir = (i: number) => {
    setAtual(i);
    document.getElementById('casos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="sem-justificar" style={{ minHeight: '100vh', background: BG, color: 'rgba(255,255,255,0.92)' }}>
      <style>{CSS + CSS_GRAFICOS}</style>
      <Navbar />

      {/* Abertura: por que estudar o original */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(100px,12vw,124px) clamp(16px,4vw,40px) 0' }}>
        <button onClick={() => navigate(VOLTAR)} style={{ all: 'unset', cursor: 'pointer', fontSize: 15.5, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: AZUL, padding: '8px 16px', borderRadius: 999, border: `1px solid ${AZUL}45`, background: `${AZUL}0d`, marginBottom: 28, display: 'inline-block' }}>← Grego Bíblico</button>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {['Teologia Exegética', 'Grego · Nível 1', 'Aula 01'].map(t => (
            <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, padding: '5px 12px', borderRadius: 9, color: '#fff', background: `${AZUL}16`, border: `1px solid ${AZUL}40` }}>{t}</span>
          ))}
        </div>
        <VideoAula url={VIDEO_AULA} cor={AZUL} titulo="Aula 01 · Por que estudar grego? Todos leem o mesmo versículo, nem todos enxergam o mesmo"
          ebook={{ href: '/ebooks/ebook-aula-01-grego.pdf', arquivo: 'ebook-aula-01-grego.pdf', capa: 'λόγος', info: 'PDF · 32 páginas · 8 MB · colorido' }} />

        <MotivosEstudo prefixo="mot-gr" cor={AZUL} trCor="#93c5fd" kicker="Antes dos exemplos"
          titulo="Por que estudar o grego bíblico, e não só as traduções?"
          intro=""
          motivos={MOTIVOS_GREGO} equilibrio={EQUILIBRIO_GREGO} />
      </div>

      {/* Cabeçalho */}
      <header style={{ position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${AZUL}30`, background: `radial-gradient(ellipse 60% 90% at 85% 20%, ${AZUL}22, transparent 65%), linear-gradient(180deg, #050b1c, ${BG})` }}>
        <span aria-hidden lang="grc" className="notranslate" style={{ position: 'absolute', right: '-2%', bottom: '-18%', fontFamily: 'var(--font-garamond)', fontSize: 'clamp(140px,26vw,320px)', color: AZUL, opacity: 0.06, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>λόγος</span>
        <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto', padding: 'clamp(40px,6vw,64px) clamp(16px,4vw,40px) clamp(40px,6vw,64px)' }}>
          <h1 style={{ margin: '0 0 18px', fontSize: 'clamp(34px,5.6vw,62px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em', maxWidth: 900 }}>
            Todos leem o mesmo versículo.<br /><span style={{ color: AZUL }}>Nem todos enxergam o mesmo.</span>
          </h1>
          <p style={{ ...txt, fontSize: 'clamp(19px,2.2vw,23px)', maxWidth: 820 }}>
            Duas pessoas abrem João 1.1. Uma lê a tradução e vê uma palavra. A outra lê o grego e vê um território inteiro. A diferença entre elas não é inteligência. <b style={{ color: '#fff' }}>É saber onde olhar.</b>
          </p>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(40px,6vw,64px) clamp(16px,4vw,40px) 90px' }}>
        {/* Casos */}
        <GlosaProvider>
        <section id="casos" style={{ scrollMarginTop: 80, marginBottom: 'clamp(56px,8vw,80px)' }}>
          <Titulo cor={AZUL} kicker="Cinco versículos, dois leitores">O que cada um enxerga</Titulo>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <Chave ligada={original} onTroca={() => setOriginal(o => !o)} />
            <p style={{ ...txt, fontSize: 'clamp(15.5px,1.7vw,17px)', color: 'rgba(230,238,255,0.72)', flex: '1 1 300px' }}>
              Use a chave para apagar o grego e sentir o que se perde. Cada caso traz a explicação em palavras simples, o fundamento exegético, uma série de infográficos e as notas dos comentaristas reformados.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginBottom: 18, padding: '10px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: CINZA }}>Como ler cada palavra</span>
            <Pal t="λόγος" size={30} />
            <span style={{ fontSize: 15, color: 'rgba(230,238,255,0.85)', lineHeight: 1.6 }}>1ª linha: <b style={{ color: '#fff' }}>grego</b> · 2ª linha: <b style={{ color: '#93c5fd' }}>transliteração</b> · 3ª linha: <b style={{ color: '#a7f3d0' }}>tradução em português (ARA)</b></span>
          </div>

          <div style={{ marginBottom: 24 }}><MapaFerramentas refs={CASOS.map(c => c.ref)} atual={atual} onIr={setAtual} /></div>

          <div className="ga-tabs" role="tablist" aria-label="Casos" style={{ marginBottom: 24 }}>
            {CASOS.map((c, i) => {
              const on = i === atual;
              const cor = CORES[i] ?? AZUL;
              return (
                <button key={c.ref} role="tab" aria-selected={on} className="ga-tab" onClick={() => setAtual(i)}
                  style={{ color: on ? '#0a0f1e' : '#fff', background: on ? cor : 'rgba(255,255,255,0.04)', border: `1px solid ${on ? cor : 'rgba(255,255,255,0.14)'}` }}>
                  <span style={{ fontFamily: 'var(--font-mono)', opacity: 0.7, marginRight: 6 }}>{String(i + 1).padStart(2, '0')}</span>{c.ref}
                </button>
              );
            })}
          </div>

          <CasoView key={atual} c={CASOS[atual]} i={atual} original={original} />

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 22 }}>
            <button className="ga-btn" disabled={atual === 0} onClick={() => ir(atual - 1)} style={{ color: AZUL, border: `1px solid ${AZUL}55` }}>← Anterior</button>
            <span style={{ alignSelf: 'center', fontFamily: 'var(--font-mono)', fontSize: 14, color: CINZA }}>{atual + 1} / {CASOS.length}</span>
            <button className="ga-btn" disabled={atual === CASOS.length - 1} onClick={() => ir(atual + 1)} style={{ color: '#0a0f1e', background: AZUL }}>Próximo caso →</button>
          </div>
        </section>
        </GlosaProvider>

        {/* Referências */}
        <details id="referencias" className="ga-nota" style={{ padding: 'clamp(16px,2.6vw,24px)', borderRadius: 22, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <summary style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={mono(OURO)}>Referências</span>
            <span style={{ fontSize: 16, color: 'rgba(230,238,255,0.75)' }}>Obras citadas nas notas (ABNT NBR 6023)</span>
            <span className="ga-seta" aria-hidden style={{ marginLeft: 'auto', color: OURO, transition: 'transform .2s' }}>▾</span>
          </summary>
          <div style={{ height: 14 }} />
          <ul className="notranslate" translate="no" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {REFERENCIAS.map(r => (
              <li key={r} style={{ fontSize: 'clamp(15px,1.7vw,16.5px)', lineHeight: 1.65, color: 'rgba(230,238,255,0.86)', paddingLeft: 14, borderLeft: `2px solid ${OURO}40`, overflowWrap: 'anywhere' }}>{r}</li>
            ))}
          </ul>
        </details>

        <NotasRodape prefixo="mot-gr" cor={AZUL} notas={NOTAS_GREGO} />

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
          <button className="ga-btn" onClick={() => navigate(VOLTAR)} style={{ color: AZUL, border: `1px solid ${AZUL}55` }}>← Todas as aulas</button>
          <span style={{ fontWeight: 800, fontSize: 16, padding: '10px 18px', borderRadius: 12, color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.15)' }}>
            Próxima aula: <Pal t="λόγος" size="1.2em" cor={AZUL} trCor={AZUL} />, toda tradução é uma escolha · em breve
          </span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
