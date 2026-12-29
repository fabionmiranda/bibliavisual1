import { JOAO } from '../data/evangelismoJoao';
import { JOAO_INTRO_PERICOPES } from '../data/evangelismoJoaoIntro';
import { JOAO_QUIASMAS } from '../data/evangelismoJoaoQuiasmas';
import { JOAO_CHAVES } from '../data/evangelismoJoaoChaves';
import { JOAO_REDENCAO } from '../data/evangelismoJoaoRedencao';
import {
  BG, OURO, CIANO, AZUL, VERDE, ROSA, ROXO, LARANJA, CINZA, TEXTO, SUAVE, GREGO, a, CSS_EBOOK, CORES_PAR,
  kicker, P, M, Gr, B, TituloParte, H3, Caixa, Versiculo, Transicao, Figura, criarNotas, TextoBiblico, GraficoPalavras,
  EscadaQuiasma, QuadroEsboco, TemaCondicao, RodaRedencao, Capa, Sumario, BlocoPergunta, Evangelizando, Convite,
  Referencias, SobreAutor, type ParteSumario,
} from '../components/ebookEvangelismo/base';

/* E-book evangelístico de João 1.19-34 (versão para impressão / PDF em A4).
   O PDF publicado em /ebooks/ebook-evangelismo-joao-1-19-34.pdf é gerado a partir desta rota
   por scripts/gerar_ebook_evangelismo_joao.py 2. */

const P2 = JOAO.flatMap(s => s.pericopes).find(p => p.n === 2)!;
const INTRO = JOAO_INTRO_PERICOPES[2];
const [Q_VOZ, Q_CORDEIRO] = JOAO_QUIASMAS[2];
const CHAVE = JOAO_CHAVES[2];
const REDENCAO = JOAO_REDENCAO[2];
const { Nota, lista: NOTAS, limpar } = criarNotas();

const TEXTO_BIBLICO: [number, string][] = [
  [19, 'Este é o testemunho de João, quando os judeus de Jerusalém lhe enviaram sacerdotes e levitas para lhe perguntarem: “Quem és tu?”'],
  [20, 'Ele confessou e não negou; confessou: “Eu não sou o Cristo”.'],
  [21, 'Então lhe perguntaram: “Quem és, então? És tu Elias?” Ele disse: “Não sou”. “És tu o Profeta?” Ele respondeu: “Não”.'],
  [22, 'Disseram-lhe, pois: “Quem és? Precisamos dar uma resposta aos que nos enviaram. Que dizes de ti mesmo?”'],
  [23, 'Ele disse: “Eu sou a voz do que clama no deserto: ‘Endireitai o caminho do Senhor’, como disse o profeta Isaías”.'],
  [24, 'Os que tinham sido enviados eram dos fariseus.'],
  [25, 'E lhe perguntaram: “Por que, então, batizas, se não és o Cristo, nem Elias, nem o Profeta?”'],
  [26, 'João lhes respondeu: “Eu batizo com água; mas no meio de vós está alguém que vós não conheceis,'],
  [27, 'aquele que vem depois de mim, de quem não sou digno de desatar a correia da sandália”.'],
  [28, 'Essas coisas aconteceram em Betânia, do outro lado do Jordão, onde João estava batizando.'],
  [29, 'No dia seguinte, João viu Jesus vindo em sua direção e disse: “Eis o Cordeiro de Deus, que tira o pecado do mundo!'],
  [30, 'É deste que eu disse: ‘Depois de mim vem um homem que passou à minha frente, porque existia antes de mim’.'],
  [31, 'Eu mesmo não o conhecia, mas vim batizando com água para que Ele fosse manifestado a Israel”.'],
  [32, 'E João testemunhou: “Vi o Espírito descer do céu como pomba e permanecer sobre Ele.'],
  [33, 'Eu mesmo não o conhecia, mas aquele que me enviou a batizar com água me disse: ‘Aquele sobre quem vires o Espírito descer e permanecer, esse é o que batiza com o Espírito Santo’.'],
  [34, 'Eu vi e tenho testemunhado que este é o Filho de Deus”.'],
];
// profundidade de cada versículo nos dois espelhos (A=0, B=1, C=2, D=3)
const PROF: Record<number, number> = { 19: 0, 20: 1, 21: 1, 22: 2, 23: 3, 24: 2, 25: 1, 26: 0, 27: 0, 28: 0, 29: 0, 30: 0, 31: 1, 32: 2, 33: 1, 34: 0 };

// ─── Infográficos próprios ────────────────────────────────────────────
function Interrogatorio() {
  const linhas: [string, string, number][] = [
    ['“Quem és tu?”', '“Eu não sou o Cristo.”', 1.19],
    ['“És tu Elias?”', '“Não sou.”', 1.21],
    ['“És tu o Profeta?”', '“Não.”', 1.21],
  ];
  return (
    <Figura cor={ROXO} titulo="O interrogatório no Jordão (1.19-23)" legenda={<>As respostas de João vão ficando cada vez mais curtas — até que ele fala, enfim, de quem ele é: apenas uma voz que aponta para outro.</>}>
      <div style={{ display: 'grid', gap: 7 }}>
        {linhas.map(([perg, resp, v], i) => (
          <div key={perg} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, alignItems: 'center' }}>
            <div style={{ padding: '9px 14px', borderRadius: '14px 14px 14px 4px', background: a(AZUL, 0.12), border: `1px solid ${a(AZUL, 0.4)}`, fontSize: 14, color: '#fff' }}>
              <span style={{ ...kicker(AZUL, 10) }}>Os enviados · Jo {v === 1.19 ? '1.19-20' : String(v)}</span><br />{perg}
            </div>
            <div style={{ justifySelf: 'end', width: `${88 - i * 18}%`, padding: '9px 14px', borderRadius: '14px 14px 4px 14px', background: a(ROSA, 0.12), border: `1px solid ${a(ROSA, 0.45)}`, fontSize: 14, fontWeight: 800, color: ROSA, textAlign: 'right' }}>
              {resp}
            </div>
          </div>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, alignItems: 'center', marginTop: 4 }}>
          <div style={{ padding: '9px 14px', borderRadius: '14px 14px 14px 4px', background: a(AZUL, 0.12), border: `1px solid ${a(AZUL, 0.4)}`, fontSize: 14, color: '#fff' }}>
            <span style={kicker(AZUL, 10)}>Os enviados · Jo 1.22</span><br />“Que dizes de ti mesmo?”
          </div>
          <div style={{ padding: '12px 16px', borderRadius: '14px 14px 4px 14px', background: `linear-gradient(135deg, ${a(OURO, 0.35)}, ${a(OURO, 0.12)})`, border: `1px solid ${OURO}`, fontSize: 16, fontWeight: 900, color: '#fff', textAlign: 'right' }}>
            “Eu sou a voz do que clama no deserto.”
            <div style={{ ...kicker(OURO, 10), marginTop: 4 }}>Jo 1.23 · Is 40.3 · o centro do espelho</div>
          </div>
        </div>
      </div>
    </Figura>
  );
}

function TrilhaDoCordeiro() {
  const marcos: [string, string, string, string][] = [
    ['Gn 22.8', 'Moriá', '“Deus proverá para si o cordeiro.” O filho é poupado; outro morre no lugar.', VERDE],
    ['Êx 12.13', 'Páscoa', '“Vendo eu o sangue, passarei por vós.” O sangue do cordeiro livra da morte.', LARANJA],
    ['Lv 16.21-22', 'Expiação', 'Os pecados do povo são postos sobre o animal, que os leva embora.', ROXO],
    ['Is 53.7', 'O Servo', '“Como cordeiro foi levado ao matadouro” — uma pessoa no lugar do povo.', ROSA],
    ['Jo 1.29', 'O Jordão', '“Eis o Cordeiro de Deus, que tira o pecado do mundo!”', OURO],
    ['1Co 5.7', 'A cruz', '“Cristo, nosso Cordeiro pascal, foi sacrificado.”', CIANO],
    ['Ap 5.12', 'A glória', '“Digno é o Cordeiro que foi morto.” Toda a criação o adora.', AZUL],
  ];
  return (
    <Figura cor={OURO} titulo="A trilha do Cordeiro em toda a Bíblia" legenda={<>Quando João diz “Eis o Cordeiro”, ele resume séculos de promessa. Tudo o que os sacrifícios apontavam encontra o seu cumprimento em Jesus.</>}>
      <div style={{ position: 'relative', paddingLeft: 26 }}>
        <div aria-hidden style={{ position: 'absolute', left: 9, top: 6, bottom: 6, width: 4, borderRadius: 2, background: `linear-gradient(${VERDE}, ${LARANJA}, ${ROXO}, ${ROSA}, ${OURO}, ${CIANO}, ${AZUL})` }} />
        {marcos.map(([r, t, d, cor]) => (
          <div key={r} style={{ position: 'relative', display: 'grid', gridTemplateColumns: '27mm 1fr', gap: 10, alignItems: 'baseline', padding: '5px 0' }}>
            <span aria-hidden style={{ position: 'absolute', left: -22, top: 9, width: 14, height: 14, borderRadius: '50%', background: cor, border: `3px solid ${BG}`, boxShadow: `0 0 0 2px ${cor}` }} />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: cor }}>{t}</div>
              <div style={{ fontSize: 11.5, color: CINZA, fontWeight: 700 }}>{r}</div>
            </div>
            <div style={{ fontSize: 13.5, color: r === 'Jo 1.29' ? '#fff' : TEXTO, fontWeight: r === 'Jo 1.29' ? 800 : 400, lineHeight: 1.5 }}>{d}</div>
          </div>
        ))}
      </div>
    </Figura>
  );
}

function AguaEspirito() {
  const col = [
    { t: 'João batiza com água', cor: AZUL, icone: '💧', itens: ['Um sinal exterior', 'Prepara o caminho', 'Chama ao arrependimento', 'Aponta para outro', 'Feito por um homem'], v: 'Jo 1.26,31' },
    { t: 'Jesus batiza com o Espírito', cor: OURO, icone: '🕊️', itens: ['Uma realidade interior', 'Cumpre a promessa', 'Concede vida nova', 'É Ele mesmo o centro', 'Feito por Deus'], v: 'Jo 1.33' },
  ];
  return (
    <Figura cor={CIANO} titulo="Dois batismos, duas obras" legenda={<>O batismo de João era a preparação; o batismo de Jesus é a realidade. A água lava o corpo; só o Espírito gera um novo coração (Jo 3.5; Ez 36.26-27).</>}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {col.map(c => (
          <div key={c.t} style={{ padding: '14px 16px', borderRadius: 16, background: a(c.cor, 0.1), border: `1px solid ${a(c.cor, 0.45)}` }}>
            <div style={{ fontSize: 30, lineHeight: 1 }}>{c.icone}</div>
            <div style={{ fontSize: 16, fontWeight: 900, color: c.cor, marginTop: 6 }}>{c.t}</div>
            <div style={{ fontSize: 11.5, color: CINZA, fontWeight: 700 }}>{c.v}</div>
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13.5, color: TEXTO, lineHeight: 1.6 }}>
              {c.itens.map(x => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Figura>
  );
}

function GrandeTroca() {
  return (
    <Figura cor={ROSA} titulo="A grande troca" legenda={<>“Aquele que não conheceu pecado, Ele o fez pecado por nós; para que, nele, fôssemos feitos justiça de Deus” (2Co 5.21).</>}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 34mm 1fr', gap: 10, alignItems: 'center' }}>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: a(ROSA, 0.1), border: `1px solid ${a(ROSA, 0.45)}`, textAlign: 'center' }}>
          <div style={{ fontSize: 28 }}>🧍</div>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#fff' }}>Eu, o culpado</div>
          <div style={{ fontSize: 12.5, color: SUAVE, marginTop: 4, lineHeight: 1.45 }}>Carrego um pecado que não consigo pagar.</div>
        </div>
        <svg viewBox="0 0 120 90" width="100%" aria-hidden>
          <defs>
            <marker id="sd" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={ROSA} /></marker>
            <marker id="se" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={OURO} /></marker>
          </defs>
          <path d="M8,28 C40,8 80,8 112,28" fill="none" stroke={ROSA} strokeWidth="3" markerEnd="url(#sd)" />
          <text x="60" y="12" textAnchor="middle" fill={ROSA} fontSize="9" fontWeight="800">meu pecado</text>
          <path d="M112,62 C80,82 40,82 8,62" fill="none" stroke={OURO} strokeWidth="3" markerEnd="url(#se)" />
          <text x="60" y="88" textAnchor="middle" fill={OURO} fontSize="9" fontWeight="800">a justiça dele</text>
        </svg>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: a(OURO, 0.12), border: `1px solid ${a(OURO, 0.5)}`, textAlign: 'center' }}>
          <div style={{ fontSize: 28 }}>🐑</div>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#fff' }}>O Cordeiro de Deus</div>
          <div style={{ fontSize: 12.5, color: SUAVE, marginTop: 4, lineHeight: 1.45 }}>Sem pecado, toma sobre si o pecado do mundo.</div>
        </div>
      </div>
    </Figura>
  );
}

// ─── Partes ───────────────────────────────────────────────────────────
const PARTES: ParteSumario[] = [
  ['01', 'Antes de começar: a culpa que ninguém vê', 'parte-1', ROXO],
  ['02', 'O texto: João 1.19-34', 'parte-2', OURO],
  ['03', 'A arquitetura do testemunho', 'parte-3', CIANO],
  ['04', 'O testemunho da voz', 'parte-4', ROXO],
  ['05', 'O testemunho do Cordeiro e do Filho', 'parte-5', OURO],
  ['06', 'O testemunho do Espírito', 'parte-6', CIANO],
  ['07', 'Cristo e a grande história', 'parte-7', VERDE],
  ['08', 'Da página para a vida: evangelizando com João 1.29', 'parte-8', AZUL],
  ['09', 'O convite, a oração e o que fixar', 'parte-9', OURO],
  ['', 'Notas e referências (ABNT)', 'referencias', CINZA],
  ['', 'Créditos · elaboração e pesquisa', 'autor', OURO],
];

function Parte1() {
  return (
    <section id="parte-1" className="eb-pg">
      <TituloParte id="parte-1" n="01" cor={ROXO} titulo="Antes de começar: a culpa que ninguém vê" sub="Há um peso que não aparece no espelho, mas que todos carregam." />
      <BlocoPergunta pergunta={INTRO.gancho!.pergunta} />
      <H3 cor={OURO}>📖 A ponte para o texto</H3>
      <P>{INTRO.gancho!.ponte}</P>
      <P capitular>
        Todos nós sabemos o que é a culpa. Às vezes ela grita, depois de uma palavra dura ou de uma traição; às vezes sussurra, nas madrugadas em que a memória nos acusa. Tentamos silenciá-la de muitas formas: com desculpas, com boas obras, com distrações, com comparações — “pelo menos não sou como fulano”. Mas a culpa tem uma teimosia própria. <M>Ela não vai embora porque a esquecemos; vai embora quando é paga.</M>
      </P>
      <P>
        É por isso que a frase de João Batista é uma das mais libertadoras de toda a Bíblia. Ele não aponta para uma técnica, um ritual ou um esforço. Aponta para uma pessoa: <B>“Eis o Cordeiro de Deus, que tira o pecado do mundo!”</B> A culpa que não conseguimos tirar, Deus providenciou alguém para tirar.
      </P>
      <Caixa tipo="refletir">
        O que você costuma fazer quando a culpa aparece: justificar-se, compensar com boas ações, comparar-se com os outros… ou levá-la a alguém que pode tirá-la de verdade?
      </Caixa>
      <Caixa tipo="palavra">
        Repare como João conhece Jesus: “Eu mesmo não o conhecia”, diz ele duas vezes (1.31,33). Ele só o reconheceu porque Deus lhe falou. Ninguém descobre Cristo por intuição; <B>sem a Palavra é impossível conhecer a Deus</B>: “a fé vem pela pregação, e a pregação, pela palavra de Cristo” (Rm 10.17).
      </Caixa>
    </section>
  );
}

function Parte2() {
  return (
    <section id="parte-2" className="eb-pg">
      <TituloParte id="parte-2" n="02" cor={OURO} titulo="O texto: João 1.19-34" sub="Dois dias às margens do Jordão. As cores indicam os pares dos dois espelhos que você vai conhecer na Parte 03; os versículos centrais estão destacados." />
      <TextoBiblico versos={TEXTO_BIBLICO} corDe={v => CORES_PAR[PROF[v]]} destacar={v => v === 23 || v === 32} />
      <GraficoPalavras
        dados={[
          ['batizar', 'βαπτίζω', 6, AZUL], ['enviar', 'ἀποστέλλω · πέμπω', 4, LARANJA], ['ver', 'βλέπω · ὁράω', 4, CIANO],
          ['testemunho', 'μαρτυρ-', 3, ROXO], ['Espírito', 'πνεῦμα', 3, OURO], ['água', 'ὕδωρ', 3, '#7dd3fc'],
          ['conhecer', 'οἶδα', 3, VERDE], ['Cristo', 'χριστός', 2, ROSA],
        ]}
        legenda={<>Ocorrências no texto grego de João 1.19-34. “Testemunho” reúne o substantivo e o verbo; “ver” reúne os verbos βλέπω, θεάομαι e ὁράω/εἶδον.</>}
      />
      <P>
        O gráfico conta a história do texto. No primeiro dia, a palavra dominante é <M cor={AZUL}>batizar</M> e <M cor={LARANJA}>enviar</M>: uma comissão oficial quer saber quem João é e com que autoridade age. No segundo dia, as palavras mudam: <M cor={CIANO}>ver</M>, <M>Espírito</M>, <M cor={ROXO}>testemunhar</M>. O foco sai de João e vai para Jesus — exatamente como João queria.
      </P>
    </section>
  );
}

function Parte3() {
  return (
    <section id="parte-3" className="eb-pg">
      <TituloParte id="parte-3" n="03" cor={CIANO} titulo="A arquitetura do testemunho" sub="Dois dias, dois espelhos, um só alvo: Jesus." />
      <P capitular>
        O relato de João 1.19-34 está construído em dois espelhos (quiasmas), um para cada dia.<Nota id="literary-structure" texto="A estrutura quiástica de João 1.19-28 e 1.29-34 segue a análise publicada em Literary Structure of the Bible." /> No primeiro, as perguntas da comissão de Jerusalém giram em torno de um centro: <B>“Eu sou a voz do que clama no deserto”</B> (1.23). No segundo, o testemunho de João gira em torno de outro centro: <B>“Vi o Espírito descer do céu como pomba e permanecer sobre Ele”</B> (1.32). O primeiro centro mostra quem João é; o segundo, quem Jesus é.
      </P>
      <EscadaQuiasma q={Q_VOZ} pontoDe={() => 0} />
      <EscadaQuiasma q={Q_CORDEIRO} pontoDe={r => (r[0] === 'A' ? 1 : 2)} />
      <Caixa tipo="grego" titulo="Para o pregador · A palavra-chave">
        A palavra-chave do sermão nasce do próprio texto, que começa com “Este é o <i>testemunho</i> de João” (1.19) e termina com “tenho <i>testemunhado</i>” (1.34): <B>3 {CHAVE.plural}</B>. <i>“{CHAVE.transicao}”</i>
      </Caixa>
      <QuadroEsboco esboco={P2.esboco} chave={CHAVE} />
      <TemaCondicao ideia={P2.ideia} condicao={P2.condicao} />
    </section>
  );
}

function Parte4() {
  return (
    <section id="parte-4" className="eb-pg">
      <TituloParte id="parte-4" n="04" cor={ROXO} titulo={<>I · O testemunho da <span style={{ color: ROXO }}>voz</span></>} sub="“Eu não sou o Cristo” (1.19-28) · 🔑 1.23" />
      <Versiculo refx="João 1.23" cor={ROXO}>Eu sou a voz do que clama no deserto: “Endireitai o caminho do Senhor”, como disse o profeta Isaías.</Versiculo>
      <P capitular>
        Imagine a cena. João Batista se tornou um fenômeno. Multidões descem de Jerusalém até o deserto para ouvi-lo; pessoas confessam pecados e são batizadas no Jordão. As autoridades religiosas ficam inquietas e enviam uma comissão oficial com uma pergunta direta: <B>“Quem és tu?”</B> Era a oportunidade perfeita para João se promover. Ele poderia ter dito “sou um profeta”, e não estaria mentindo (Mt 11.9). Mas escolheu outra resposta.
      </P>
      <Interrogatorio />
      <Caixa tipo="grego">
        João escreve que o Batista <Gr>ὡμολόγησεν καὶ οὐκ ἠρνήσατο</Gr>, “confessou e não negou” (1.20). É o mesmo verbo que, no fim do Evangelho, descreverá Pedro no pátio: “ele negou” (<Gr>ἠρνήσατο</Gr>, 18.25,27). O livro começa com uma testemunha que não nega e termina com um discípulo restaurado depois de negar. Entre os dois está a graça de Cristo.
      </Caixa>
      <P>
        Quando finalmente fala de si, João não usa um título; usa uma imagem: <M cor={ROXO}>“Eu sou a voz”</M>. Uma voz não existe para ser vista; existe para levar uma mensagem. Ninguém sai de um concerto elogiando o ar que transportou a música. João se via assim: alguém cuja única função era fazer chegar aos ouvidos a notícia de que o Senhor estava vindo.
      </P>
      <P>
        E ele vai além. Diz que não é digno nem de desatar a correia da sandália daquele que vem depois dele (1.27). Desatar sandálias era tarefa do escravo mais baixo da casa. João, o maior dos profetas, coloca-se abaixo do último servo diante de Jesus.
      </P>
      <Caixa tipo="ilustracao">
        Nas estradas, uma placa que diz “Rio de Janeiro, 30 km” é útil justamente porque não é o Rio de Janeiro. Ninguém para o carro para tirar fotos da placa. O evangelista é uma placa: aponta, e as pessoas seguem adiante, para Cristo.
      </Caixa>
      <Caixa tipo="aplicacao">
        Antes de evangelizar, faça a pergunta de João a si mesmo: “Quem sou eu nesta conversa?” Se a resposta for “alguém que precisa ganhar o debate”, recomece. Você é a voz; Ele é a Palavra.
      </Caixa>
      <Transicao cor={ROXO}>A voz preparou o caminho. No dia seguinte, o Senhor aparece na estrada — e João aponta: “Eis!”</Transicao>
    </section>
  );
}

function Parte5() {
  return (
    <section id="parte-5" className="eb-pg">
      <TituloParte id="parte-5" n="05" cor={OURO} titulo={<>II · O testemunho do <span style={{ color: OURO }}>Cordeiro</span> e do <span style={{ color: OURO }}>Filho</span></>} sub="“Eis o Cordeiro de Deus” (1.29-30 e 1.34) · 🔑 1.29" />
      <Versiculo refx="João 1.29">Eis o Cordeiro de Deus, que tira o pecado do mundo!</Versiculo>
      <P capitular>
        “No dia seguinte, João viu Jesus vindo em sua direção.” Não há trombetas, nem coroas, nem multidões. Um homem caminha pela margem do rio. E João, que no dia anterior dissera apenas “não sou”, agora faz a declaração mais importante da sua vida: <M>“Eis o Cordeiro de Deus!”</M>
      </P>
      <P>
        Para um judeu daquele tempo, a palavra “cordeiro” tinha cheiro de altar e de sangue. Lembrava a Páscoa no Egito, quando o sangue de um cordeiro nas portas livrou da morte os primogênitos de Israel. Lembrava os sacrifícios diários do templo. Lembrava a profecia de Isaías sobre o Servo que seria levado “como cordeiro ao matadouro”.<Nota id="carson-joao" texto="Sobre os possíveis panos de fundo da expressão “Cordeiro de Deus” (o cordeiro pascal, os sacrifícios e o Servo de Isaías 53), ver o comentário de Carson a João 1.29." /> Todas essas linhas convergem para Jesus.
      </P>
      <TrilhaDoCordeiro />
      <Caixa tipo="grego">
        “Que tira” traduz <Gr>ὁ αἴρων</Gr>: “aquele que levanta e carrega para longe”. O verbo está no presente: tirar o pecado é a obra característica do Cordeiro. E repare que João diz <B>“o pecado”</B>, no singular (<Gr>τὴν ἁμαρτίαν</Gr>): não apenas alguns pecados, mas todo o peso do pecado humano. E diz <B>“do mundo”</B>: não só de Israel, mas de gente de todas as nações.
      </Caixa>
      <P>
        Mas quem é esse Cordeiro? O espelho responde com o seu par: o mesmo trecho que começa com “Eis o Cordeiro de Deus” (1.29) termina com <M>“este é o Filho de Deus”</M> (1.34). E no meio, João lembra: “Ele existia antes de mim” (1.30) — um eco do prólogo, onde o Verbo era desde o princípio. O Cordeiro que morre é o Filho eterno. Só por isso o seu sacrifício pode valer pelo mundo.
      </P>
      <Caixa tipo="ilustracao">
        No monte Moriá, Isaque perguntou ao pai: “Onde está o cordeiro?” Abraão respondeu: “Deus proverá para si o cordeiro” (Gn 22.7-8). Naquele dia, um carneiro morreu no lugar do filho. Dois mil anos depois, às margens do Jordão, João responde à pergunta de Isaque: “Eis o Cordeiro de Deus!” E desta vez é o próprio Filho que morre no lugar dos filhos.
      </Caixa>
      <Caixa tipo="aplicacao">
        Na conversa evangelística, não pule a cruz. Muitas pessoas aceitam um Jesus mestre, exemplo ou amigo. O texto apresenta primeiro o Cordeiro: alguém que morre no lugar do culpado. Pergunte: “Quem você acha que pode tirar o seu pecado?”
      </Caixa>
      <Transicao cor={OURO}>Como João sabia que aquele homem era o Cordeiro e o Filho? Não foi intuição. Foi revelação — e o centro do espelho nos mostra como ela veio.</Transicao>
    </section>
  );
}

function Parte6() {
  return (
    <section id="parte-6" className="eb-pg">
      <TituloParte id="parte-6" n="06" cor={CIANO} titulo={<>III · O testemunho do <span style={{ color: CIANO }}>Espírito</span></>} sub="Desce e permanece sobre Ele (1.31-33) · 🔑 1.32 · o centro do segundo espelho" />
      <Versiculo refx="João 1.32" cor={CIANO}>Vi o Espírito descer do céu como pomba e permanecer sobre Ele.</Versiculo>
      <P capitular>
        Duas vezes João confessa: <B>“Eu mesmo não o conhecia”</B> (1.31,33). Ele era parente de Jesus, mas não sabia que aquele era o Messias. O que o fez reconhecer? Uma palavra de Deus e um sinal de Deus: “Aquele sobre quem vires o Espírito descer e permanecer, esse é o que batiza com o Espírito Santo” (1.33). João viu, e o sinal se cumpriu.
      </P>
      <Caixa tipo="grego">
        O verbo decisivo é <Gr>ἔμεινεν</Gr>, “permaneceu”. Ele vai se tornar uma das palavras favoritas de João: “permanecei em mim” (15.4). Nos profetas, o Espírito vinha sobre as pessoas para uma tarefa e depois se retirava. Sobre Jesus, Ele <B>desce e permanece</B>. Jesus é o portador definitivo do Espírito — e, por isso, aquele que pode dá-lo a outros.
      </Caixa>
      <AguaEspirito />
      <P>
        Aqui está o contraste que atravessa o texto: João batiza com água; Jesus batiza com o Espírito Santo. O batismo de João era um sinal de preparação e arrependimento; o batismo de Jesus é a própria vida de Deus entrando no ser humano. <M cor={CIANO}>A água pode lavar a pele, mas só o Espírito pode fazer nascer de novo</M> — e é exatamente isso que Jesus dirá a Nicodemos no capítulo 3.
      </P>
      <Caixa tipo="graca">
        Ninguém se batiza com o Espírito a si mesmo. É Jesus quem batiza; é Deus quem dá. A vida nova é dom, não conquista: “não por obras de justiça praticadas por nós, mas segundo a sua misericórdia, Ele nos salvou mediante o lavar regenerador e renovador do Espírito Santo” (Tt 3.5).<Nota id="westminster" texto="Sobre a obra do Espírito na aplicação da redenção e a vocação eficaz, ver a Confissão de Fé de Westminster, caps. VIII e X." />
      </Caixa>
      <Caixa tipo="ilustracao">
        Um balde de água pode limpar um carro por fora, mas não faz o motor funcionar. Para isso é preciso combustível e ignição. A religião exterior pode deixar a vida mais limpa por fora; só o Espírito dá partida a um coração morto.
      </Caixa>
      <Caixa tipo="aplicacao">
        Quando alguém disser “eu já fui batizado” ou “eu sempre fui religioso”, responda com carinho: “Que bom. Mas João diz que existe um batismo que só Jesus dá. Você já pediu a Ele uma vida nova por dentro?”
      </Caixa>
    </section>
  );
}

function Parte7() {
  return (
    <section id="parte-7" className="eb-pg">
      <TituloParte id="parte-7" n="07" cor={VERDE} titulo="Cristo e a grande história" sub="O Cordeiro do Jordão é a resposta a uma pergunta que atravessa a Bíblia inteira." />
      <P capitular>
        Desde o Éden, a Bíblia ensina que o pecado traz morte e que o perdão custa vida. Quando Adão e Eva pecaram, Deus os vestiu com peles de animais (Gn 3.21) — a primeira morte por causa do pecado humano. Depois vieram os altares, a Páscoa, o tabernáculo, o templo. <M cor={VERDE}>Cada cordeiro sacrificado era uma pergunta: quem, afinal, poderá tirar o pecado de verdade?</M> O autor de Hebreus responde que “é impossível que o sangue de touros e de bodes remova pecados” (Hb 10.4). Era preciso um Cordeiro melhor.
      </P>
      <RodaRedencao h={REDENCAO} titulo="A história da redenção em João 1.19-34" />
      <div className="eb-bloco" style={{ padding: '16px 20px', borderRadius: 16, background: a(OURO, 0.08), border: `1px solid ${a(OURO, 0.35)}` }}>
        <div style={kicker(OURO, 11)}>✝️ Cristo no texto</div>
        <div style={{ fontSize: 16, color: '#fff', lineHeight: 1.6, marginTop: 6 }}>{P2.cristo}</div>
      </div>
      <GrandeTroca />
      <Caixa tipo="refletir">
        Se Jesus é o Cordeiro que tira o pecado, que pecado você ainda tenta carregar sozinho — por orgulho, por vergonha ou por achar que precisa pagar primeiro?
      </Caixa>
    </section>
  );
}

function Parte8() {
  return (
    <section id="parte-8" className="eb-pg">
      <TituloParte id="parte-8" n="08" cor={AZUL} titulo="Da página para a vida: evangelizando com João 1.29" sub="Um roteiro de conversa, respostas a objeções e ideias para a cidade e as redes." />
      <Evangelizando
        passos={[
          ['Pergunte', 'Use a pergunta da Parte 01 sobre a culpa e ouça sem interromper.'],
          ['Leia', 'Abram juntos João 1.29-34. Deixe a frase “Eis o Cordeiro” ecoar.'],
          ['Explique', 'Use a trilha do Cordeiro: Moriá, Páscoa, Isaías, Jordão, cruz.'],
          ['Pergunte de novo', '“O que significa para você que alguém possa tirar o seu pecado?”'],
          ['Convide', 'Convide a pessoa a olhar para o Cordeiro e confiar nele hoje.'],
        ]}
        objecoes={[
          ['“Por que Deus precisa de um sacrifício? Não pode simplesmente perdoar?”', 'Todo perdão verdadeiro custa alguma coisa a quem perdoa. Deus é amor e também é justo; Ele não finge que o mal não aconteceu. Na cruz, Ele mesmo paga o preço: “para ser justo e justificador daquele que tem fé em Jesus” (Rm 3.26).'],
          ['“A ideia de sacrifício é primitiva e cruel.”', 'Nas religiões humanas, o homem oferece algo para acalmar os deuses. Na Bíblia é o contrário: Deus providencia o Cordeiro (Gn 22.8) e se entrega por nós. “Nisto consiste o amor: não em que nós tenhamos amado a Deus, mas em que Ele nos amou e enviou o seu Filho” (1Jo 4.10).'],
          ['“Eu pago os meus erros fazendo o bem.”', 'João não disse “eis o homem que tira o próprio pecado”, mas “eis o Cordeiro de Deus que tira o pecado”. Boas obras não apagam dívidas passadas. A salvação é dom da graça: “não de obras, para que ninguém se glorie” (Ef 2.8-9).'],
          ['“Jesus foi um grande exemplo, e isso basta.”', 'Um exemplo mostra o caminho, mas não tira o pecado de ninguém. João apresenta Jesus como o Cordeiro que morre e como o Filho que existia antes dele (1.30,34). Precisamos de um Salvador, não apenas de um modelo.'],
        ]}
        presencial={[
          'Num hospital ou velório, onde a culpa costuma aparecer, ofereça ler João 1.29 com a pessoa.',
          'Em conversas sobre religião, conte a história de Abraão e Isaque e termine com “Eis o Cordeiro”.',
          'Seja uma “voz”: apresente Jesus e indique uma igreja local, sem buscar destaque para você.',
        ]}
        online={[
          'Poste o folheto desta perícope com a pergunta-gancho na legenda.',
          'Faça um carrossel com a “trilha do Cordeiro”: um slide por texto bíblico, terminando em Jo 1.29.',
          'Grave 60 segundos: a pergunta sobre a culpa, o versículo 29 e o convite a olhar para o Cordeiro.',
        ]}
        nota={<Nota id="chapell" texto="Sobre identificar a “condição decaída” do texto e apresentar a graça de Cristo como a sua resposta, ver Chapell, Pregação cristocêntrica." />}
      />
    </section>
  );
}

function Parte9() {
  return (
    <section id="parte-9" className="eb-pg">
      <TituloParte id="parte-9" n="09" cor={OURO} titulo="O convite, a oração e o que fixar" sub="João apontou. Agora é a sua vez de olhar." />
      <Convite
        apelo={P2.apelo}
        texto={<>Volte à pergunta do começo: se alguém lesse em voz alta tudo o que você já fez de errado, quem poderia ficar no seu lugar? A resposta não é uma ideia nem um esforço, é uma pessoa. O Cordeiro de Deus veio até a margem do rio, caminhou até a cruz e levou sobre si o pecado do mundo. <M cor={VERDE}>Você não precisa carregar a sua culpa nem mais um dia.</M> Olhe para Ele.</>}
        oracao="Senhor Deus, eu reconheço que pequei contra Ti e que não consigo tirar a minha própria culpa. Obrigado porque providenciaste o Cordeiro. Eu creio que Jesus, o Teu Filho, morreu no meu lugar e levou o meu pecado. Eu paro de oferecer as minhas obras e confio somente nele. Batiza-me com o Teu Espírito e dá-me uma vida nova. Em nome de Jesus, o Cordeiro de Deus. Amém."
        fixar={[
          'O evangelista é uma voz: aponta para Cristo e sai de cena (1.23).',
          'Jesus é o Cordeiro de Deus, cumprimento de todos os sacrifícios (1.29).',
          'Ele tira o pecado — não nós; a salvação é somente pela graça (Ef 2.8-9).',
          'O Cordeiro é o Filho eterno, que existia antes de João (1.30,34).',
          'Só Jesus batiza com o Espírito e dá vida nova por dentro (1.33).',
        ]}
        grupo="1. Por que João fez questão de dizer “Eu não sou”? O que isso ensina sobre o nosso testemunho? · 2. Que textos do Antigo Testamento ajudam a entender a expressão “Cordeiro de Deus”? · 3. Qual a diferença entre ser religioso por fora e ser batizado pelo Espírito por dentro?"
        desafio="Escolha uma pessoa que esteja carregando culpa ou arrependimento. Faça a pergunta-gancho, leia com ela João 1.29 e conte a história de Gn 22. Depois, ore por ela durante sete dias."
      />
    </section>
  );
}

export default function EvangelismoJoao02EbookPage() {
  limpar();
  return (
    <div className="eb sem-justificar" lang="pt-BR">
      <style>{CSS_EBOOK}</style>
      <Capa
        etiqueta="E-book · João 1.19-34"
        textura="ἴδε ὁ ἀμνὸς τοῦ θεοῦ ὁ αἴρων τὴν ἁμαρτίαν τοῦ κόσμου · ἐγὼ φωνὴ βοῶντος ἐν τῇ ἐρήμῳ · τεθέαμαι τὸ πνεῦμα καταβαῖνον ὡς περιστερὰν"
        destaque="ὁ ἀμνὸς τοῦ θεοῦ"
        destaqueSub="o Cordeiro de Deus · João 1.29"
        serie="Pregando o Novo Testamento · Evangelho de João · Perícope 2"
        titulo="Eis o Cordeiro de Deus"
        tema={P2.ideia}
        descricao="Um estudo para ler, pregar e compartilhar: os dois espelhos do texto, o esboço homilético, a trilha do Cordeiro na Bíblia e um roteiro prático para anunciar o evangelho."
      />
      <Sumario partes={PARTES} />
      <Parte1 />
      <Parte2 />
      <Parte3 />
      <Parte4 />
      <Parte5 />
      <Parte6 />
      <Parte7 />
      <Parte8 />
      <Parte9 />
      <Referencias ids={['carson-joao', 'hendriksen-joao', 'hdl-joao', 'chapell', 'westminster', 'literary-structure', 'gilbert', 'stiles']} notas={NOTAS} />
      <SobreAutor ficha={[
        ['Obra', 'Eis o Cordeiro de Deus · E-book evangelístico de João 1.19-34'],
        ['Série', 'Formação em Evangelismo · Pregando o Novo Testamento · Evangelho de João'],
        ['Texto bíblico', 'Tradução de trabalho a partir do texto grego, preparada para este estudo'],
        ['Estrutura literária', 'Literary Structure of the Bible (quiasmas de João 1.19-28 e 1.29-34)'],
        ['Projeto', 'Bíblia Visual Expositiva · bibliavisual.fabionmiranda.com/evangelismo'],
      ]} />
    </div>
  );
}
