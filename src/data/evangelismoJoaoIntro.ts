// Introduções homiléticas das perícopes de João.
// Cada introdução tem: uma cena do cotidiano, um diálogo (gancho evangelístico)
// entre duas ou mais pessoas, e uma transição que conduz ao tema do texto.

export interface Fala { quem: string; fala: string }
export interface Introducao { cena: string; dialogo: Fala[]; transicao: string }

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
  },
};
