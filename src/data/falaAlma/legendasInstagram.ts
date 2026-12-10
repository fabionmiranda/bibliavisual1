/* ─── Legendas para Instagram do Conselheiro da Alma ──────────────────────────
   Um corpo escrito à mão por data ("MM-DD"). O cabeçalho (título, leitura, pergunta),
   a palavra hebraica, a frase do dia, a assinatura da Bíblia Visual, o link do dia
   (…/devocional/fala-alma/DD-MM-AAAA) e as hashtags são montados a partir do conteúdo. */
import { type ConteudoDia, type EntradaPlano, leituraExtenso } from './index';

export const SITE = 'https://bibliavisual.fabionmiranda.com';

interface LegendaDia {
  abertura: string;
  licoes: string[];   // cada uma já começa com o seu emoji
  cristo: string;
  passos: string[];
  oracao: string;
}

const LEGENDAS: Record<string, LegendaDia> = {
  /* ── Semana 1: "Quando o espírito desfalece" (Sl 140–143) ── */
  '12-01': {
    abertura: 'Tem frase que alguém disse e que não sai da sua cabeça? Davi conheceu essa dor. O Salmo 140 mostra que palavra também pode ser violência.',
    licoes: [
      '🐍 A língua afiada é como veneno: não age na hora, vai trabalhando por dentro (v.3).',
      '🗣️ Davi não discute com quem fere: ele muda de conversa e diz a Deus "tu és o meu Deus" (v.6).',
      '🪖 Deus protege a cabeça no dia da batalha (v.7): ele é o capacete contra as mentiras sobre você.',
    ],
    cristo: 'Jesus foi ultrajado e não revidou; entregou-se ao Pai, que julga retamente (1Pe 2.23). Nele você é perdoado e protegido.',
    passos: [
      'Escreva a frase que te feriu e, embaixo, o Salmo 140.7.',
      'Ore pelo nome de quem falou mal de você.',
      'Hoje, não responda nem repasse o assunto: deixe o veneno parar em você.',
    ],
    oracao: 'Senhor, protege a minha cabeça e não deixes que eu acredite em mentiras sobre mim.',
  },
  '12-02': {
    abertura: 'Você já sofreu uma injustiça e ninguém fez nada? O Salmo 140 termina com uma certeza para quem foi oprimido.',
    licoes: [
      '😤 Os salmos não pedem para fingir que a injustiça é pequena: ensinam a levar a dor para o lugar certo.',
      '🗡️ Davi não pega a espada: ele entrega a causa a Deus (v.9-11). "Eu mesmo resolvo" é um peso que nenhum coração aguenta.',
      '⚖️ "Sei que o SENHOR manterá a causa do oprimido" (v.12). A causa entregue a Deus não fica esquecida.',
    ],
    cristo: 'Jesus, o único inocente, sofreu a maior injustiça e orou: "Pai, perdoa-lhes" (Lc 23.34). Perdoar não é dizer que não doeu; é entregar a Deus o direito de cobrar.',
    passos: [
      'Escreva a injustiça como quem apresenta um caso ao Juiz.',
      'No fim, escreva: "Senhor, entrego esta causa a ti" e leia o Salmo 140.12 em voz alta.',
      'Ore pela pessoa que te feriu, nem que seja uma frase.',
    ],
    oracao: 'Senhor, entrego a ti a minha causa. Livra-me da amargura e da vontade de me vingar.',
  },
  '12-03': {
    abertura: 'Cansado de cair sempre no mesmo lugar? O Salmo 141 é a oração de quem sabe que pode cair e, por isso, ora antes.',
    licoes: [
      '🍯 A tentação nunca chega como veneno: chega como "iguaria" (v.4).',
      '🚪 "Põe guarda, SENHOR, à minha boca; vigia a porta dos meus lábios" (v.3). Quem pede um porteiro para os lábios pede um porteiro para a alma.',
      '🫒 A correção de quem te ama dói, mas é bondade: "será como óleo sobre a minha cabeça" (v.5).',
    ],
    cristo: 'Jesus foi tentado em tudo, mas sem pecado, e por isso podemos chegar com confiança ao trono da graça (Hb 4.15-16).',
    passos: [
      'Ore o Salmo 141.3 de manhã e à noite, como incenso que sobe.',
      'Tire do caminho uma "iguaria" concreta: um app, um horário, um lugar.',
      'Conte sua luta a uma pessoa madura e peça que ela te acompanhe.',
    ],
    oracao: 'Põe guarda, Senhor, à minha boca. Não deixes o meu coração se inclinar para o mal.',
  },
  '12-04': {
    abertura: 'Solidão pesa. O Salmo 142 foi escrito numa caverna, por um Davi fugitivo, escondido e sozinho.',
    licoes: [
      '👀 "Não há quem me reconheça... ninguém que por mim se interesse" (v.4). A Bíblia dá palavras à dor que a gente não consegue dizer.',
      '🧭 "Quando dentro de mim me esmorece o espírito, conheces a minha vereda" (v.3). Quando ninguém sabe por onde você anda, Deus sabe.',
      '🛖 Deus é refúgio e quinhão (v.5): o lugar seguro e a herança que ninguém tira.',
    ],
    cristo: 'Jesus foi abandonado por todos para que nós nunca fôssemos. "De maneira alguma te deixarei, nunca jamais te abandonarei" (Hb 13.5).',
    passos: [
      'Derrame sua queixa diante de Deus: escreva ou fale em voz alta.',
      'Repita o Salmo 142.5: "Tu és o meu refúgio, o meu quinhão".',
      'Mande hoje uma mensagem a alguém de confiança dizendo como você está.',
    ],
    oracao: 'Senhor, tu és o meu refúgio. Tira a minha alma da caverna, para que eu dê graças ao teu nome.',
  },
  '12-05': {
    abertura: 'Cansaço que não é só no corpo, mas na alma? Davi descreve o mesmo: "dentro de mim esmorece o meu espírito" (Sl 143.4).',
    licoes: [
      '🔋 A Bíblia não trata o esgotamento como falta de fé: dá nome a ele e o leva até Deus.',
      '🧠 Davi lembra de propósito: "Lembro-me dos dias de outrora" (v.5). O cansaço apaga a memória; a fé relembra.',
      '🙌 "A ti levanto as mãos; a minha alma anseia por ti, como terra sedenta" (v.6). Terra seca não se irriga sozinha: só recebe a chuva.',
    ],
    cristo: '"Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei" (Mt 11.28). Você descansa porque o peso maior Jesus já carregou.',
    passos: [
      'Escreva três "dias de outrora" em que Deus cuidou de você.',
      'Ore o Salmo 143.6 com as mãos abertas, mesmo que só por um minuto.',
      'Cuide do corpo hoje: durma mais cedo, coma com calma, faça uma pausa sem tela.',
    ],
    oracao: 'Senhor, a minha alma tem sede de ti como terra seca. Vem como chuva sobre mim.',
  },
  '12-06': {
    abertura: 'No Salmo 143 Davi ainda está cansado, mas dá um passo a mais: ele pede a manhã.',
    licoes: [
      '🌅 "Faze-me ouvir, pela manhã, da tua graça" (v.8). A primeira voz do dia dá o tom do dia.',
      '🧭 "Mostra-me o caminho por onde devo andar" (v.8). Quem não sabe o caminho pode conhecer quem guia.',
      '🕊️ "Guie-me o teu bom Espírito por terreno plano" (v.10). Davi não pede só informação: pede um coração ensinável.',
    ],
    cristo: 'O "bom Espírito" que Davi pediu nos foi dado por causa de Jesus. Quando as palavras faltam, o Espírito intercede por nós (Rm 8.26).',
    passos: [
      'Deixe o celular longe da cama esta noite.',
      'Ao acordar, antes de qualquer tela, leia o Salmo 143.8 e ore.',
      'Escreva uma decisão que você precisa tomar e peça: "mostra-me o caminho".',
    ],
    oracao: 'Senhor, faze-me ouvir pela manhã a tua graça. Ensina-me a fazer a tua vontade.',
  },

  /* ── Semana 2: "Grande é o Senhor" (Sl 144–145) ── */
  '12-08': {
    abertura: 'Dezembro chegou rápido, não é? Quando o tempo escorre pelos dedos, o Salmo 144 faz uma pergunta espantosa: por que Deus se importaria comigo?',
    licoes: [
      '🪨 Davi começa pela Rocha: "Bendito seja o SENHOR, rocha minha" (v.1). A segurança dele estava em quem Deus é.',
      '🌫️ "O homem é como um sopro; os seus dias, como a sombra que passa" (v.4). Até um rei. Conquistas não mudam o tamanho de um sopro.',
      '😮 Mesmo assim: "que é o homem para que dele tomes conhecimento?" (v.3). Deus toma conhecimento de você.',
    ],
    cristo: 'Davi pediu: "Abaixa, SENHOR, os teus céus e desce" (v.5). Em Jesus, Deus desceu de verdade: "o Verbo se fez carne e habitou entre nós" (Jo 1.14).',
    passos: [
      'Leia o Salmo 144.1-5 e sublinhe os nomes que Davi dá a Deus.',
      'Escreva três coisas que Deus fez por você neste ano.',
      'Escolha uma pessoa para abençoar neste mês com um gesto simples.',
    ],
    oracao: 'Senhor, sou um sopro, mas tu me conheces pelo nome. Obrigado por teres descido até mim em Jesus.',
  },
  '12-09': {
    abertura: 'No Salmo 144 Davi está cercado de "muitas águas" e, ali mesmo, promete um cântico novo.',
    licoes: [
      '🌊 "Livra-me e salva-me das muitas águas" (v.7). A Bíblia conhece a sensação de água subindo.',
      '🎵 O pedido está no v.7; o cântico, no v.9. Entre os dois, nada mudou ainda. O louvor também é fé que se antecipa.',
      '🏆 Davi canta ao Deus "que dás aos reis a vitória" (v.10). A memória do que Deus fez alimenta o cântico do que ele fará.',
    ],
    cristo: 'A Bíblia termina com um cântico novo ao Cordeiro (Ap 5.9). Jesus desceu às águas da morte e saiu vitorioso. Cada louvor sincero de hoje é ensaio daquele dia.',
    passos: [
      'Escreva numa frase a luta que você está vivendo.',
      'Logo abaixo, escreva um louvor a Deus por quem ele é nessa luta.',
      'Escolha uma música de louvor e cante em voz alta, mesmo sem vontade.',
    ],
    oracao: 'Senhor, antes de ver o fim desta luta, eu quero cantar a ti um cântico novo.',
  },
  '12-10': {
    abertura: 'O Salmo 144 termina com dois "felizes", e o segundo é mais firme que o primeiro.',
    licoes: [
      '🌱 Davi ora por filhos "como plantas viçosas" e filhas "como colunas" (v.12): enraizados e firmes.',
      '🌾 Celeiros cheios e rebanhos multiplicados são bênçãos boas: "bem-aventurado o povo a quem assim sucede" (v.15a).',
      '🏡 Mas a felicidade maior é outra: "bem-aventurado é o povo cujo Deus é o SENHOR!" (v.15b). O presente é bom; quem dá é melhor.',
    ],
    cristo: 'Jesus abriu o Sermão do Monte com a mesma palavra: "Bem-aventurados os humildes de espírito" (Mt 5.3). Em Cristo, até quem tem pouco é feliz, porque tem o próprio Deus.',
    passos: [
      'Leia o Salmo 144.12-15 com alguém da sua casa.',
      'Ore em voz alta por cada criança da família, pelo nome.',
      'Escreva "Feliz é a casa cujo Deus é o Senhor" e coloque num lugar visível.',
    ],
    oracao: 'Senhor, guarda a minha casa. Mas, acima de tudo, sê tu o nosso Deus.',
  },
  '12-11': {
    abertura: 'O Salmo 145 é o último salmo com o nome de Davi no título. Depois de tantas cavernas, o rei termina cantando: "Todos os dias te bendirei" (v.2).',
    licoes: [
      '📅 Todos os dias: inclusive as terças-feiras sem graça. O louvor diário protege a alma do esquecimento.',
      '🔭 "A sua grandeza é insondável" (v.3): não dá para medir. O seu problema tem tamanho; a grandeza de Deus, não.',
      '👨‍👩‍👧 "Uma geração louvará a outra geração as tuas obras" (v.4). Alguém contou para você; agora é a sua vez.',
    ],
    cristo: 'O maior dos feitos de Deus é a cruz e a ressurreição de Jesus (1Co 15.3-4), a história que a igreja conta há dois mil anos. Agora você é um elo dessa corrente.',
    passos: [
      'Até 31/12, diga a Deus todos os dias uma razão para louvá-lo.',
      'Anote essas razões num caderno ou no celular.',
      'Conte a uma criança ou a um jovem como Deus agiu na sua vida.',
    ],
    oracao: 'Eu te exalto, ó Deus meu e Rei. Todos os dias quero te bendizer, também nos dias comuns.',
  },
  '12-12': {
    abertura: 'Se você caiu de novo e está cansado de si mesmo, o Salmo 145 descreve o rosto de Deus para você.',
    licoes: [
      '💛 "Benigno e misericordioso é o SENHOR, tardio em irar-se e de grande clemência" (v.8).',
      '🌍 "O SENHOR é bom para todos" (v.9). Pensar "comigo é diferente" é dizer que o seu pecado é maior que a misericórdia de Deus.',
      '🤲 "O SENHOR sustém os que vacilam e apruma todos os prostrados" (v.14). O Rei eterno vai até o chão para levantar.',
    ],
    cristo: 'Na parábola do filho pródigo, o pai "compadecido dele, correndo, o abraçou" (Lc 15.20). Na cruz, Jesus pagou o preço para que esse abraço fosse justo.',
    passos: [
      'Confesse a Deus, com palavras simples, a queda que te envergonha.',
      'Leia o Salmo 145.8-9 em voz alta trocando "todos" pelo seu nome.',
      'Peça a um irmão de confiança que ore e te acompanhe (Tg 5.16).',
    ],
    oracao: 'Senhor, eu caí de novo, mas tu levantas os que estão no chão. Obrigado por correres ao meu encontro.',
  },
  '12-13': {
    abertura: 'Às vezes a oração parece bater no teto? O Salmo 145 termina com uma frase para você: "Perto está o SENHOR de todos os que o invocam" (v.18).',
    licoes: [
      '👀 "Em ti esperam os olhos de todos, e tu, a seu tempo, lhes dás o alimento" (v.15). É o tempo dele, não o nosso.',
      '✋ "Abres a mão e satisfazes de benevolência a todo vivente" (v.16). Deus não tem a mão fechada.',
      '🫂 O Deus de grandeza insondável (v.3) é o Deus que está perto (v.18), de quem o invoca "em verdade", sem máscaras.',
    ],
    cristo: 'Jesus é Emanuel, Deus conosco (Mt 1.23). Pelo sangue de Cristo, nós que estávamos longe fomos aproximados (Ef 2.13).',
    passos: [
      'Sente-se num lugar tranquilo, com as mãos abertas sobre os joelhos.',
      'Diga a Deus, com sinceridade, como você realmente está.',
      'Entregue uma necessidade concreta e termine com: "a seu tempo, Senhor".',
    ],
    oracao: 'Senhor, venho como estou, sem máscaras. Obrigado porque em Jesus estás perto de mim.',
  },
};

const NUMEROS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'];

/** "12-01" + 2026 → "01-12-2026" (dia-mês-ano), o final da URL de cada dia. */
export const slugDataCompleta = (data: string, ano: number) => `${data.slice(3)}-${data.slice(0, 2)}-${ano}`;
export const urlDoDia = (data: string, ano: number) => `${SITE}/devocional/fala-alma/${slugDataCompleta(data, ano)}`;

export const temLegendaInstagram = (data: string) => data in LEGENDAS;

/** Legenda pronta para copiar e colar no Instagram. */
export function legendaInstagram(e: EntradaPlano, c: ConteudoDia, ano = new Date().getFullYear()): string | null {
  const l = LEGENDAS[c.data];
  if (!l) return null;
  const leitura = leituraExtenso(e.leitura ?? '');
  const salmo = e.trechos[0]?.[0];
  const [dd, mm] = [c.data.slice(3), c.data.slice(0, 2)];
  const p = c.palavra;
  const blocos = [
    `${c.emoji} ${c.titulo.toUpperCase()}\n📖 ${leitura} · Devocional Conselheiro da Alma · ${dd}/${mm}/${ano}`,
    `❓ ${c.pergunta}`,
    l.abertura,
    `📌 O que o salmo ensina:\n\n${l.licoes.join('\n\n')}`,
    p ? `🔤 Palavra hebraica do dia: ${p.translit} (${p.hebraico}) = "${p.raiz_sentido}"` : '',
    `✝️ Em Cristo: ${l.cristo}`,
    `✅ Para praticar hoje:\n${l.passos.map((s, i) => `${NUMEROS[i]} ${s}`).join('\n')}`,
    `🙏 Ore comigo: "${l.oracao}"`,
    `💬 Frase do dia:\n"${c.frase_do_dia}"`,
    '💌 Marque alguém que precisa ler isso hoje e salve para reler depois.',
    '━━━━━━━━━━━━━━',
    `📘 Bíblia Visual Expositiva · Devocional Conselheiro da Alma\n365 conversas nos Salmos para o coração cansado`,
    `📲 Leia o devocional completo (8 fases, palavra hebraica e caderno de anotações):\n🔗 ${urlDoDia(c.data, ano)}`,
    `#ConselheiroDaAlma #BibliaVisual #BibliaVisualExpositiva #Devocional #DevocionalDiario #Salmos${salmo ? ` #Salmo${salmo}` : ''} #PalavraDeDeus #Fe #Oracao #Aconselhamento`,
  ];
  return blocos.filter(Boolean).join('\n\n');
}
