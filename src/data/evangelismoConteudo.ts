// Conteúdo didático da área de Evangelismo.
// Cada bloco traz notas de rodapé que apontam para REFERENCIAS (evangelizacaoReferencias.ts).

export interface Nota { ref: string; texto: string }
export interface Bloco {
  titulo: string;
  ref?: string;
  texto: string;
  pontos?: string[];
  notas?: Nota[];
}

// ─── 1. TEORIA ──────────────────────────────────────────────────
export const TEORIA: Bloco[] = [
  {
    titulo: 'O que é evangelizar',
    ref: '1Co 15.1-4; Rm 1.16',
    texto:
      'Evangelizar é **anunciar fielmente a boa notícia do que Deus fez em Cristo** — sua vida perfeita, morte substitutiva e ressurreição corporal — chamando pecadores ao arrependimento e à fé. **O conteúdo é o evangelho; o resultado pertence a Deus.**',
    pontos: [
      'Evangelizar não é apenas viver bem: **o evangelho é uma mensagem que precisa ser falada** (Rm 10.14-17).',
      'Evangelizar não é o mesmo que converter: semeamos e regamos, **Deus dá o crescimento** (1Co 3.6-7).',
      'Evangelizar não é vender um benefício: **é proclamar um Rei e chamar à rendição** (Mc 1.14-15).',
    ],
    notas: [
      { ref: 'dever-evang', texto: 'Dever distingue a evangelização de coisas que muitas vezes são confundidas com ela — imposição, testemunho pessoal, ação social, apologética e os próprios resultados — e a define como a proclamação fiel das boas-novas.' },
      { ref: 'stiles', texto: 'Stiles define evangelização como ensinar o evangelho com o objetivo de persuadir: há conteúdo (o evangelho), há método (ensinar, anunciar) e há intenção (persuadir).' },
      { ref: 'packer', texto: 'Packer insiste que evangelização se define pela mensagem anunciada, e não pelos resultados obtidos; o sucesso do evangelista é a fidelidade.' },
    ],
  },
  {
    titulo: 'Salvos somente pela graça',
    ref: 'Ef 2.8-9; Tt 3.5; Rm 3.24',
    texto:
      '“Porque **pela graça sois salvos, mediante a fé; e isto não vem de vós; é dom de Deus; não de obras**, para que ninguém se glorie” (Ef 2.8-9). Evangelizar não é ensinar pessoas a merecerem o céu, mas anunciar o que Cristo já fez por pecadores que nada merecem.',
    pontos: [
      'Não somos salvos por obras de justiça, mas **segundo a sua misericórdia** (Tt 3.5).',
      'Somos justificados **gratuitamente, por sua graça**, mediante a redenção em Cristo (Rm 3.24).',
      'Até a fé é dom de Deus: por isso o evangelista **convida com confiança e não com pressão**.',
    ],
    notas: [
      { ref: 'westminster', texto: 'A Confissão (cap. XI) ensina que Deus justifica gratuitamente os que chama, não por qualquer coisa neles operada ou por eles feita, mas somente por causa de Cristo, imputando-lhes a sua obediência e satisfação.' },
      { ref: 'gilbert', texto: 'Gilbert ressalta que a resposta ao evangelho não é um esforço moral, mas fé em Cristo e arrependimento: confiar naquilo que Ele fez em nosso lugar.' },
    ],
  },
  {
    titulo: 'Sem a Palavra é impossível conhecer a Deus',
    ref: 'Rm 10.17; 2Tm 3.15; 1Co 1.21',
    texto:
      'Ninguém chega a conhecer a Deus de forma salvadora pela intuição, pela natureza ou pela experiência. **A fé vem pela pregação, e a pregação, pela palavra de Cristo** (Rm 10.17). Por isso o evangelismo bíblico sempre abre a Bíblia.',
    pontos: [
      'As Sagradas Letras **podem tornar-te sábio para a salvação** pela fé em Cristo Jesus (2Tm 3.15).',
      'O mundo **não conheceu a Deus por sua própria sabedoria**; aprouve a Deus salvar pela loucura da pregação (1Co 1.21).',
      'Somos regenerados **pela palavra de Deus, a qual vive e é permanente** (1Pe 1.23).',
    ],
    notas: [
      { ref: 'westminster', texto: 'A Confissão (cap. I) afirma que a luz da natureza e as obras da criação não bastam para dar o conhecimento de Deus necessário para a salvação; por isso aprouve ao Senhor revelar-se e registrar essa revelação nas Escrituras.' },
      { ref: 'lloyd-jones', texto: 'Lloyd-Jones insiste que a primazia da pregação decorre da natureza do problema humano: o homem precisa ouvir a verdade de Deus revelada na Escritura, e não apenas receber ajuda ou conselhos.' },
    ],
  },
  {
    titulo: 'Por que evangelizamos',
    ref: 'Mt 28.18-20; 2Co 5.14; Rm 9.1-3',
    texto:
      'O motor da evangelização não é culpa nem ativismo, mas **a glória de Deus, o amor de Cristo que nos constrange e a compaixão pelos perdidos**.',
    pontos: [
      'Pela glória de Deus — que todas as nações o adorem (Sl 67; Ap 7.9-10).',
      'Por obediência — é uma ordem do Cristo ressurreto (Mt 28.19).',
      'Por amor ao próximo — o juízo é real e o evangelho é a única esperança (Jo 3.36).',
      'Por gratidão — quem foi alcançado pela graça não consegue calar (At 4.20).',
    ],
    notas: [
      { ref: 'piper', texto: '“Missões existem porque a adoração não existe.” Para Piper, a adoração é ao mesmo tempo o combustível e o alvo das missões: buscamos as nações porque Deus é digno de ser adorado por elas.' },
      { ref: 'spurgeon-risca', texto: 'No sermão “The wailing of Risca”, Spurgeon exorta: se pecadores forem condenados, que ao menos saltem para o inferno por cima dos nossos corpos — expressão da urgência e do amor que movem o evangelista.' },
    ],
  },
  {
    titulo: 'Soberania de Deus e responsabilidade humana',
    ref: 'Jo 6.37,44; At 18.9-10; 2Tm 2.10',
    texto:
      '**A doutrina da eleição não esfria a evangelização — ela a garante.** Deus escolheu os fins (salvar um povo) e os meios (a pregação do evangelho). Por isso **pregamos com ousadia e oramos com dependência**.',
    pontos: [
      'Ousadia: “tenho muito povo nesta cidade” (At 18.10). O sucesso não depende da nossa eloquência.',
      'Seriedade: o chamado é sincero e universal — “arrependei-vos e crede” (At 17.30).',
      'Humildade: só o Espírito regenera (Jo 3.5-8); nós somos instrumentos.',
    ],
    notas: [
      { ref: 'packer', texto: 'Packer chama a relação entre soberania divina e responsabilidade humana de “antinomia”: duas verdades bíblicas aparentemente opostas que devem ser cridas juntas. A soberania de Deus é a esperança do evangelista, não a sua desculpa.' },
      { ref: 'westminster', texto: 'A Confissão (cap. X) ensina que Deus chama eficazmente os eleitos “por sua Palavra e por seu Espírito” — a Palavra pregada é o meio ordinário da vocação.' },
    ],
  },
  {
    titulo: 'A igreja local: marca de uma igreja saudável',
    ref: 'Ef 4.11-12; 1Pe 2.9; At 8.4',
    texto:
      'A Grande Comissão foi dada à Igreja. Pastores equipam, mas **todos os crentes são testemunhas**. Em Atos 8.4, os dispersos “iam por toda parte pregando a palavra” — eram membros comuns.',
    pontos: [
      'A igreja local é o “ponto de chegada” do evangelismo: novos convertidos são batizados e discipulados (At 2.41-42).',
      'O testemunho coletivo — o amor entre irmãos — confirma a mensagem pessoal (Jo 13.35).',
      'Uma igreja saudável cria uma **cultura de evangelismo**, e não apenas programas de evangelismo.',
    ],
    notas: [
      { ref: 'dever-nove', texto: 'Dever inclui uma compreensão bíblica da evangelização entre as nove marcas de uma igreja saudável, ao lado do evangelho e da conversão: a forma como uma igreja evangeliza revela o que ela crê sobre o evangelho.' },
      { ref: 'stiles', texto: 'Stiles diferencia “cultura de evangelismo” (todos os membros falando de Cristo como parte da vida normal da igreja) de “programas de evangelismo” (eventos isolados que tendem a terceirizar a tarefa).' },
    ],
  },
  {
    titulo: 'O Espírito Santo e a oração',
    ref: 'Jo 16.8; At 1.8; Cl 4.2-4',
    texto:
      'É o Espírito quem convence do pecado, da justiça e do juízo. Por isso **a evangelização começa de joelhos**: oramos por portas abertas, por clareza e por corações abertos (At 16.14).',
    notas: [
      { ref: 'piper', texto: 'Piper descreve a oração como um “rádio de comunicação em tempo de guerra”: não é um interfone doméstico para pedir conforto, mas o meio pelo qual a igreja em missão pede recursos ao seu Comandante.' },
    ],
  },
  {
    titulo: 'Lições da história',
    ref: 'Hb 13.7',
    texto:
      'Os grandes despertamentos e movimentos missionários nasceram da união entre **teologia sólida e paixão pelos perdidos**.',
    pontos: [
      'Os reformadores recuperaram o evangelho da graça e, a partir de Genebra, enviaram pregadores à França.',
      'Whitefield e Edwards uniram pregação ardente e convicção da soberania de Deus.',
      'William Carey (1792) mostrou que a Grande Comissão ainda obriga a igreja e que é dever usar meios para alcançar os povos.',
      'Spurgeon pregava a multidões e treinava seus alunos para pregar ao ar livre.',
    ],
    notas: [
      { ref: 'ferreira', texto: 'Franklin Ferreira apresenta, em perfis biográficos, como piedade, teologia e missão andaram juntas na história da igreja, da patrística aos missionários modernos.' },
      { ref: 'carey', texto: 'No “Enquiry”, Carey argumenta que a ordem de Mt 28.19 não se limitou aos apóstolos e propõe meios práticos — oração, sociedades missionárias e envio de missionários.' },
      { ref: 'murray', texto: 'Murray distingue avivamento (obra soberana do Espírito) de revivalismo (técnicas humanas para produzir decisões), alertando contra métodos que fabricam resultados.' },
    ],
  },
];

// ─── 2. MENSAGEM ─────────────────────────────────────────────────
export const MENSAGEM_NOTAS: Nota[] = [
  { ref: 'gilbert', texto: 'Gilbert resume o evangelho em quatro perguntas: Quem nos criou e a quem prestamos contas? (Deus). Qual é o nosso problema? (o homem pecador). Qual é a solução de Deus? (Cristo). Como eu posso ser incluído? (resposta de fé e arrependimento).' },
  { ref: 'dever-evang', texto: 'Dever recomenda que o evangelista seja honesto sobre o custo, urgente quanto à decisão e alegre quanto à mensagem.' },
];

export const ERROS_MENSAGEM = [
  { erro: 'Evangelho sem pecado', fix: '**Sem a má notícia, a boa notícia não faz sentido.** Fale de santidade e de culpa.' },
  { erro: 'Evangelho da prosperidade', fix: '**Cristo não é meio para bênçãos; Ele é a bênção** (Fp 3.8).' },
  { erro: 'Evangelho sem arrependimento', fix: '**Fé salvadora sempre vem com mudança de mente e direção** (Lc 24.47).' },
  { erro: 'Evangelho sem custo', fix: '**Jesus mandou calcular o custo** (Lc 14.25-33). Seja honesto.' },
  { erro: 'Evangelho moralista', fix: '“Seja melhor” não é evangelho; **“Cristo fez por você” é.** Somos salvos pela graça, não por obras (Ef 2.8-9).' },
  { erro: 'Evangelho sem Bíblia', fix: 'Experiências e emoções não substituem a Escritura: **a fé vem pelo ouvir a palavra de Cristo** (Rm 10.17).' },
];

export const ERROS_NOTAS: Nota[] = [
  { ref: 'nicodemus', texto: 'Augustus Nicodemus analisa como a teologia da prosperidade e o pragmatismo esvaziaram a pregação do evangelho em boa parte do movimento evangélico brasileiro.' },
  { ref: 'murray', texto: 'Murray mostra como a ênfase em “decisões” produzidas por apelos e técnicas gerou falsas conversões e confusão sobre a obra do Espírito.' },
];

// ─── 3. CIDADE & REDES ───────────────────────────────────────────
export interface Estrategia { titulo: string; texto: string; passos: string[] }

export const CIDADE: Estrategia[] = [
  {
    titulo: 'Relacional: vizinhos, trabalho e família',
    texto: '**A maior parte das conversões acontece por meio de relacionamentos.** Comece por onde Deus já colocou você.',
    passos: [
      'Mapeie seu “oikos”: 8 a 15 pessoas com quem você convive.',
      'Pratique hospitalidade: uma refeição por mês com alguém de fora da igreja.',
      'Esteja presente nos momentos de crise (luto, doença, desemprego).',
      'Convide para ler um Evangelho junto — João é ideal: **foi escrito para que creiam** (Jo 20.31).',
    ],
  },
  {
    titulo: 'Ao ar livre: praças, feiras e terminais',
    texto: 'A pregação pública tem longa tradição bíblica e histórica (At 17.17). **Exige preparo, equipe e mansidão.**',
    passos: [
      'Vá em equipe (2 a 6 pessoas), com um responsável e tempo de oração antes.',
      'Mensagens curtas (5 a 10 min), voz clara, um texto e um apelo simples.',
      'Tenha pessoas disponíveis para conversar individualmente depois.',
      'Ofereça material e o endereço/horário da igreja; respeite leis locais e autorizações.',
    ],
  },
  {
    titulo: 'Porta a porta e visitação',
    texto: '**Visitar é sinal de cuidado.** Funciona melhor quando há um motivo concreto e uma ligação com a igreja local.',
    passos: [
      'Escolha um bairro próximo da igreja e volte nele com regularidade.',
      'Apresente-se pelo nome e pela igreja; ofereça oração.',
      'Use uma pergunta-ponte e, havendo abertura, apresente Deus–Homem–Cristo–Resposta.',
      'Anote endereços e retorne para estudos bíblicos.',
    ],
  },
  {
    titulo: 'Lugares de dor: hospitais, presídios e asilos',
    texto: '**Onde a vida é frágil, as perguntas eternas aparecem.** Vá com autorização, humildade e consolo bíblico.',
    passos: [
      'Procure as capelanias existentes e siga suas regras.',
      'Ouça mais do que fala; leia um salmo e um texto do evangelho.',
      'Ofereça esperança real: Jo 11.25-26; Jo 14.1-6.',
      'Encaminhe à igreja local e mantenha contato com a família.',
    ],
  },
  {
    titulo: 'Universidades e centros urbanos',
    texto: 'A cidade concentra pessoas, ideias e influência. **Responda às dúvidas com seriedade intelectual e coração pastoral.**',
    passos: [
      'Organize grupos de leitura de João ou de Marcos para estudantes.',
      'Promova debates e palestras sobre as grandes perguntas (sentido, sofrimento, verdade).',
      'Ofereça hospitalidade a estudantes que estão longe de casa.',
      'Prepare-se para as objeções mais comuns (aba Conversas).',
    ],
  },
];

export const CIDADE_NOTAS: Nota[] = [
  { ref: 'keller-centrada', texto: 'Keller argumenta que as cidades são estratégicas para a missão: concentram pessoas, culturas e influência, e a igreja deve aprender a contextualizar o evangelho sem alterá-lo.' },
  { ref: 'spurgeon-licoes', texto: 'Em “Lições aos meus alunos”, Spurgeon dedica uma preleção à pregação ao ar livre, defendendo-a como prática apostólica e dando conselhos práticos sobre voz, lugar e postura.' },
  { ref: 'stiles', texto: 'Stiles mostra que a evangelização relacional não substitui a proclamação: amizades são pontes, mas o evangelho precisa ser explicado com palavras.' },
];

export const REDES: Estrategia[] = [
  {
    titulo: 'Fundamentos do evangelismo digital',
    texto: 'As redes são a nova praça pública (At 17.17). **A mensagem não muda; muda o meio.** O objetivo final é levar pessoas à Palavra e à igreja local.',
    passos: [
      'Defina seu propósito: anunciar Cristo, não se promover (2Co 4.5).',
      'Mantenha coerência: seu perfil inteiro é testemunho, não só os posts “cristãos”.',
      'Use a regra 80/20: mais conteúdo que serve do que conteúdo que pede.',
      'Todo conteúdo deve **levar a pessoa a abrir a Bíblia**: sem a Palavra não há conhecimento salvador de Deus (Rm 10.17).',
      'Toda ação online deve apontar para um próximo passo presencial.',
    ],
  },
  {
    titulo: 'Instagram e TikTok: vídeos curtos',
    texto: '**Em poucos segundos é possível plantar uma pergunta** e apontar para um texto bíblico.',
    passos: [
      'Gancho: comece com uma pergunta provocadora (“Você sabe por que Jesus chorou?”).',
      'Conteúdo: um versículo, uma explicação, uma aplicação — até 60 segundos.',
      'Chamada: “leia João 11 hoje” ou “me mande uma mensagem se quiser conversar”.',
      'Legenda com a referência bíblica completa e o link do estudo.',
    ],
  },
  {
    titulo: 'YouTube e lives: profundidade',
    texto: '**Conteúdo longo permite explicar o evangelho com calma** e responder dúvidas.',
    passos: [
      'Série “Lendo João”: um vídeo por perícope (use a aba Pregando o NT).',
      'Lives de perguntas e respostas sobre fé e dúvidas.',
      'Capítulos no vídeo e descrição com referências.',
      'Responda comentários com nome e com a Escritura.',
    ],
  },
  {
    titulo: 'WhatsApp e mensagens diretas',
    texto: '**O evangelismo digital mais eficaz é pessoal: uma conversa, não uma transmissão.**',
    passos: [
      'Responda toda mensagem sincera em até 24 horas.',
      'Proponha leitura guiada: um trecho de João por dia, com uma pergunta.',
      'Mande áudios curtos e calorosos — a voz humaniza.',
      'Não faça spam: nunca adicione pessoas a grupos sem permissão.',
    ],
  },
  {
    titulo: 'Ética, cuidado e segurança',
    texto: 'O meio digital amplifica tanto o bem quanto o mal. **Guarde o coração e o próximo.**',
    passos: [
      'Não discuta para vencer: “a resposta branda desvia o furor” (Pv 15.1).',
      'Proteja a privacidade: não exponha conversas, nomes ou testemunhos sem autorização.',
      'Cuidado com o ego: números não medem fidelidade.',
      'Limite seu tempo de tela; o evangelista também precisa de comunhão real.',
    ],
  },
  {
    titulo: 'Do online para o presencial',
    texto: '**O alvo não é seguidor, é discípulo inserido numa igreja local.**',
    passos: [
      'Ofereça um encontro: café, culto ou estudo bíblico.',
      'Conecte a pessoa a uma igreja saudável perto dela.',
      'Acompanhe: mensagem após a primeira visita.',
      'Inicie um discipulado pessoal (ver Estudos e Discipulado no site).',
    ],
  },
];

export const REDES_NOTAS: Nota[] = [
  { ref: 'reinke', texto: 'Reinke alerta que o celular forma hábitos e desejos: buscamos aprovação, distração e aparência. O evangelista digital precisa usar a tecnologia sem ser moldado por ela.' },
  { ref: 'dever-nove', texto: 'A ênfase de Dever na membresia lembra que o fruto do evangelismo deve ser integrado a uma igreja local, onde há pregação, ordenanças e cuidado pastoral — algo que nenhuma rede social substitui.' },
  { ref: 'piper', texto: 'A supremacia de Deus nas missões vale também para o meio digital: o alvo é a glória de Deus entre os povos, não a nossa visibilidade.' },
];

// ─── 4. CONVERSAS & OBJEÇÕES ─────────────────────────────────────
export const OBJECOES: { q: string; r: string; nota?: Nota }[] = [
  {
    q: '“Todas as religiões levam a Deus.”',
    r: 'As religiões fazem afirmações contraditórias sobre Deus, o homem e a salvação — **não podem todas ser verdadeiras**. Jesus afirmou ser o único caminho (Jo 14.6). Pergunte com gentileza: “Se Jesus estava certo sobre isso, o que isso significaria para você?”',
    nota: { ref: 'keller', texto: 'Keller mostra que a afirmação “todas as religiões são iguais” é, ela mesma, uma crença exclusiva sobre Deus, e não uma posição neutra.' },
  },
  {
    q: '“Sou uma pessoa boa.”',
    r: '**Compare-se com o padrão de Deus, não com os outros.** Percorra alguns mandamentos (mentira, cobiça, ódio — Mt 5.21-22). O objetivo não é humilhar, mas mostrar a necessidade da graça: **ninguém será justificado por obras da lei**, mas somos justificados gratuitamente por sua graça (Rm 3.20-24; Ef 2.8-9).',
    nota: { ref: 'gilbert', texto: 'Gilbert explica que o problema humano não é apenas cometer erros, mas rebelar-se contra o Criador — por isso a “bondade” comparativa não resolve.' },
  },
  {
    q: '“Se Deus é bom, por que existe sofrimento?”',
    r: '**Reconheça a dor antes de argumentar.** A Bíblia leva o mal a sério: ele entrou pela queda (Rm 5.12) e será julgado. Deus não ficou distante do sofrimento — entrou nele na cruz. Em Cristo há esperança de restauração (Ap 21.4).',
    nota: { ref: 'keller', texto: 'Keller observa que, se o mal é um argumento contra Deus, é também um problema para quem não crê: sem Deus, não há padrão objetivo para chamar algo de “mal”.' },
  },
  {
    q: '“A Bíblia foi escrita por homens e está cheia de erros.”',
    r: 'Homens escreveram sob inspiração do Espírito (2Pe 1.21). Há milhares de manuscritos e forte evidência histórica. Convide: “Já leu um Evangelho inteiro? **Vamos ler João juntos e você julga.**”',
    nota: { ref: 'keller', texto: 'Keller argumenta que os Evangelhos têm características de testemunho ocular e não de lenda, por sua proximidade histórica e pelos detalhes “inconvenientes” que preservam.' },
  },
  {
    q: '“A igreja está cheia de hipócritas.”',
    r: 'Concorde com o que é verdade — a igreja é formada por pecadores perdoados, não por perfeitos. Mas **a hipocrisia dos outros não resolve o seu pecado diante de Deus**. Aponte para Cristo, que nunca foi hipócrita.',
    nota: { ref: 'keller', texto: 'Keller lembra que os profetas e o próprio Jesus foram os maiores críticos da religiosidade hipócrita: a crítica bíblica à igreja nasce de dentro do evangelho.' },
  },
  {
    q: '“Depois eu penso nisso.”',
    r: 'Respeite, mas lembre com amor que **ninguém tem o amanhã garantido** (Tg 4.14; 2Co 6.2). Deixe material, combine um próximo encontro e continue orando.',
    nota: { ref: 'dever-evang', texto: 'Dever recomenda urgência sem manipulação: chamar à decisão com seriedade, mas sem pressionar por uma resposta que o Espírito ainda não produziu.' },
  },
];

export const PRINCIPIOS_CONVERSA = [
  'Ouça mais do que fala (Tg 1.19).',
  'Responda com mansidão e respeito (1Pe 3.15).',
  'Não ganhe a discussão e perca a pessoa.',
  'Abra a Bíblia: é a Palavra, não o argumento, que gera fé (Rm 10.17; 1Pe 1.23).',
  'Sempre volte à pessoa e à obra de Cristo: salvação é pela graça (Ef 2.8-9).',
  'Seja claro sobre o chamado: arrepender-se e crer.',
  'Não force uma “decisão”; convide e confie em Deus.',
];

export const PRINCIPIOS_NOTAS: Nota[] = [
  { ref: 'spurgeon-ganhador', texto: 'Spurgeon ensina que ganhar almas exige sabedoria (Pv 11.30): conhecer as pessoas, ter paciência, tato e, acima de tudo, dependência de Deus em oração.' },
  { ref: 'murray', texto: 'O alerta de Murray contra o “decisionismo” lembra que contar mãos levantadas não equivale a contar conversões.' },
];

// ─── 5. PRÁTICA DIÁRIA ───────────────────────────────────────────
export const PRATICA_NOTAS: Nota[] = [
  { ref: 'dever-evang', texto: 'Dever lista desculpas comuns para não evangelizar — falta de tempo, medo, “não conheço não cristãos”, “não é meu dom” — e responde que a solução é amar Cristo e as pessoas de forma intencional no cotidiano.' },
  { ref: 'stiles', texto: 'Stiles incentiva pequenas práticas consistentes: orar pelos amigos não cristãos pelo nome, perguntar sobre fé, convidar para ler a Bíblia e trazer à comunhão da igreja.' },
];

// ─── 6. PREGANDO O NT — método ───────────────────────────────────
export const METODO_PERICOPE = [
  { passo: 'Leia e delimite', texto: 'Leia a perícope várias vezes e no contexto do livro. É o texto bíblico — e não a ilustração — que o Espírito usa para salvar (Rm 10.17).' },
  { passo: 'Encontre a grande ideia', texto: 'Resuma o texto em uma frase: o que ele diz e o que ele exige.' },
  { passo: 'Identifique a condição decaída', texto: 'Que necessidade humana, pecado ou angústia o texto expõe?' },
  { passo: 'Mostre Cristo', texto: 'Como o texto revela a pessoa e a obra de Jesus como solução?' },
  { passo: 'Prepare a introdução', texto: 'Abra com um gancho: uma cena do cotidiano e um diálogo entre pessoas reais que levante a pergunta do texto. Depois, faça a transição para o tema.' },
  { passo: 'Defina a palavra-chave', texto: 'Escolha um número + substantivo que dê lógica aos pontos (3 marcas, 3 ações, 3 necessidades, 3 imperativos), sempre de acordo com o texto, e escreva a frase de transição que os anuncia.' },
  { passo: 'Esboce em três movimentos', texto: 'Organize o sermão seguindo o fluxo do próprio texto, com pontos simétricos e palavras repetidas.' },
  { passo: 'Chame à resposta', texto: 'Termine com um apelo claro ao arrependimento e à fé em Cristo — salvação pela graça, não por obras (Ef 2.8-9) — e com um passo prático.' },
];

export const METODO_NOTAS: Nota[] = [
  { ref: 'chapell', texto: 'Chapell propõe identificar em cada texto o “foco na condição decaída” (FCD): o aspecto da condição humana que o texto trata e que só a graça de Deus em Cristo resolve.' },
  { ref: 'chapell', texto: 'Chapell orienta que a introdução desperte o interesse, apresente a necessidade humana tratada pelo texto e conduza ao tema; as transições devem ligar claramente um ponto ao outro, para que o ouvinte acompanhe o argumento.' },
  { ref: 'lloyd-jones', texto: 'Lloyd-Jones define a pregação como “lógica em chamas”: argumento claro a partir do texto, pregado com o fervor de quem crê no que diz.' },
  { ref: 'carson-joao', texto: 'Carson defende que João 20.31 indica um propósito primariamente evangelístico — “para que creiais” —, o que torna o Quarto Evangelho especialmente apropriado para a pregação evangelística.' },
  { ref: 'hdl-joao', texto: 'Hernandes Dias Lopes expõe João perícope por perícope, sempre com aplicação pastoral e apelo evangelístico.' },
  { ref: 'hendriksen-joao', texto: 'Hendriksen oferece análise exegética detalhada de cada seção de João, útil para delimitar perícopes e esboçar sermões.' },
  { ref: 'literary-structure', texto: 'A divisão em perícopes e a estrutura quiástica (em espelho) seguem a análise literária do Evangelho de João publicada em Literary Structure of the Bible: os pares A–A′, B–B′… se correspondem e o centro do quiasma revela a ênfase do texto.' },
];
