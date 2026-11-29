import type { CSSProperties } from 'react';
import { TextoOriginal } from './OriginalKit';

/* Bloco “Por que estudar o original?” do início das aulas 01 de grego e hebraico:
   cartões didáticos com chamadas de nota (¹²³) e notas de rodapé com referencial teórico (ABNT). */

export interface Motivo { ic: string; t: string; d: string; n: number[]; c: string }

const mono = (c: string, size = 12.5): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: size, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c });

function Chamadas({ ns, prefixo, cor }: { ns: number[]; prefixo: string; cor: string }) {
  return (
    <sup style={{ marginLeft: 2 }}>
      {ns.map((n, i) => (
        <a key={n} href={`#${prefixo}-${n}`} style={{ color: cor, fontWeight: 800, textDecoration: 'none' }}>{n}{i < ns.length - 1 ? ',' : ''}</a>
      ))}
    </sup>
  );
}

export default function MotivosEstudo({ prefixo, cor, trCor, kicker, titulo, intro, motivos, equilibrio }: {
  prefixo: string; cor: string; trCor: string; kicker: string; titulo: string; intro: string;
  motivos: Motivo[]; equilibrio: { t: string; n: number[] };
}) {
  return (
    <section id={`${prefixo}-motivos`} style={{ marginBottom: 'clamp(48px,7vw,72px)' }}>
      <div style={{ ...mono(cor, 13.5), marginBottom: 6 }}>{kicker}</div>
      <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(28px,3.8vw,40px)', fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>{titulo}</h2>
      <p style={{ margin: '0 0 22px', fontSize: 'clamp(17px,1.9vw,19.5px)', lineHeight: 1.75, color: 'rgba(230,238,255,0.9)', maxWidth: 900 }}><TextoOriginal t={intro} trCor={trCor} /></p>

      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 14 }}>
        {motivos.map((m, i) => (
          <li key={m.t} style={{ position: 'relative', padding: '18px 18px 16px', borderRadius: 20, background: `linear-gradient(155deg, ${m.c}22, rgba(8,14,34,0.95) 60%)`, border: `1px solid ${m.c}55`, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ width: 46, height: 46, borderRadius: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, background: `${m.c}26`, border: `1px solid ${m.c}70` }}>{m.ic}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: m.c }}>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div style={{ fontSize: 'clamp(18px,2vw,20px)', fontWeight: 900, color: '#fff', lineHeight: 1.3 }}>{m.t}</div>
            <p style={{ margin: 0, fontSize: 'clamp(15.5px,1.7vw,17px)', lineHeight: 1.7, color: 'rgba(230,238,255,0.88)' }}>
              <TextoOriginal t={m.d} trCor={m.c} /><Chamadas ns={m.n} prefixo={prefixo} cor={m.c} />
            </p>
          </li>
        ))}
      </ol>

      <div style={{ marginTop: 16, padding: '16px 18px', borderRadius: 18, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.4)', display: 'flex', gap: 12 }}>
        <span aria-hidden style={{ fontSize: 24 }}>⚖️</span>
        <p style={{ margin: 0, fontSize: 'clamp(16px,1.8vw,18px)', lineHeight: 1.7, color: 'rgba(230,238,255,0.92)' }}>
          <b style={{ color: '#34d399' }}>Um equilíbrio necessário: </b><TextoOriginal t={equilibrio.t} trCor="#34d399" /><Chamadas ns={equilibrio.n} prefixo={prefixo} cor="#34d399" />
        </p>
      </div>

      <p style={{ margin: '12px 0 0', fontSize: 14.5, color: 'rgba(230,238,255,0.6)' }}>As notas de rodapé com o referencial teórico estão no final da página.</p>
    </section>
  );
}

/** Notas de rodapé da seção de motivos, exibidas no final da página. */
export function NotasRodape({ prefixo, cor, notas }: { prefixo: string; cor: string; notas: string[] }) {
  return (
    <section style={{ marginTop: 32, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
        <div style={{ ...mono(CINZA_NOTAS), marginBottom: 10 }}>Notas de rodapé · referencial teórico</div>
        <ol className="notranslate" translate="no" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notas.map((n, i) => (
            <li key={i} id={`${prefixo}-${i + 1}`} style={{ display: 'flex', gap: 10, scrollMarginTop: 100 }}>
              <span style={{ flexShrink: 0, minWidth: 22, fontWeight: 900, color: cor, fontSize: 14.5 }}>{i + 1}</span>
              <span style={{ fontSize: 'clamp(14px,1.5vw,15px)', lineHeight: 1.6, color: 'rgba(230,238,255,0.78)', overflowWrap: 'anywhere' }}>{n}</span>
            </li>
          ))}
        </ol>
      </section>
  );
}

const CINZA_NOTAS = '#94a3b8';

/* ─── Conteúdo: Grego ────────────────────────────────────────────────── */
export const MOTIVOS_GREGO: Motivo[] = [
  { ic: '📜', t: 'Ler o texto que Deus inspirou', c: '#60a5fa', n: [1], d: 'O Novo Testamento foi inspirado em grego. Quem lê o grego lê as próprias palavras que Deus deu à igreja, e não apenas o resultado das escolhas de um tradutor. Por isso, nas controvérsias, a igreja reformada sempre apelou ao original.' },
  { ic: '🗣️', t: 'Ouvir a língua do povo', c: '#38bdf8', n: [2], d: 'O NT foi escrito no κοινή, o grego comum das ruas, do comércio e das cartas de família. Estudá-lo é ouvir o evangelho no mesmo idioma simples e vivo em que os primeiros cristãos o receberam.' },
  { ic: '🧬', t: 'Entender as notas da sua Bíblia', c: '#22d3ee', n: [3, 4], d: 'Naselli coloca a crítica textual entre os primeiros passos: estabelecer as palavras originais. Com grego, você entende por que a sua Bíblia põe trechos entre colchetes, como Mc 16.9-20 e Jo 7.53–8.11, e como os manuscritos são avaliados.' },
  { ic: '🔍', t: 'Avaliar as traduções', c: '#fbbf24', n: [5, 6], d: 'Outro passo de Naselli é comparar traduções. Uma palavra grega pode ter vários sentidos, como λόγος, e cada Bíblia faz uma escolha. Quem lê o original entende por que as traduções diferem e qual escolha o texto sustenta melhor.' },
  { ic: '⚙️', t: 'Ver a gramática que muda o sentido', c: '#c084fc', n: [7, 8], d: 'Naselli dedica um passo à gramática grega: entender como as frases comunicam por palavras, locuções e orações. O artigo, o tempo verbal, a voz e o particípio mudam o sentido, como mostram os cinco casos desta aula.' },
  { ic: '🌉', t: 'Seguir o argumento do autor', c: '#34d399', n: [9, 10], d: 'O passo seguinte de Naselli é traçar o argumento do texto. No grego, pequenas conjunções como γάρ (“pois”), οὖν (“portanto”) e ἵνα (“para que”) mostram como cada frase se liga à outra, e o raciocínio de Paulo fica visível.' },
  { ic: '📚', t: 'Estudar palavras com responsabilidade', c: '#a3e635', n: [11, 12], d: 'Naselli ensina a desdobrar palavras e conceitos-chave. Com grego, você usa léxicos e concordâncias de verdade: descobre como uma palavra é usada no NT inteiro, em vez de depender de dicionários populares ou de etimologias soltas.' },
  { ic: '🛡️', t: 'Evitar erros de interpretação', c: '#fb7185', n: [13], d: 'O grego bem estudado protege contra leituras forçadas e contra as falsas “descobertas” de quem sabe só um pouco da língua. Ele ensina método, paciência e humildade diante do texto.' },
  { ic: '⛪', t: 'Uma herança da Reforma', c: '#fb923c', n: [14, 15], d: 'A Reforma nasceu da volta às fontes, ad fontes. Lutero chamou as línguas originais de bainha em que está guardada a espada do Espírito: sem elas, a igreja corre o risco de perder o próprio evangelho.' },
  { ic: '🔥', t: 'Pregar com firmeza e alegria', c: '#fcd34d', n: [16], d: 'Ler devagar, palavra por palavra, faz o texto “parar” diante dos olhos. O pregador ganha segurança no que afirma, e o crente ganha alegria em descobrir o que estava escrito o tempo todo.' },
];

export const EQUILIBRIO_GREGO = { n: [17, 1, 13], t: 'Naselli escreve também para homens e mulheres pensantes sem formação teológica: boa parte do método pode ser seguida por quem ainda está aprendendo grego. As boas traduções são uma bênção para a igreja, e o grego não é um clube fechado, mas um serviço a ela. E um pouco de grego, sem método, pode enganar mais do que ajudar.' };

export const NOTAS_GREGO = [
  'CONFISSÃO de Fé de Westminster. São Paulo: Cultura Cristã, 2017. cap. 1, seção 8. A Confissão afirma que o Antigo Testamento em hebraico e o Novo Testamento em grego, imediatamente inspirados por Deus, são autênticos, e que a igreja deve apelar a eles em todas as controvérsias religiosas; afirma também que a Escritura deve ser traduzida para a língua comum de cada povo. Cf. CONFISSÃO de Fé Batista de 1689. São José dos Campos: Fiel, 2012. cap. 1, seção 8.',
  'DEISSMANN, Adolf. Light from the ancient East: the New Testament illustrated by recently discovered texts of the Graeco-Roman world. London: Hodder and Stoughton, 1910. A partir dos papiros, Deissmann mostrou que o grego do NT é o koinê do dia a dia, e não uma língua sagrada à parte.',
  'NASELLI, Andrew David. How to understand and apply the New Testament: twelve steps from exegesis to theology. Phillipsburg: P&R, 2017. Ed. bras.: Como entender e aplicar o Novo Testamento: doze passos da exegese à teologia. São Paulo: Cultura Cristã, 2023. Na introdução (p. 1-14), Naselli apresenta os doze passos do livro; o segundo é a crítica textual: “estabelecer as palavras originais” (cap. 2, p. 36). Páginas da edição original; tradução nossa dos títulos.',
  'METZGER, Bruce M. A textual commentary on the Greek New Testament. 2. ed. Stuttgart: Deutsche Bibelgesellschaft; United Bible Societies, 1994. Metzger explica, variante por variante, as decisões do comitê editorial do Novo Testamento grego, incluindo as de Mc 16.9-20 e Jo 7.53–8.11.',
  'NASELLI, 2017, cap. 3, p. 50. O terceiro passo é “comparar traduções”, conhecendo as filosofias de tradução e avaliando as escolhas de cada versão.',
  'FEE, Gordon D.; STUART, Douglas. Entendes o que lês? Um guia para entender a Bíblia com auxílio da exegese e da hermenêutica. 3. ed. São Paulo: Vida Nova, 2011. cap. 2. Os autores mostram que toda tradução envolve escolhas entre equivalência formal e funcional, e recomendam comparar traduções e consultar o original.',
  'NASELLI, 2017, cap. 4, p. 82. O quarto passo é a gramática grega: “entender como as frases comunicam por palavras, locuções e orações”, com atenção a classes de palavras, casos, particípios e infinitivos.',
  'WALLACE, Daniel B. Greek grammar beyond the basics: an exegetical syntax of the New Testament. Grand Rapids: Zondervan, 1996. Wallace defende que a sintaxe (casos, artigo, tempos e modos) faz parte da exegese, porque a gramática afeta diretamente o sentido do texto.',
  'NASELLI, 2017, cap. 5, p. 121. O quinto passo é o diagrama do argumento: “traçar o argumento lógico” do texto por meio de arcos, colchetes ou frases.',
  'SCHREINER, Thomas R. Interpreting the Pauline epistles. 2. ed. Grand Rapids: Baker Academic, 2011. Schreiner ensina a traçar o argumento das cartas de Paulo a partir das proposições e das conjunções do texto grego, mostrando como cada parte se relaciona com o todo.',
  'NASELLI, 2017, cap. 8, p. 206. O oitavo passo são os estudos de palavras: “desdobrar palavras, expressões e conceitos-chave”.',
  'SILVA, Moisés. Biblical words and their meaning: an introduction to lexical semantics. Ed. rev. e ampl. Grand Rapids: Zondervan, 1994. Silva mostra que o sentido de uma palavra é determinado pelo uso no contexto, e não pela etimologia, e ensina a fazer estudos de palavras com rigor.',
  'CARSON, D. A. Exegetical fallacies. 2. ed. Grand Rapids: Baker Academic, 1996. Carson cataloga erros comuns de interpretação, como a falácia da raiz e o anacronismo semântico, e mostra que conhecer a língua só protege contra eles quando acompanhado de método e humildade.',
  'LUTHER, Martin. To the councilmen of all cities in Germany that they establish and maintain Christian schools. In: BRANDT, Walther I. (ed.). Luther’s works. Philadelphia: Muhlenberg Press, 1962. v. 45. Lutero afirma que as línguas são a bainha em que está a espada do Espírito e adverte que, se elas forem negligenciadas, o próprio evangelho se perderá.',
  'GEORGE, Timothy. Teologia dos reformadores. São Paulo: Vida Nova, 1993. O retorno às fontes do humanismo cristão, incluindo o Novo Testamento grego de Erasmo (1516), preparou a Reforma: os reformadores liam, traduziam e pregavam a partir dos textos originais.',
  'PIPER, John. Brothers, we are not professionals: a plea to pastors for radical ministry. Nashville: B&H, 2002. cap. “Brothers, Bitzer was a banker”. Piper exorta os pastores a conservar o grego e o hebraico como meio de fidelidade na pregação e de alegria no estudo da Palavra.',
  'NASELLI, 2017, p. xxv. No prefácio, o autor diz escrever para ajudar o leitor a estudar o Novo Testamento, “especificamente como fazer exegese e teologia”, e inclui entre os destinatários “homens e mulheres pensantes que não têm formação teológica” (tradução nossa).',
];

/* ─── Conteúdo: Hebraico ─────────────────────────────────────────────── */
export const MOTIVOS_HEBRAICO: Motivo[] = [
  // Por que o Antigo Testamento importa (DeRouchie, Introdução)
  { ic: '📚', t: 'Três quartos da Bíblia', c: '#fbbf24', n: [1], d: 'Segundo DeRouchie, o Antigo Testamento corresponde a cerca de 75% da Bíblia. Deixá-lo de lado é ignorar a maior parte do que Deus falou ao seu povo.' },
  { ic: '🧭', t: 'O cenário do Novo Testamento', c: '#fb923c', n: [1], d: 'Criação, pecado, aliança, sacrifício, templo e reino nascem no Antigo Testamento. Sem esse pano de fundo, os grandes ensinos do Novo Testamento ficam sem raiz.' },
  { ic: '👑', t: 'O mesmo Deus nos dois Testamentos', c: '#f9a8d4', n: [1], d: 'O Deus que fala em Gênesis, nos Salmos e nos Profetas é o mesmo Pai de Jesus Cristo. Conhecer o Antigo Testamento é conhecer melhor o Deus que nos salvou.' },
  { ic: '✝️', t: 'Toda a Escritura aponta para Cristo', c: '#60a5fa', n: [1, 2], d: 'Jesus veio cumprir a Lei e os Profetas e ensinou que todas as Escrituras falam dele (Lc 24.27, 44). O Antigo Testamento é Escritura cristã.' },
  { ic: '📖', t: 'Todo o conselho de Deus', c: '#22d3ee', n: [1, 3], d: 'Paulo anunciou “todo o desígnio de Deus” (At 20.27) e ensinou que toda a Escritura é útil para ensinar e corrigir (2Tm 3.16-17). Isso inclui o Antigo Testamento inteiro.' },
  // Por que ler o Antigo Testamento em hebraico (DeRouchie, Introdução)
  { ic: '🔑', t: 'Acesso direto à Palavra', c: '#34d399', n: [4, 3], d: 'O Antigo Testamento foi inspirado em hebraico, com alguns trechos em aramaico. Ler o hebraico é ler o próprio texto que Deus inspirou, sem depender de intermediários.' },
  { ic: '🎯', t: 'Mais certeza sobre o que o texto diz', c: '#a3e635', n: [4], d: 'Quando as traduções divergem, quem lê o hebraico pode conferir o que o texto realmente diz, em vez de apenas aceitar a escolha de outra pessoa.' },
  { ic: '🙌', t: 'Uma Palavra para praticar', c: '#c084fc', n: [4], d: 'O alvo do estudo não é só saber mais, e sim obedecer melhor. Entender com precisão o que Deus disse ajuda a viver com fidelidade o que ele ordena.' },
  { ic: '🗣️', t: 'Ensinar com mais clareza', c: '#fcd34d', n: [4], d: 'Pastores e professores que leem o original explicam o texto com mais precisão e segurança, e conseguem mostrar aos outros o caminho até ele.' },
  // Complementos
  { ic: '🎨', t: 'Uma língua de imagens e sons', c: '#e879f9', n: [5], d: 'O hebraico joga com sons e repetições. O homem, אָדָם, é formado da terra, אֲדָמָה (Gn 2.7): “o terroso” vem “da terra”. Na tradução, o jogo de palavras desaparece.' },
  { ic: '🛡️', t: 'Proteção contra a falácia da raiz', c: '#fb7185', n: [6], d: 'A raiz ajuda, mas o sentido de uma palavra vem do uso no contexto, e não da etimologia. Quem estuda hebraico com método evita “descobertas” fantasiosas.' },
  { ic: '⛪', t: 'Uma herança da Reforma', c: '#f59e0b', n: [7], d: 'Os reformadores voltaram às fontes e leram o Antigo Testamento em hebraico. Lutero lembrou que as línguas são a bainha em que está guardada a espada do Espírito.' },
];

export const EQUILIBRIO_HEBRAICO = { n: [8, 3, 6], t: 'o próprio DeRouchie afirma que não é preciso saber hebraico para tirar bom proveito do estudo do Antigo Testamento; por isso organiza o caminho em três níveis: sem hebraico, com algum hebraico explicado e com hebraico intensivo. As boas traduções são uma bênção para a igreja. E pouco hebraico, sem método, pode levar a exageros.' };

export const NOTAS_HEBRAICO = [
  'DEROUCHIE, Jason S. How to understand and apply the Old Testament: twelve steps from exegesis to theology. Phillipsburg: P&R, 2017. Introdução (“A journey of discovery and encounter”). Ed. bras.: Como entender e aplicar o Antigo Testamento: doze passos da exegese à teologia. São Paulo: Cultura Cristã, 2023. Na introdução, DeRouchie reúne razões pelas quais o Antigo Testamento continua importante para o cristão: ele corresponde a cerca de 75% da Bíblia; forma o pano de fundo dos principais ensinos do Novo Testamento; revela o mesmo Deus do Novo Testamento; anuncia o evangelho; foi cumprido por Cristo, que ensinou que todo ele aponta para si (Lc 24.27); e faz parte de “todo o desígnio de Deus” (At 20.26-27; 2Tm 3.16-17). O autor propõe estudar, praticar e ensinar o Antigo Testamento “como Escritura cristã” (p. xxiii, ed. original).',
  'BEALE, G. K.; CARSON, D. A. (ed.). Commentary on the New Testament use of the Old Testament. Grand Rapids: Baker Academic, 2007. A obra percorre o Novo Testamento livro por livro e mostra como Jesus e os apóstolos citam e interpretam o Antigo Testamento.',
  'CONFISSÃO de Fé de Westminster. São Paulo: Cultura Cristã, 2017. cap. 1, seções 2 e 8. A Confissão inclui todos os livros do Antigo Testamento no cânon da Escritura e afirma que o Antigo Testamento em hebraico e o Novo Testamento em grego, imediatamente inspirados por Deus, são autênticos, devendo também ser traduzidos para a língua de cada povo. Cf. CONFISSÃO de Fé Batista de 1689. São José dos Campos: Fiel, 2012. cap. 1.',
  'DEROUCHIE, 2017, Introdução. Na mesma introdução, o autor aponta benefícios de trabalhar com as línguas bíblicas: acesso direto à Palavra escrita de Deus, maior certeza sobre o que o texto diz e ajuda tanto para praticar quanto para ensinar com mais clareza a Palavra.',
  'ALTER, Robert. The art of biblical narrative. New York: Basic Books, 1981. Alter mostra como a narrativa hebraica usa palavras-chave repetidas, jogos de palavras e sons para construir sentido, recursos que em grande parte se perdem na tradução.',
  'CARSON, D. A. Exegetical fallacies. 2. ed. Grand Rapids: Baker Academic, 1996. A primeira falácia que Carson descreve é a falácia da raiz: supor que o sentido de uma palavra está na sua etimologia, e não no uso que o autor faz dela.',
  'LUTHER, Martin. To the councilmen of all cities in Germany that they establish and maintain Christian schools. In: BRANDT, Walther I. (ed.). Luther’s works. Philadelphia: Muhlenberg Press, 1962. v. 45. Lutero afirma que as línguas são a bainha em que está a espada do Espírito e adverte que, se elas forem negligenciadas, o próprio evangelho se perderá.',
  'DEROUCHIE, 2017, p. 11, ed. original: “You do not have to know Hebrew to profit much from this book” (“não é preciso saber hebraico para tirar bom proveito deste livro”, tradução nossa). Por isso o livro identifica três níveis de dificuldade nos seus passos: sem hebraico, com algum hebraico explicado e com hebraico intensivo.',
];
