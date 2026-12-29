// Introduções homiléticas das perícopes de João.
// Cada introdução tem: uma cena do cotidiano, um diálogo (gancho evangelístico)
// entre duas ou mais pessoas, e uma transição que conduz ao tema do texto.

export interface Fala { quem: string; fala: string }
// Gancho em forma de pergunta pessoal: uma só pergunta de alto impacto emocional,
// seguida da ponte que leva o ouvinte ao texto.
export interface PerguntaGancho {
  pergunta: string;
  ponte: string;
}
export interface Introducao { cena: string; dialogo: Fala[]; transicao: string; gancho?: PerguntaGancho }

export const JOAO_INTRO_PERICOPES: Record<number, Introducao> = {
  1: {
    cena: "Numa livraria, dois amigos folheiam livros sobre espiritualidade.",
    dialogo: [
      { quem: "Lucas", fala: "Pra mim, Jesus foi um grande mestre. Como Buda, como Gandhi." },
      { quem: "Paulo", fala: "Mas e se Ele não foi apenas alguém que falou sobre Deus… e se Ele foi Deus falando com a gente?" },
      { quem: "Lucas", fala: "Aí muda tudo. Mas quem disse isso?" },
      { quem: "Paulo", fala: "Um homem que andou com Ele por três anos. Ele começa o livro assim: “No princípio era o Verbo…”" },
    ],
    transicao: "Lucas tocou na pergunta decisiva: quem é Jesus? João responde logo na primeira linha do seu Evangelho — e a resposta muda tudo. Vejamos quem é este Verbo.",
    gancho: {
      pergunta: 'Se Deus batesse hoje à porta da sua casa — não um mensageiro, mas Ele mesmo —, você abriria… ou teria medo do que Ele iria ver?',
      ponte: 'Isso não é uma hipótese: João diz que aconteceu. “O Verbo se fez carne e habitou entre nós” (Jo 1.14). Deus veio pessoalmente à porta da humanidade — “veio para o que era seu, e os seus não o receberam. Mas a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus” (Jo 1.11-12). Ele não veio para expor a sua vergonha, mas “cheio de graça e de verdade” (Jo 1.14). A questão não é se Ele veio, mas se você vai abrir a porta. Vejamos quem é este que está à porta.',
    },
  },
  2: {
    cena: "No velório de um conhecido, duas pessoas conversam baixinho no corredor.",
    dialogo: [
      { quem: "Marta", fala: "Ele era uma boa pessoa. Deus vai levar isso em conta, né?" },
      { quem: "Rafael", fala: "E quem decide o que é bom o suficiente?" },
      { quem: "Marta", fala: "Sei lá… a gente faz o que pode." },
      { quem: "Rafael", fala: "Eu também pensava assim, até descobrir que Deus mesmo providenciou um jeito de tirar a nossa culpa." },
    ],
    transicao: "“A gente faz o que pode” — mas o nosso melhor não apaga o nosso pecado. Às margens do Jordão, João Batista apontou para alguém e disse: “Eis o Cordeiro de Deus”. Vejamos por quê.",
    gancho: {
      pergunta: 'Se hoje alguém lesse em voz alta tudo o que você já fez de errado, quem poderia ficar no seu lugar e levar essa culpa por você?',
      ponte: 'João Batista apontou para Jesus e respondeu a essa pergunta: “Eis o Cordeiro de Deus, que tira o pecado do mundo!” (Jo 1.29). No templo, o cordeiro morria no lugar do culpado; agora Deus mesmo providenciou o Cordeiro. João não era o Cristo — era só a voz que prepara o caminho (Jo 1.23). Vejamos o testemunho que ele deu sobre aquele que tira o pecado.',
    },
  },
  3: {
    cena: "Numa roda de amigos depois do trabalho.",
    dialogo: [
      { quem: "Diego", fala: "Cara, eu não consigo acreditar em nada que não posso ver." },
      { quem: "Ana", fala: "Justo. Então que tal ver com os próprios olhos?" },
      { quem: "Diego", fala: "Como assim?" },
      { quem: "Ana", fala: "Ler a história de Jesus por conta própria. Sem igreja, sem pregador. Só você e o texto. Topa?" },
    ],
    transicao: "Ana fez o que Filipe fez com Natanael: diante do ceticismo, não discutiu — convidou: “Vem e vê”. É assim que o evangelho se espalha no primeiro capítulo de João.",
    gancho: {
      pergunta: 'No fundo, quando ninguém está olhando, o que você está buscando de verdade na vida?',
      ponte: 'Foi exatamente isso que Jesus perguntou aos dois que começaram a segui-lo: “Que buscais?” (Jo 1.38). Eles não pediram uma resposta pronta; pediram para estar com Ele: “Rabi, onde moras?” E Jesus respondeu: “Vinde e vede” (Jo 1.39). Quem encontrou o que buscava não conseguiu ficar calado: “Achamos o Messias!” (Jo 1.41). Vejamos como esse encontro acontece.',
    },
  },
  4: {
    cena: "No fim de uma festa de casamento, os garçons recolhem as mesas.",
    dialogo: [
      { quem: "Noiva", fala: "Foi lindo… mas amanhã acaba tudo, né?" },
      { quem: "Tia Rosa", fala: "Toda festa acaba, minha filha." },
      { quem: "Noiva", fala: "Será que existe uma alegria que não acaba?" },
      { quem: "Tia Rosa", fala: "Existe. E, curiosamente, Jesus mostrou isso numa festa de casamento em que o vinho acabou." },
    ],
    transicao: "Toda alegria humana tem prazo de validade. Em Caná, a festa estava prestes a fracassar — até que Jesus entrou em cena.",
    gancho: {
      pergunta: 'O que acabou na sua vida e você tem vergonha de admitir que acabou — a alegria, o amor, a esperança?',
      ponte: 'Numa festa de casamento em Caná, o vinho acabou — e com ele a alegria e a honra da família (Jo 2.3). Maria levou o problema a Jesus e disse aos serventes: “Fazei tudo o que ele vos disser” (Jo 2.5). A água das talhas virou o melhor vinho, guardado “até agora” (Jo 2.10). Ali Jesus manifestou a sua glória, e os discípulos creram (Jo 2.11). Vejamos o que Ele faz quando a nossa alegria se esgota.',
    },
  },
  5: {
    cena: "Na fila do supermercado, uma senhora conversa com o rapaz do caixa.",
    dialogo: [
      { quem: "Dona Célia", fala: "Eu nunca falto à missa. Acho que estou bem com Deus." },
      { quem: "Caio", fala: "E o que a senhora acha que Deus vê quando olha pro coração?" },
      { quem: "Dona Célia", fala: "Ih… aí eu já não sei." },
      { quem: "Caio", fala: "Uma vez Jesus entrou no templo e virou as mesas. Ele não estava contra a religião — estava contra a religião sem coração." },
    ],
    transicao: "Frequentar o templo não é o mesmo que encontrar-se com Deus. No templo de Jerusalém, Jesus mostrou onde Deus de fato se encontra com o homem.",
    gancho: {
      pergunta: 'Se Jesus entrasse hoje no seu coração como entrou no templo, o que Ele derrubaria primeiro?',
      ponte: 'Em Jerusalém, Jesus encontrou o templo transformado em comércio e o purificou com zelo: “Não façais da casa de meu Pai casa de negócio” (Jo 2.16). Mas Ele foi além: disse que o verdadeiro templo era o seu próprio corpo — “Destruí este templo, e em três dias o levantarei” (Jo 2.19). E João acrescenta que Jesus “sabia o que havia no homem” (Jo 2.25). Vejamos o que acontece quando Cristo entra no templo.',
    },
  },
  6: {
    cena: "Um professor universitário conversa com um ex-aluno cristão num café.",
    dialogo: [
      { quem: "Professor", fala: "Eu estudei teologia, conheço a Bíblia. Não preciso de “conversão”." },
      { quem: "Tiago", fala: "Professor, sabe que Jesus disse exatamente isso a um professor de teologia?" },
      { quem: "Professor", fala: "Disse o quê?" },
      { quem: "Tiago", fala: "Que ele precisava nascer de novo." },
    ],
    transicao: "Nicodemos era mestre de Israel, moral e respeitado. Mesmo assim, Jesus lhe disse que não bastava melhorar: era necessário nascer de novo. Vejamos por quê.",
    gancho: {
      pergunta: 'Se você pudesse recomeçar a vida do zero, com uma ficha totalmente limpa, o que daria para ter essa chance?',
      ponte: 'Nicodemos era religioso, respeitado e mestre da lei, mas Jesus lhe disse: “Importa-vos nascer de novo” (Jo 3.7). Não é um esforço para melhorar, é uma vida nova que vem do alto, pelo Espírito (Jo 3.5-8). E não custa o que nós damos, mas o que Deus deu: “Deus amou o mundo de tal maneira que deu o seu Filho unigênito” (Jo 3.16). Vejamos o que é necessário para recomeçar diante de Deus.',
    },
  },
  7: {
    cena: "Dois colegas de trabalho comentam as redes sociais.",
    dialogo: [
      { quem: "Bia", fala: "Viu quantos seguidores o pastor fulano tem? Ele é o cara!" },
      { quem: "Léo", fala: "E se o melhor pregador fosse aquele que some para Jesus aparecer?" },
      { quem: "Bia", fala: "Ninguém pensa assim hoje em dia." },
      { quem: "Léo", fala: "João Batista pensava. Ele disse: “Convém que Ele cresça e que eu diminua”." },
    ],
    transicao: "Num mundo de vitrines e seguidores, João Batista ensina a direção oposta — e mostra que diante do Filho só há dois destinos possíveis.",
    gancho: {
      pergunta: 'Para quem você está vivendo de verdade: para que as pessoas vejam você, ou para que vejam a Jesus?',
      ponte: 'Quando a multidão começou a deixar João Batista para seguir Jesus, os discípulos dele se incomodaram (Jo 3.26). A resposta de João foi uma das frases mais livres da Bíblia: “Convém que ele cresça e que eu diminua” (Jo 3.30). Ele sabia quem vem do alto e o que está em jogo: “Quem crê no Filho tem a vida eterna” (Jo 3.36). Vejamos por que Cristo deve crescer em nós.',
    },
  },
  8: {
    cena: "Num aplicativo de mensagens, uma amiga desabafa tarde da noite.",
    dialogo: [
      { quem: "Carla", fala: "Já tentei relacionamento, viagem, academia, terapia… nada preenche." },
      { quem: "Júlia", fala: "Parece que você está com sede, né?" },
      { quem: "Carla", fala: "Sede de quê?" },
      { quem: "Júlia", fala: "De algo que nenhum poço daqui consegue dar. Jesus conheceu uma mulher assim, perto de um poço." },
    ],
    transicao: "Carla não está sozinha. Ao meio-dia, junto ao poço de Jacó, uma mulher com uma vida inteira de buscas frustradas encontrou alguém que lhe ofereceu água viva.",
    gancho: {
      pergunta: 'Quantas vezes você achou que algo — uma pessoa, uma conquista, um prazer — finalmente ia matar a sua sede… e depois de pouco tempo a sede voltou?',
      ponte: 'Uma mulher foi ao poço ao meio-dia, sozinha, carregando o balde e uma vida de relacionamentos que não a saciaram (Jo 4.16-18). Jesus lhe disse: “Quem beber da água que eu lhe der nunca mais terá sede” (Jo 4.14). Ele conhecia toda a sua história e, mesmo assim, se revelou a ela: “Eu o sou, eu que falo contigo” (Jo 4.26). Vejamos a água que sacia para sempre.',
    },
  },
  9: {
    cena: "No corredor de um hospital, um pai aguarda notícias do filho.",
    dialogo: [
      { quem: "Sr. Antônio", fala: "Se Deus curar meu filho, aí eu acredito." },
      { quem: "Capelão", fala: "E se Deus pedisse que o senhor confiasse nele antes de ver?" },
      { quem: "Sr. Antônio", fala: "Isso é difícil demais." },
      { quem: "Capelão", fala: "É. Um pai passou exatamente por isso com Jesus. Posso ler para o senhor?" },
    ],
    transicao: "Muitos querem ver para crer. Em Caná, um oficial do rei aprendeu a crer na palavra de Jesus antes de ver o milagre.",
    gancho: {
      pergunta: 'Quando alguém que você ama está em perigo e você não pode fazer mais nada, em quem você confia de verdade?',
      ponte: 'Um oficial do rei viu o filho morrendo e caminhou quilômetros para implorar a Jesus (Jo 4.47). Jesus não foi com ele — apenas disse: “Vai, o teu filho vive”. E o texto diz algo extraordinário: “O homem creu na palavra que Jesus lhe disse” (Jo 4.50). Vejamos a fé que descansa na palavra de Cristo.',
    },
  },
  10: {
    cena: "Numa praça, um senhor sentado no banco conversa com um jovem que distribui folhetos.",
    dialogo: [
      { quem: "Seu Jorge", fala: "Já tentei de tudo pra largar a bebida, filho. Não tenho ninguém." },
      { quem: "Mateus", fala: "Há quanto tempo o senhor luta?" },
      { quem: "Seu Jorge", fala: "Uns trinta anos." },
      { quem: "Mateus", fala: "Jesus encontrou um homem que esperava havia trinta e oito. E Ele fez o que ninguém tinha feito." },
    ],
    transicao: "“Não tenho ninguém” — é a frase de muitos hoje. No tanque de Betesda, Jesus se aproxima de um homem sem forças e muda sua história.",
    gancho: {
      pergunta: 'Há quanto tempo você está esperando que alguém venha ajudar você a se levantar… e ninguém vem?',
      ponte: 'Um homem estava paralisado havia trinta e oito anos à beira de um tanque e disse a Jesus: “Senhor, não tenho ninguém” (Jo 5.7). Jesus não lhe ofereceu uma ajuda para chegar à água; deu-lhe uma ordem com poder: “Levanta-te, toma o teu leito e anda” (Jo 5.8). E depois lhe falou do mais grave: “Não peques mais” (Jo 5.14). Vejamos a palavra que levanta quem não tem ninguém.',
    },
  },
  11: {
    cena: "Num grupo de estudos da faculdade, dois alunos discutem religião.",
    dialogo: [
      { quem: "Felipe", fala: "Eu leio a Bíblia como literatura. É um livro bonito." },
      { quem: "Sara", fala: "E se ela foi escrita para te levar a alguém, e não só para ser lida?" },
      { quem: "Felipe", fala: "Levar a quem?" },
      { quem: "Sara", fala: "Jesus disse: “Examinais as Escrituras… são elas que testificam de mim”." },
    ],
    transicao: "É possível conhecer a Bíblia e não conhecer o Senhor da Bíblia. Em João 5, Jesus mostra quem Ele é e por que precisamos vir a Ele.",
    gancho: {
      pergunta: 'Se você morresse esta noite, tem certeza de onde estaria amanhã?',
      ponte: 'Jesus responde a essa pergunta com uma das promessas mais claras da Bíblia: “Quem ouve a minha palavra e crê naquele que me enviou tem a vida eterna, não entra em juízo, mas passou da morte para a vida” (Jo 5.24). Não é um talvez, é um “passou”. E Ele aponta onde encontrar essa certeza: “Examinais as Escrituras… são elas que testificam de mim” (Jo 5.39). Vejamos quem é o Filho que dá a vida.',
    },
  },
  12: {
    cena: "Numa ação social da igreja, voluntários servem sopa.",
    dialogo: [
      { quem: "Voluntária", fala: "Hoje veio muita gente. A comida não vai dar." },
      { quem: "Senhor da fila", fala: "Vocês fazem isso por quê? Pra ganhar gente pra igreja?" },
      { quem: "Pastor", fala: "Fazemos porque Jesus alimentou multidões. Mas Ele queria dar um pão que não acaba." },
      { quem: "Senhor da fila", fala: "Que pão é esse?" },
    ],
    transicao: "A pergunta daquele homem nos leva a uma colina na Galileia, onde cinco mil pessoas famintas viram o que Jesus pode fazer com quase nada.",
    gancho: {
      pergunta: 'Diante do problema que você está enfrentando hoje, o que você tem parece pouco demais?',
      ponte: 'Diante de cinco mil famintos, André olhou para cinco pães e dois peixes e perguntou: “Mas que é isto para tantos?” (Jo 6.9). Jesus tomou o pouco, deu graças e repartiu — e todos comeram e ainda sobrou (Jo 6.11-13). O problema não era o tamanho do lanche, mas em que mãos ele estava. Vejamos o que acontece com o pouco nas mãos de Cristo.',
    },
  },
  13: {
    cena: "Uma mãe conversa com a filha adolescente antes de dormir.",
    dialogo: [
      { quem: "Laura", fala: "Mãe, eu tenho medo de tudo: da prova, do futuro, de perder vocês." },
      { quem: "Mãe", fala: "Eu também tenho medo às vezes, filha." },
      { quem: "Laura", fala: "E o que você faz?" },
      { quem: "Mãe", fala: "Eu lembro de uma noite em que os discípulos estavam no meio da tempestade e ouviram: “Sou eu. Não temais”." },
    ],
    transicao: "Todos atravessamos noites escuras. No mar da Galileia, os discípulos descobriram que a presença de Jesus é maior do que qualquer tempestade.",
    gancho: {
      pergunta: 'Qual é a tempestade que tem tirado o seu sono à noite?',
      ponte: 'Os discípulos remavam no escuro, o mar se agitava e eles estavam com medo — e Jesus ainda não tinha chegado (Jo 6.17-19). Então Ele veio andando sobre as águas e disse: “Sou eu. Não temais” (Jo 6.20). Quando o receberam no barco, chegaram ao destino (Jo 6.21). Vejamos a presença que acalma o medo.',
    },
  },
  14: {
    cena: "Num restaurante, dois executivos conversam depois de uma reunião.",
    dialogo: [
      { quem: "Renato", fala: "Bati todas as metas do ano. E mesmo assim sinto um vazio." },
      { quem: "Sílvio", fala: "Fome de quê, você acha?" },
      { quem: "Renato", fala: "Não sei. Não é de dinheiro." },
      { quem: "Sílvio", fala: "Jesus disse uma frase que me pegou: “Eu sou o pão da vida; quem vem a mim jamais terá fome”." },
    ],
    transicao: "A fome de Renato é a fome de toda alma. Em Cafarnaum, Jesus mostra que só Ele pode saciá-la — e muitos não gostaram do que ouviram.",
    gancho: {
      pergunta: 'O que você já tentou para preencher o vazio da sua alma — e por quanto tempo isso durou?',
      ponte: 'A multidão procurava Jesus porque tinha comido pão e queria mais (Jo 6.26). Jesus lhes disse que o vazio humano não se resolve com pão que perece, e então se apresentou: “Eu sou o pão da vida; o que vem a mim jamais terá fome” (Jo 6.35). Quando muitos foram embora, Pedro respondeu por todos nós: “Senhor, para quem iremos? Tu tens as palavras da vida eterna” (Jo 6.68). Vejamos o pão que sacia a alma.',
    },
  },
  15: {
    cena: "Num almoço de domingo em família.",
    dialogo: [
      { quem: "Irmão", fala: "Lá vem você de novo com esse papo de Jesus." },
      { quem: "Camila", fala: "Eu sei que vocês não acreditam. Mas eu não consigo ficar calada." },
      { quem: "Mãe", fala: "Deixa ela. Ela mudou muito." },
      { quem: "Camila", fala: "Sabiam que nem os irmãos de Jesus acreditavam nele no começo?" },
    ],
    transicao: "Se até a família de Jesus duvidou, não é estranho que as opiniões sobre Ele se dividam. Na festa dos tabernáculos, todos discutiam — até que Jesus se levantou e gritou um convite.",
    gancho: {
      pergunta: 'Se as pessoas mais próximas de você não acreditam no que você crê, a sua fé continua de pé?',
      ponte: 'Nem os irmãos de Jesus criam nele (Jo 7.5), e a cidade inteira discutia: “Ele é bom” ou “Ele engana o povo”? (Jo 7.12). Mas no meio da confusão, “muitos da multidão creram nele” (Jo 7.31). E no último dia da festa, Jesus se levantou e clamou: “Se alguém tem sede, venha a mim e beba” (Jo 7.37). Vejamos as respostas diante da pergunta: quem é Jesus?',
    },
  },
  16: {
    cena: "Num grupo de WhatsApp do bairro, alguém expõe a vida de uma vizinha.",
    dialogo: [
      { quem: "Vizinho 1", fala: "Vocês viram o que a Fulana fez? Que vergonha!" },
      { quem: "Vizinho 2", fala: "Tinha que ser exposta mesmo." },
      { quem: "Regina", fala: "Gente, quem aqui nunca fez algo de que se envergonha?" },
      { quem: "Vizinho 1", fala: "…" },
    ],
    transicao: "O silêncio daquele grupo lembra outro silêncio, no templo de Jerusalém, quando Jesus disse: “Aquele que dentre vós estiver sem pecado, seja o primeiro a lhe atirar pedra”.",
    gancho: {
      pergunta: 'Qual é o pecado que, se todo mundo soubesse, faria você querer sumir?',
      ponte: 'Uma mulher foi arrastada diante de todos, com o seu pecado exposto e as pedras já nas mãos dos acusadores (Jo 8.3-5). Jesus disse: “Aquele que dentre vós estiver sem pecado seja o primeiro que lhe atire pedra” (Jo 8.7) — e um a um foram embora. Restaram só ela e o único sem pecado, que lhe disse: “Nem eu te condeno; vai e não peques mais” (Jo 8.11). Vejamos o perdão que ninguém mais pode dar.',
    },
  },
  17: {
    cena: "Durante uma queda de energia, uma família acende velas na sala.",
    dialogo: [
      { quem: "Pedro (8 anos)", fala: "Pai, por que a gente tem medo do escuro?" },
      { quem: "Pai", fala: "Porque no escuro a gente não sabe para onde está indo." },
      { quem: "Pedro", fala: "E tem gente que vive no escuro sempre?" },
      { quem: "Pai", fala: "Tem, filho. Por isso Jesus disse: “Eu sou a luz do mundo”." },
    ],
    transicao: "A pergunta de uma criança nos leva ao coração do evangelho: sem Cristo, vivemos no escuro. Em João 8, Jesus se apresenta como a luz — e alerta sobre o perigo de rejeitá-la.",
    gancho: {
      pergunta: 'Em que área da sua vida você está andando no escuro, sem saber para onde ir?',
      ponte: 'Jesus se levantou e disse: “Eu sou a luz do mundo; quem me segue não andará nas trevas, mas terá a luz da vida” (Jo 8.12). Mas Ele também advertiu com amor: “Se não crerdes que Eu Sou, morrereis nos vossos pecados” (Jo 8.24). E quando falou assim, “muitos creram nele” (Jo 8.30). Vejamos a luz que mostra o caminho.',
    },
  },
  18: {
    cena: "Na saída de uma reunião de apoio para dependentes químicos.",
    dialogo: [
      { quem: "Marcos", fala: "Eu digo que sou livre, mas não consigo parar." },
      { quem: "Coordenador", fala: "Então quem manda em você?" },
      { quem: "Marcos", fala: "Acho que o vício." },
      { quem: "Coordenador", fala: "Jesus disse algo parecido: “Todo o que comete pecado é escravo do pecado”. Mas Ele também disse como ser livre." },
    ],
    transicao: "Marcos descobriu que liberdade não é fazer o que se quer. Em João 8, Jesus explica a verdadeira escravidão e a verdadeira liberdade.",
    gancho: {
      pergunta: 'Do que você não consegue se libertar — mesmo depois de prometer a si mesmo tantas vezes que ia parar?',
      ponte: 'Os religiosos disseram a Jesus: “Nunca fomos escravos de ninguém” (Jo 8.33). Ele respondeu: “Todo o que comete pecado é escravo do pecado” (Jo 8.34). Mas também deu a saída: “Se, pois, o Filho vos libertar, verdadeiramente sereis livres” (Jo 8.36). Vejamos a verdade que liberta.',
    },
  },
  19: {
    cena: "Numa entrevista de rádio, o locutor conversa com um ouvinte.",
    dialogo: [
      { quem: "Locutor", fala: "Você diz que sua vida mudou. Pode provar?" },
      { quem: "Ouvinte", fala: "Não sei explicar teologia. Só sei que eu era uma pessoa e hoje sou outra." },
      { quem: "Locutor", fala: "Isso não convence ninguém." },
      { quem: "Ouvinte", fala: "Um cego disse quase a mesma coisa: “Uma coisa sei: eu era cego e agora vejo”." },
    ],
    transicao: "O testemunho daquele ouvinte ecoa o de um homem que nasceu cego. Em João 9, vemos olhos abertos pelo poder de Cristo — e corações que continuaram fechados.",
    gancho: {
      pergunta: 'O que você tem medo de perder se assumir Jesus de verdade diante das pessoas?',
      ponte: 'Um cego de nascença foi curado por Jesus, mas os próprios pais não tiveram coragem de dizer quem o curou: “tinham medo dos judeus” e de serem expulsos (Jo 9.22). O filho, ao contrário, perdeu tudo e ainda assim disse: “Uma coisa sei: eu era cego e agora vejo” (Jo 9.25). E, diante de Jesus, confessou: “Creio, Senhor” (Jo 9.38). Vejamos os contrastes entre ver e continuar cego.',
    },
  },
  20: {
    cena: "Um jovem conversa com o avô, que foi pastor de ovelhas no interior.",
    dialogo: [
      { quem: "Gabriel", fala: "Vô, ovelha é bicho burro, né?" },
      { quem: "Avô", fala: "Burro não. Indefeso. Sem pastor, ela se perde e o lobo pega." },
      { quem: "Gabriel", fala: "E o pastor faz o quê?" },
      { quem: "Avô", fala: "O bom pastor conhece cada uma pelo nome. E, se precisar, arrisca a vida por elas." },
    ],
    transicao: "O avô de Gabriel descreveu, sem saber, o que Jesus disse de si mesmo: “Eu sou o bom pastor. O bom pastor dá a vida pelas ovelhas”.",
    gancho: {
      pergunta: 'Quem cuida de você quando você está ferido e perdido — e quem já se aproveitou de você nesses momentos?',
      ponte: 'Jesus contrastou dois tipos de gente: o ladrão, que “vem somente para roubar, matar e destruir”, e Ele mesmo, que veio “para que tenham vida, e a tenham em abundância” (Jo 10.10). E foi além: “Eu sou o bom pastor; o bom pastor dá a vida pelas ovelhas” (Jo 10.11). Vejamos as obras do Pastor que não abandona as suas ovelhas.',
    },
  },
  21: {
    cena: "No ônibus, duas amigas conversam sobre a fé.",
    dialogo: [
      { quem: "Paula", fala: "Tenho medo de perder a salvação toda vez que erro." },
      { quem: "Tânia", fala: "Você acha que é você quem segura Jesus ou Jesus quem segura você?" },
      { quem: "Paula", fala: "Nunca pensei assim." },
      { quem: "Tânia", fala: "Ele disse: “Ninguém as arrebatará da minha mão”." },
    ],
    transicao: "A segurança da salvação não está na força da ovelha, mas na mão do Pastor. Em João 10, Jesus revela quem são suas ovelhas e por que elas estão seguras.",
    gancho: {
      pergunta: 'O que mais assusta você quando pensa no futuro e na morte: perder tudo… ou perder-se?',
      ponte: 'Jesus fez aos que o seguem uma promessa que nada pode desfazer: “Eu lhes dou a vida eterna; jamais perecerão, e ninguém as arrebatará da minha mão” (Jo 10.28). Muitos pegaram pedras para rejeitá-lo (Jo 10.31), mas outros, ouvindo a mesma voz, creram: “E muitos ali creram nele” (Jo 10.42). Vejamos as respostas diante da voz do Pastor.',
    },
  },
  22: {
    cena: "No cemitério, após o enterro, dois primos conversam.",
    dialogo: [
      { quem: "Bruno", fala: "Será que é só isso? A gente morre e acabou?" },
      { quem: "Elisa", fala: "Jesus estava num enterro uma vez. Sabe o que Ele disse?" },
      { quem: "Bruno", fala: "O quê?" },
      { quem: "Elisa", fala: "“Eu sou a ressurreição e a vida. Quem crê em mim, ainda que morra, viverá.” E depois perguntou: “Crês isto?”" },
    ],
    transicao: "A pergunta de Jesus a Marta é a pergunta que Ele faz a cada um de nós diante da morte. Vamos a Betânia, ao túmulo de Lázaro.",
    gancho: {
      pergunta: 'Que perda deixou em você uma dor que até hoje não passou?',
      ponte: 'Marta enterrou o irmão e disse a Jesus o que muitos de nós já dissemos a Deus: “Senhor, se estiveras aqui, meu irmão não teria morrido” (Jo 11.21). Jesus não lhe deu uma explicação; deu-se a si mesmo: “Eu sou a ressurreição e a vida; quem crê em mim, ainda que morra, viverá” (Jo 11.25). E diante do túmulo, “Jesus chorou” (Jo 11.35). Vejamos o que Cristo revela diante da morte.',
    },
  },
  23: {
    cena: "Numa reunião de condomínio tensa.",
    dialogo: [
      { quem: "Síndico", fala: "Alguém vai ter que levar a culpa por esse prejuízo." },
      { quem: "Morador", fala: "Melhor um pagar do que todos pagarem." },
      { quem: "Dona Lúcia", fala: "Vocês sabiam que um sumo sacerdote disse isso sobre Jesus? “Convém que um homem morra pelo povo”." },
      { quem: "Morador", fala: "Sério? E ele estava certo?" },
    ],
    transicao: "Sem perceber, Caifás profetizou o centro do evangelho: a substituição. Vejamos como a conspiração dos homens serviu ao plano de Deus.",
    gancho: {
      pergunta: 'Você já sentiu que alguém morreu no seu lugar ou pagou uma conta que era sua?',
      ponte: 'Os líderes religiosos tramaram a morte de Jesus por medo de perder o poder, e o sumo sacerdote disse sem entender o que dizia: “Convém que morra um só homem pelo povo” (Jo 11.50). João explica: era uma profecia — Jesus morreria não só pela nação, mas para reunir os filhos de Deus dispersos (Jo 11.51-52). O plano dos homens serviu ao plano de Deus. Vejamos as lições dessa conspiração.',
    },
  },
  24: {
    cena: "Numa conversa entre casal sobre o dízimo e a vida na igreja.",
    dialogo: [
      { quem: "Fernando", fala: "Não acha um exagero dar tanto tempo e dinheiro pra igreja?" },
      { quem: "Raquel", fala: "Depende de quanto Jesus vale pra você." },
      { quem: "Fernando", fala: "Hum… nunca coloquei assim." },
      { quem: "Raquel", fala: "Uma mulher quebrou um perfume caríssimo aos pés dele. Alguns acharam desperdício." },
    ],
    transicao: "Fernando fez a mesma pergunta que Judas fez em Betânia. A resposta depende de uma só coisa: quem Jesus é para nós.",
    gancho: {
      pergunta: 'Qual é a coisa mais valiosa que você já entregou a Jesus — ou que você ainda segura com força?',
      ponte: 'Maria quebrou um perfume que valia quase um ano de salário e o derramou aos pés de Jesus (Jo 12.3). Judas reclamou do desperdício — mas, diz João, porque era ladrão (Jo 12.6). E Lázaro, vivo à mesa, era um testemunho tão forte que muitos criam em Jesus por causa dele (Jo 12.11). Vejamos três personagens e três maneiras de olhar para Jesus.',
    },
  },
  25: {
    cena: "Num estádio, dois torcedores comemoram a chegada do novo técnico.",
    dialogo: [
      { quem: "Torcedor 1", fala: "Esse cara vai salvar o time! É o rei!" },
      { quem: "Torcedor 2", fala: "Semana passada vocês queriam a cabeça do outro." },
      { quem: "Torcedor 1", fala: "Torcida é assim, ué." },
      { quem: "Torcedor 2", fala: "Com Jesus foi igual: domingo gritaram “Hosana”, sexta gritaram “Crucifica”." },
    ],
    transicao: "Aplausos podem mudar em poucos dias. Em Jerusalém, a multidão aclamou o Rei — mas será que entendeu que tipo de Rei Ele era?",
    gancho: {
      pergunta: 'Se Jesus entrasse hoje na sua cidade, você estaria no meio da multidão gritando “Hosana”… ou só olhando de longe?',
      ponte: 'Quando Jesus entrou em Jerusalém, a multidão saiu com ramos gritando: “Hosana! Bendito o que vem em nome do Senhor, o Rei de Israel!” (Jo 12.13). Mas Ele não veio num cavalo de guerra; veio num jumentinho, “como está escrito” (Jo 12.14-15). Até os inimigos reconheceram: “O mundo vai após ele” (Jo 12.19). Vejamos os retratos do Rei que chega.',
    },
  },
  26: {
    cena: "Um intercambista estrangeiro conversa com um colega brasileiro.",
    dialogo: [
      { quem: "Kenji", fala: "No meu país quase ninguém conhece Jesus. Eu gostaria de entender quem Ele é." },
      { quem: "Davi", fala: "Sabia que uns estrangeiros pediram exatamente isso: “Queremos ver Jesus”?" },
      { quem: "Kenji", fala: "E Ele recebeu?" },
      { quem: "Davi", fala: "Ele respondeu falando de um grão de trigo que precisa morrer para dar fruto." },
    ],
    transicao: "O pedido de Kenji é o pedido dos gregos em João 12. Para vê-lo de verdade, precisamos olhar para a cruz.",
    gancho: {
      pergunta: 'O que você teria coragem de deixar morrer em você para viver algo muito maior?',
      ponte: 'Uns gregos pediram: “Senhor, queremos ver Jesus” (Jo 12.21). Jesus respondeu falando da sua morte: “Se o grão de trigo, caindo na terra, não morrer, fica ele só; mas, se morrer, produz muito fruto” (Jo 12.24). E prometeu: “Eu, quando for levantado da terra, atrairei todos a mim mesmo” (Jo 12.32). Vejamos os passos de quem quer ver Jesus de verdade.',
    },
  },
  27: {
    cena: "Dois colegas conversam no intervalo do trabalho.",
    dialogo: [
      { quem: "Igor", fala: "Eu até creio em Jesus, mas não conto pra ninguém aqui." },
      { quem: "Simone", fala: "Por quê?" },
      { quem: "Igor", fala: "Vão me zoar, vou perder espaço." },
      { quem: "Simone", fala: "Tinha gente assim no tempo de Jesus: criam, mas amavam mais a aprovação dos homens." },
    ],
    transicao: "O medo da opinião alheia é antigo. No fim do ministério público de Jesus, João nos mostra a incredulidade que endurece e a fé que se esconde.",
    gancho: {
      pergunta: 'O que pesa mais na sua decisão de seguir a Cristo: o que Deus pensa de você… ou o que as pessoas vão pensar?',
      ponte: 'João conta que até muitos líderes creram em Jesus, mas não o confessavam, “porque amaram mais a glória dos homens do que a glória de Deus” (Jo 12.42-43). E Jesus fez o seu último apelo público: Ele não veio para julgar, mas para salvar; porém “a palavra que tenho proferido, essa o julgará no último dia” (Jo 12.47-48). Vejamos as advertências para quem ouve e não decide.',
    },
  },
  28: {
    cena: "Num restaurante, um gerente observa o dono servindo as mesas.",
    dialogo: [
      { quem: "Gerente", fala: "Chefe, o senhor não precisa fazer isso." },
      { quem: "Dono", fala: "Preciso sim. Quem lidera serve." },
      { quem: "Garçom", fala: "Nunca vi patrão assim." },
      { quem: "Dono", fala: "Aprendi com alguém que lavou os pés dos próprios discípulos." },
    ],
    transicao: "O Senhor do universo tirou a capa e pegou uma toalha. No cenáculo, Jesus mostra que precisamos primeiro ser lavados por Ele para depois servir como Ele.",
    gancho: {
      pergunta: 'Existe alguém que feriu você tão fundo que você jamais se imaginaria servindo essa pessoa?',
      ponte: 'Na última ceia, Jesus tomou uma toalha e lavou os pés dos discípulos — inclusive os de Judas, sabendo que ele o trairia (Jo 13.11). A Pedro, disse: “Se eu não te lavar, não tens parte comigo” (Jo 13.8). E deixou um mandamento novo: “Assim como eu vos amei, que também vos ameis uns aos outros” (Jo 13.34). Vejamos o Senhor que lava, conhece e ama até o fim.',
    },
  },
  29: {
    cena: "Num aplicativo de GPS, um motorista se perde numa cidade desconhecida.",
    dialogo: [
      { quem: "Motorista", fala: "O GPS mandou por três caminhos diferentes e todos deram errado!" },
      { quem: "Passageiro", fala: "Sabe que muita gente pensa que para Deus também tem vários caminhos?" },
      { quem: "Motorista", fala: "E não tem?" },
      { quem: "Passageiro", fala: "Jesus foi bem direto: “Eu sou o caminho… ninguém vem ao Pai senão por mim”." },
    ],
    transicao: "Na véspera da cruz, com discípulos perturbados, Jesus não ofereceu um mapa: ofereceu a si mesmo como o caminho.",
    gancho: {
      pergunta: 'Quando o seu coração fica apertado de angústia e medo, para onde você corre?',
      ponte: 'Na noite mais escura, Jesus disse aos discípulos assustados: “Não se turbe o vosso coração” (Jo 14.1). E quando Tomé perguntou pelo caminho, Ele respondeu: “Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai senão por mim” (Jo 14.6). Depois prometeu o Espírito e deixou a sua paz, “não como a dá o mundo” (Jo 14.27). Vejamos as afirmações que acalmam corações perturbados.',
    },
  },
  30: {
    cena: "Num sítio, um agricultor mostra a parreira a um visitante da cidade.",
    dialogo: [
      { quem: "Visitante", fala: "Por que esse galho está seco?" },
      { quem: "Agricultor", fala: "Quebrou do tronco. Ficou bonito por uns dias, mas sem seiva morre." },
      { quem: "Visitante", fala: "Parece gente que vive longe de Deus." },
      { quem: "Agricultor", fala: "Jesus usou essa mesma imagem: “Eu sou a videira, vós, os ramos”." },
    ],
    transicao: "Um galho pode parecer vivo por um tempo, mas sem a videira ele seca. Em João 15, Jesus mostra o segredo de uma vida que dá fruto.",
    gancho: {
      pergunta: 'Você se sente seco por dentro, como um galho cortado, cansado de tentar dar fruto sozinho?',
      ponte: 'Jesus disse: “Eu sou a videira, vós, os ramos. Quem permanece em mim, e eu nele, esse dá muito fruto; porque sem mim nada podeis fazer” (Jo 15.5). Ele não nos chama para fazer força, mas para permanecer nele. E ainda nos chama de amigos: “Vós sois meus amigos” (Jo 15.14). Vejamos os imperativos de quem vive ligado à Videira.',
    },
  },
  31: {
    cena: "Dois jovens voltam de uma noite de evangelismo nas ruas.",
    dialogo: [
      { quem: "Lia", fala: "Falei com dez pessoas e ninguém se converteu. Acho que eu não sirvo pra isso." },
      { quem: "Samuel", fala: "Desde quando é você quem converte alguém?" },
      { quem: "Lia", fala: "Então quem é?" },
      { quem: "Samuel", fala: "Jesus disse que o Espírito convenceria o mundo do pecado, da justiça e do juízo." },
    ],
    transicao: "Lia sentiu o peso que muitos evangelistas sentem. Em João 16, Jesus nos tira esse fardo e mostra a obra do Espírito e a vitória da cruz.",
    gancho: {
      pergunta: 'Qual tristeza você carrega hoje que parece que nunca vai passar?',
      ponte: 'Os discípulos estavam tristes porque Jesus ia partir. Mas Ele prometeu: “A vossa tristeza se converterá em alegria” (Jo 16.20). Anunciou a vinda do Espírito, que convence o mundo do pecado e guia a igreja a toda a verdade (Jo 16.8,13). E terminou: “No mundo tereis aflições; mas tende bom ânimo, eu venci o mundo” (Jo 16.33). Vejamos as obras que transformam a tristeza.',
    },
  },
  32: {
    cena: "Numa UTI, uma enfermeira ouve um paciente orando.",
    dialogo: [
      { quem: "Enfermeira", fala: "O senhor estava orando por quem?" },
      { quem: "Sr. Elias", fala: "Pelos meus netos. Quero que conheçam a Deus." },
      { quem: "Enfermeira", fala: "Bonito. Alguém já orou assim por mim?" },
      { quem: "Sr. Elias", fala: "Jesus orou, minha filha. Na noite antes da cruz, Ele orou por todos os que creriam nele." },
    ],
    transicao: "Antes de ir à cruz, Jesus orou — por si, pelos discípulos e por nós. Entremos nessa oração e descubramos o que é a vida eterna.",
    gancho: {
      pergunta: 'Você sabia que, antes de ir para a cruz, Jesus orou pelo seu nome?',
      ponte: 'Na noite antes de morrer, Jesus orou pelos discípulos — e por mais gente: “Não rogo somente por estes, mas também por aqueles que vierem a crer em mim por meio da sua palavra” (Jo 17.20). Ele pediu ao Pai que os santificasse na verdade e os guardasse, e pôde dizer: “nenhum deles se perdeu” (Jo 17.12). E definiu a vida eterna: “que te conheçam a ti… e a Jesus Cristo” (Jo 17.3). Vejamos os pedidos de Jesus por você.',
    },
  },
  33: {
    cena: "Numa conversa de amigos sobre promessas de Ano-Novo.",
    dialogo: [
      { quem: "Rodrigo", fala: "Este ano eu prometi que ia ser diferente. Durou duas semanas." },
      { quem: "Vanessa", fala: "Pedro prometeu morrer por Jesus e negou três vezes na mesma noite." },
      { quem: "Rodrigo", fala: "Que alívio saber que até ele falhou." },
      { quem: "Vanessa", fala: "Mas, na mesma noite, Jesus não falhou: Ele se entregou por nós." },
    ],
    transicao: "Na noite da prisão, vemos dois quadros lado a lado: a força de Cristo que se entrega e a fraqueza de Pedro que se esconde.",
    gancho: {
      pergunta: 'Em que momento da sua vida você negou Jesus com o seu silêncio, por medo do que iam pensar?',
      ponte: 'Na noite da prisão, Jesus se apresentou aos soldados: “Eu Sou” — e pediu: “deixai ir estes” (Jo 18.5,8). Ele se entregou para que os seus ficassem livres. Enquanto isso, no pátio, Pedro dizia: “Não sou” (Jo 18.17). E mesmo ferido injustamente, Jesus continuou testemunhando a verdade (Jo 18.23). Vejamos as atitudes que contrastam a força de Cristo com a nossa fraqueza.',
    },
  },
  34: {
    cena: "Numa aula de Direito, o professor propõe um caso.",
    dialogo: [
      { quem: "Professor", fala: "Um réu inocente, um juiz que sabe disso, e uma multidão pressionando. O que o juiz deve fazer?" },
      { quem: "Aluna", fala: "Soltar o inocente, claro." },
      { quem: "Professor", fala: "Pilatos sabia disso. E mesmo assim condenou Jesus." },
      { quem: "Aluno", fala: "E soltou quem no lugar?" },
    ],
    transicao: "Barrabás saiu livre porque Jesus foi condenado. Diante de Pilatos, todos precisam responder: que farei com Jesus?",
    gancho: {
      pergunta: 'Se a sua vida fosse julgada hoje, quem você gostaria que estivesse no banco dos réus no seu lugar?',
      ponte: 'Pilatos interrogou Jesus e declarou três vezes: “Não acho nele crime algum” (Jo 18.38). Jesus disse: “O meu reino não é deste mundo” (Jo 18.36). E mesmo assim o inocente foi condenado, enquanto o culpado Barrabás foi solto (Jo 18.40). Nem Pilatos tinha a última palavra: “Nenhuma autoridade terias sobre mim, se de cima não te fosse dada” (Jo 19.11). Vejamos o Rei julgado no lugar dos culpados.',
    },
  },
  35: {
    cena: "Num banco, um cliente recebe a notícia de que sua dívida foi quitada por outra pessoa.",
    dialogo: [
      { quem: "Gerente", fala: "Senhor, sua dívida está zerada." },
      { quem: "Cliente", fala: "Impossível. Eu devia uma fortuna!" },
      { quem: "Gerente", fala: "Alguém pagou tudo. Está escrito aqui: quitado." },
      { quem: "Cliente", fala: "Quem faria isso por mim?" },
    ],
    transicao: "Na cruz, Jesus pronunciou uma palavra que significa exatamente isso — “quitado”: “Está consumado”. Vejamos o que foi consumado no Calvário.",
    gancho: {
      pergunta: 'O que você ainda acha que precisa fazer para Deus aceitar você?',
      ponte: 'Na cruz, depois de cumprir cada detalhe da Escritura, Jesus disse uma só palavra no grego: “Tetélestai” — “Está consumado!” (Jo 19.30). Era o termo usado para uma dívida paga por completo. Não falta nada a acrescentar; somos salvos pela graça, mediante a fé, e não por obras (Ef 2.8-9). Vejamos o que foi consumado no Calvário.',
    },
  },
  36: {
    cena: "Num grupo de estudos de história, alunos discutem fatos antigos.",
    dialogo: [
      { quem: "Aluno", fala: "Ressurreição é mito. Ninguém volta dos mortos." },
      { quem: "Professora", fala: "E como explicar o túmulo vazio e testemunhas dispostas a morrer pelo que viram?" },
      { quem: "Aluno", fala: "Alucinação coletiva?" },
      { quem: "Aluna", fala: "Engraçado: a primeira testemunha foi uma mulher que achava que tinham roubado o corpo." },
    ],
    transicao: "Maria Madalena não foi ao túmulo esperando uma ressurreição. Mas ali ela ouviu seu nome — e tudo mudou.",
    gancho: {
      pergunta: 'Diante do túmulo de quem você ama, que esperança você realmente tem?',
      ponte: 'Maria Madalena chorava junto a um túmulo vazio, achando que tinham roubado o corpo do Senhor (Jo 20.13). Mas os lençóis estavam dobrados em ordem, e o discípulo “viu e creu” (Jo 20.8). Então uma voz a chamou pelo nome: “Maria!” — e ela correu para anunciar: “Vi o Senhor!” (Jo 20.16,18). Vejamos as evidências de que Jesus está vivo.',
    },
  },
  37: {
    cena: "Num podcast, dois apresentadores conversam sobre fé e ciência.",
    dialogo: [
      { quem: "Apresentador 1", fala: "Eu só creio no que posso tocar." },
      { quem: "Apresentador 2", fala: "Você teria se dado bem com Tomé." },
      { quem: "Apresentador 1", fala: "Quem?" },
      { quem: "Apresentador 2", fala: "Um discípulo que disse: “Se eu não vir… não crerei”. Uma semana depois, ele chamou Jesus de “Senhor meu e Deus meu”." },
    ],
    transicao: "João termina seu Evangelho com o cético mais famoso da Bíblia — e com uma declaração de por que o livro foi escrito.",
    gancho: {
      pergunta: 'Que dúvida sobre Deus você nunca teve coragem de dizer em voz alta?',
      ponte: 'Tomé teve coragem: “Se eu não vir nas suas mãos o sinal dos cravos… de modo algum crerei” (Jo 20.25). Jesus não o desprezou; veio, ofereceu-lhe as mãos e disse: “Não sejas incrédulo, mas crente” (Jo 20.27). E Tomé caiu em adoração: “Senhor meu e Deus meu!” (Jo 20.28). João conclui: tudo isso foi escrito “para que creiais… e, crendo, tenhais vida” (Jo 20.31). Vejamos as transformações que o Cristo vivo produz.',
    },
  },
  38: {
    cena: "Num porto, dois pescadores voltam com o barco vazio.",
    dialogo: [
      { quem: "Zé", fala: "A noite inteira e nada. Nem um peixe." },
      { quem: "Tonho", fala: "Tem dias que parece que o esforço não vale nada." },
      { quem: "Zé", fala: "Meu avô dizia que Jesus encontrou uns pescadores assim." },
      { quem: "Tonho", fala: "E o que Ele fez?" },
    ],
    transicao: "Depois da ressurreição, Pedro voltou ao barco — e à frustração. Até que alguém na praia falou, e a rede se encheu.",
    gancho: {
      pergunta: 'Você já trabalhou a noite inteira da sua vida… e voltou de mãos vazias?',
      ponte: 'Pedro e os outros pescaram a noite toda e não apanharam nada (Jo 21.3). Ao amanhecer, um homem na praia mandou lançar a rede do outro lado — e ela se encheu tanto que não conseguiam puxá-la (Jo 21.6). Então o discípulo amado gritou: “É o Senhor!” (Jo 21.7). Vejamos o que muda quando Cristo se manifesta no meio do nosso fracasso.',
    },
  },
  39: {
    cena: "Um jovem afastado da igreja conversa com um antigo líder.",
    dialogo: [
      { quem: "Henrique", fala: "Depois de tudo o que fiz, não tenho cara de voltar." },
      { quem: "Líder", fala: "Você sabe o que Jesus fez com Pedro depois que ele o negou três vezes?" },
      { quem: "Henrique", fala: "Deve ter tirado ele do grupo." },
      { quem: "Líder", fala: "Não. Fez três perguntas, deu uma missão e disse: “Segue-me”." },
    ],
    transicao: "A história de Pedro não termina na negação. À beira do mar, Cristo restaura, comissiona e chama — e faz o mesmo hoje.",
    gancho: {
      pergunta: 'Existe um fracasso seu que você acha que Deus nunca vai esquecer?',
      ponte: 'Pedro tinha negado Jesus três vezes. À beira do mar, Jesus não o humilhou; perguntou três vezes: “Simão, filho de João, tu me amas?” (Jo 21.15-17). Três perguntas para curar três negações. E terminou com o mesmo convite do primeiro dia: “Segue-me” (Jo 21.19). Vejamos como Cristo restaura quem caiu.',
    },
  },
};
