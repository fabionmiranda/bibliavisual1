/* ─── Resumo rápido da pregação ("cartão" para baixar ou enviar pelo WhatsApp) ───
   Indexado pelo número do dia do plano (DiaDevocional.dia).
   Texto curto e didático, no formato de legenda: usa *negrito* do WhatsApp.

   REGRA DE SINCRONIA (proposição → pergunta → pontos):
   1. A pergunta de transição repete os termos da proposição e termina com "?".
   2. A palavra-chave anuncia quantas respostas vêm e de que tipo
      (ex.: "4 ações", "3 razões", "3 passos"): é a ponte para os pontos.
      O campo `rotulo` repete esse termo no singular para numerar cada ponto
      ("Ação 1", "Razão 2", "Passo 3"), em todos os formatos.
   3. Cada ponto RESPONDE à pergunta: começa pelo termo-resposta (para "Como?",
      um gerúndio: "Separando..."; para "Por quê?", "Porque..."), e os pontos
      seguem uma progressão lógica (um prepara o seguinte).
   4. Cada ponto traz um único verso que o sustenta. */

export interface ResumoPregacao {
  tema: string;
  texto: string;            // perícope
  exordio: string;
  proposicao: string;
  transicao: string;        // pergunta que conecta a proposição aos pontos
  chave: string;            // palavra-chave que anuncia as respostas (ex.: "4 ações da Palavra")
  rotulo: string;           // a palavra-chave no singular, para numerar os pontos (ex.: "Ação")
  /** resposta: termo que responde à pergunta (ex.: "Separando"); titulo: complemento */
  pontos: { resposta: string; titulo: string; verso: string }[];
  eixoCristologico: string;
  ilustracao: string;
  aplicacao: string;
  conclusao: string;
  /** versões curtas para o cartão do feed (Instagram 1080×1350) */
  feed?: { eixo: string; aplicacao: string };
}

export const RESUMOS_PREGACAO: Record<number, ResumoPregacao> = {
  1: {
    tema: 'Do caos ao descanso: a Palavra que cria, ordena e consagra',
    texto: 'Gênesis 1.1–2.4a',
    exordio: 'Crises, relações partidas, propósito perdido: o caos parece ter a última palavra. Mas antes de todo caos houve uma Voz, e ela disse: "Haja luz".',
    proposicao: 'A Palavra soberana de Deus transforma o caos em vida ordenada e consagrada.',
    transicao: 'Como a Palavra de Deus transforma o caos em vida ordenada e consagrada?',
    chave: '4 ações da Palavra, do caos ao descanso',
    rotulo: 'Ação',
    pontos: [
      { resposta: 'Separando', titulo: 'põe luz onde havia trevas e limites onde havia confusão', verso: 'Gn 1.4' },
      { resposta: 'Formando e enchendo', titulo: 'dá forma ao que era vazio e o enche de vida abençoada', verso: 'Gn 1.22' },
      { resposta: 'Delegando', titulo: 'coloca o homem, sua imagem, para cuidar da criação em nome de Deus', verso: 'Gn 1.28' },
      { resposta: 'Consagrando', titulo: 'conduz toda a obra ao descanso santo de Deus', verso: 'Gn 2.3' },
    ],
    eixoCristologico: 'O Verbo que estava no princípio (Jo 1.1-3) é a Luz do mundo (Jo 8.12), a imagem perfeita de Deus (Cl 1.15) e o nosso descanso (Hb 4.9-10). Em Cristo há nova criação (2Co 5.17).',
    ilustracao: 'Um arquiteto recebe um terreno em ruínas e não o abandona: ele fala, e cada ordem transforma entulho em casa. A Palavra de Deus não só descreve a realidade, ela a cria.',
    aplicacao: 'Deixe a Palavra pôr ordem na sua agenda, nos afetos e nas prioridades. Pare de buscar fruto sem ordem e guarde o Dia do Senhor como ápice da semana.',
    conclusao: 'No princípio havia caos; Deus falou, e houve cosmos. O mesmo Deus diz "haja luz" no seu coração (2Co 4.6). Entregue o seu caos à Palavra e descanse em Cristo.',
    feed: {
      eixo: 'Cristo é a Luz do mundo (Jo 8.12), a imagem perfeita de Deus (Cl 1.15) e o nosso descanso (Hb 4.9-10).',
      aplicacao: 'Entregue o seu caos à Palavra e descanse em Cristo.',
    },
  },
  2: {
    tema: 'O jardim do limite: onde a confiança floresce',
    texto: 'Gênesis 2.4b-17',
    exordio: 'Nossa cultura vê toda cerca como prisão e toda proibição como abuso. Mas em Gênesis 2, antes de qualquer "não", Deus regou a terra, formou o homem e encheu o jardim de fruto. O limite não veio no lugar da abundância: veio depois dela.',
    proposicao: 'O limite de Deus não é prisão, mas promessa: dentro dele, a confiança obediente faz a vida florescer.',
    transicao: 'Por que, dentro do limite de Deus, a confiança obediente faz a vida florescer?',
    chave: '3 razões do jardim, da providência ao limite',
    rotulo: 'Razão',
    pontos: [
      { resposta: 'Porque a providência vem antes', titulo: 'Deus rega e enche o jardim antes de dar qualquer ordem; o limite nasce da abundância', verso: 'Gn 2.6' },
      { resposta: 'Porque a vocação define a criatura', titulo: 'formado do pó e posto no jardim, o homem existe para servir e guardar (avad e shamar)', verso: 'Gn 2.15' },
      { resposta: 'Porque o limite prova a confiança', titulo: 'a única árvore proibida chama a criatura a confiar no Criador, em vez de decidir sozinha o bem e o mal', verso: 'Gn 2.17' },
    ],
    eixoCristologico: 'No jardim do Getsêmani, o segundo Adão disse "não a minha vontade, mas a tua" (Lc 22.42). Onde Adão desobedeceu, Cristo obedeceu até a morte (Rm 5.19; Fp 2.8), e no madeiro da cruz levou a maldição da árvore (Gl 3.13).',
    ilustracao: 'Um pai constrói para os filhos um parque cheio de árvores e flores, e cerca um único poço sem fundo. A cerca não é inimiga do parque: ela o completa. Quem respeita a cerca é quem desfruta o parque inteiro.',
    aplicacao: 'Agradeça pelo jardim que você não plantou; trate trabalho, lar e dons como vocação para servir e guardar; e, no mandamento que mais parece restrição, confie no Jardineiro (1Jo 5.3).',
    conclusao: 'A tentação sempre começa com "É assim que Deus disse?" (Gn 3.1). O jardim que Adão perdeu pela autonomia, Cristo recuperou pela obediência. Confie no limite que Deus traçou e viva, não apesar dele, mas dentro dele.',
    feed: {
      eixo: 'Cristo, o segundo Adão, obedeceu no jardim do Getsêmani (Lc 22.42) e levou na cruz a maldição da árvore (Gl 3.13).',
      aplicacao: 'Confie no limite que Deus traçou: é ali que a vida floresce.',
    },
  },
  3: {
    tema: 'Tirada do lado: a comunhão que só Deus forma',
    texto: 'Gênesis 2.18-25',
    exordio: 'Há uma solidão que nenhuma conquista ou distração resolve. Antes de qualquer pecado, Deus disse: "Não é bom que o homem esteja só". O diagnóstico não vem para angustiar, mas para direcionar: a resposta já estava preparada enquanto o homem dormia.',
    proposicao: 'Deus forma, por iniciativa soberana, a comunhão que o coração humano jamais alcançaria sozinho.',
    transicao: 'Como Deus forma a comunhão que o coração humano jamais alcançaria sozinho?',
    chave: '3 etapas da comunhão, da solidão à aliança',
    rotulo: 'Etapa',
    pontos: [
      { resposta: 'Diagnosticando a solidão', titulo: 'declara "não é bom" e promete uma auxiliadora que corresponda ao homem', verso: 'Gn 2.18' },
      { resposta: 'Revelando a necessidade', titulo: 'faz o homem nomear os animais até perceber que nenhum lhe corresponde', verso: 'Gn 2.20' },
      { resposta: 'Edificando no sono do homem', titulo: 'tira do lado de Adão a mulher, a constrói e a apresenta a ele', verso: 'Gn 2.22' },
    ],
    eixoCristologico: 'Como Eva foi tirada do lado de Adão adormecido, a Igreja nasce do lado aberto de Cristo na cruz (Jo 19.34). Ele a apresentará a si mesmo gloriosa (Ef 5.27), e o "uma só carne" aponta para esse grande mistério (Ef 5.31-32).',
    ilustracao: 'O noivo não fabrica a noiva: ela lhe é trazida pelo pai até o altar. Assim Deus "trouxe" a mulher ao homem (Gn 2.22). A comunhão é presente recebido, não conquista arrancada.',
    aplicacao: 'Leve sua solidão a Deus em vez de anestesiá-la; receba a espera como pedagogia, não como abandono; e pare de tentar construir sozinho o que só Deus edifica. Casados: honrem a aliança como reflexo de Cristo e da Igreja.',
    conclusao: 'O "não é bom" de Deus terminou em "esta, afinal" (Gn 2.23) e em "uma só carne" (Gn 2.24). O Deus que agiu enquanto Adão dormia agiu na cruz enquanto Cristo morria. Descanse nele: a comunhão que você procura começa no lado aberto do Noivo.',
    feed: {
      eixo: 'Do lado aberto de Cristo nasce a Igreja, a sua Noiva (Jo 19.34; Ef 5.31-32).',
      aplicacao: 'Leve sua solidão a Deus: só Ele edifica a verdadeira comunhão.',
    },
  },
  4: {
    tema: 'Queda e promessa: o evangelho escondido no veredito',
    texto: 'Gênesis 3.1-24',
    exordio: 'Uma pergunta da serpente, uma fruta, olhos abertos, folhas de figueira e um homem escondido entre as árvores. Parece o fim. Mas, antes de sentenciar o homem e a mulher, Deus fala à serpente e planta uma promessa no meio do juízo.',
    proposicao: 'No próprio veredito contra a queda, Deus anuncia o primeiro evangelho da redenção.',
    transicao: 'Como o veredito de Deus contra a queda anuncia o primeiro evangelho da redenção?',
    chave: '4 marcas do evangelho no juízo',
    rotulo: 'Marca',
    pontos: [
      { resposta: 'Desmascarando a sedução', titulo: 'o "sereis como Deus" prometia ganho e entregou vergonha e expulsão', verso: 'Gn 3.5' },
      { resposta: 'Cobrindo a vergonha', titulo: 'troca as folhas de figueira por vestes de pele, que custaram uma vida', verso: 'Gn 3.21' },
      { resposta: 'Chamando à confissão', titulo: '"Onde estás?" convida o culpado a sair do esconderijo e das desculpas', verso: 'Gn 3.9' },
      { resposta: 'Prometendo a Semente', titulo: 'no centro do juízo, a Semente da mulher esmagará a cabeça da serpente', verso: 'Gn 3.15' },
    ],
    eixoCristologico: 'Cristo é a Semente "nascida de mulher" (Gl 4.4) que, pela morte, destruiu o diabo (Hb 2.14). Seu calcanhar foi ferido na cruz, mas a cabeça da serpente foi esmagada (Cl 2.15). Nele somos revestidos de justiça (Gl 3.27) e voltamos à árvore da vida (Ap 22.14).',
    ilustracao: 'Uma criança quebra o vaso mais caro da casa e esconde os cacos sob o tapete. O pai chama pelo nome dela, não para destruí-la, mas para tirá-la do esconderijo. Ele recolhe os cacos e a abraça. Assim Deus pergunta "onde estás?": para chamar, não para aniquilar.',
    aplicacao: 'Chame pelo nome a mentira da autonomia; largue as folhas da justiça própria; troque desculpas por confissão (1Jo 1.9); e, quando a queda se repetir, lembre que a cabeça da serpente já foi esmagada (Rm 16.20).',
    conclusao: 'A noite mais longa da história começa com uma serpente e termina com Deus vestindo o pecador nu. O jardim se fechou, mas a porta do evangelho se abriu no mesmo instante. Saia de trás das árvores e deixe Cristo, a Semente prometida, vestir você.',
    feed: {
      eixo: 'Cristo, a Semente nascida de mulher, esmagou a serpente na cruz (Gn 3.15; Gl 4.4; Hb 2.14).',
      aplicacao: 'Saia do esconderijo: confesse e deixe Cristo vestir você.',
    },
  },
  5: {
    tema: 'A história se bifurca: Caim, Abel e o Deus que ainda chama',
    texto: 'Gênesis 4.1-26',
    exordio: 'O primeiro filho nascido no mundo se tornou o primeiro homicida, e a vítima foi o próprio irmão, logo depois de um culto. A queda não ficou no jardim: entrou na família, no altar e na cidade. Mas o capítulo que começa com sangue termina com oração.',
    proposicao: 'A história se bifurca entre os que se afastam de Deus e os que invocam o seu nome.',
    transicao: 'Por que a história se bifurca entre os que se afastam de Deus e os que invocam o seu nome?',
    chave: '3 razões da bifurcação',
    rotulo: 'Razão',
    pontos: [
      { resposta: 'Porque o altar revela o coração', titulo: 'Deus se agrada de Abel e da sua oferta, feita pela fé, e não da de Caim', verso: 'Gn 4.4' },
      { resposta: 'Porque o pecado à porta destrói', titulo: 'Caim não domina o pecado que o espreita e mata o irmão; ainda assim, Deus pergunta "onde está Abel?"', verso: 'Gn 4.7' },
      { resposta: 'Porque longe de Deus não há paz', titulo: 'a linhagem de Caim constrói cidade, música e ferro, mas longe da presença do SENHOR', verso: 'Gn 4.16' },
    ],
    eixoCristologico: 'O sangue de Abel clamou por justiça; o sangue de Cristo "fala coisas superiores ao que fala o próprio Abel" (Hb 12.24): clama por perdão. À vingança de Lameque, Cristo responde com o perdão "até setenta vezes sete" (Mt 18.22), e todo aquele que invocar o nome do Senhor será salvo (Rm 10.13).',
    ilustracao: 'Dois irmãos herdam o mesmo terreno. Um ergue um altar no meio da casa; o outro levanta muros altos, uma fábrica e uma torre, mas nunca um altar. Por fora, o segundo parece ter vencido. Com o tempo, a casa sem altar se enche de brigas; a casa com altar, de oração.',
    aplicacao: 'Adore pela fé, não por negociação; leve a ira e a inveja a Deus enquanto ainda estão à porta (Gn 4.7); cuide do seu irmão; e ponha um altar no centro do que você constrói, invocando o nome do SENHOR em casa.',
    conclusao: 'Quando parecia restar só a linhagem do homicida, Deus deu Sete, e com ele o povo que invoca o seu nome (Gn 4.26). Em Cristo essa linhagem chega ao ápice: o Inocente morto cujo sangue fala de perdão. Invoque o nome do Senhor: todo aquele que o invocar será salvo.',
    feed: {
      eixo: 'O sangue de Cristo fala melhor que o de Abel: não vingança, mas perdão (Hb 12.24).',
      aplicacao: 'Domine o pecado à porta e invoque o nome do Senhor.',
    },
  },
  6: {
    tema: 'Andou com Deus: a vida que rompe o refrão da morte',
    texto: 'Gênesis 5.1-32',
    exordio: 'Leia Gênesis 5 em voz alta e você ouvirá um sino: "viveu... gerou... e morreu". Oito vezes. Parece o capítulo mais monótono da Bíblia, mas é o mais honesto. E então, no meio da lista, o sino se cala: de um homem não se diz "e morreu", mas "Deus o tomou".',
    proposicao: 'Em meio à genealogia da morte, Deus preserva a esperança da vida.',
    transicao: 'Como Deus preserva a esperança da vida em meio à genealogia da morte?',
    chave: '3 ações de Deus na genealogia',
    rotulo: 'Ação',
    pontos: [
      { resposta: 'Preservando a sua imagem', titulo: 'mesmo depois da queda, Adão gera um filho "conforme a sua imagem", e a linhagem chega a Noé, o consolo prometido', verso: 'Gn 5.3' },
      { resposta: 'Expondo o salário do pecado', titulo: 'o refrão "e morreu" alcança todas as gerações, até os 969 anos de Matusalém', verso: 'Gn 5.5' },
      { resposta: 'Tomando quem anda com Ele', titulo: 'Enoque andou com Deus e já não era, porque Deus o tomou para si', verso: 'Gn 5.24' },
    ],
    eixoCristologico: 'Enoque aponta para a vitória sobre a morte que Cristo conquistou: Ele ressuscitou como primícias dos que dormem (1Co 15.20), e os que são dele serão transformados (1Co 15.51-52). Em Adão todos morrem; em Cristo todos serão vivificados (1Co 15.22).',
    ilustracao: 'Num cemitério antigo, as lápides repetem a mesma linha: "nasceu... morreu". Um túmulo, porém, está vazio, e na pedra se lê apenas: "Foi com o Pai". Gênesis 5 é esse cemitério, e Enoque, essa pedra diferente.',
    aplicacao: 'Conte os seus dias com sobriedade (Sl 90.12); veja a imagem de Deus em cada pessoa; e ande com Deus no ritmo diário de Palavra, oração e obediência, em casa, no trabalho e com os filhos, não só nas crises.',
    conclusao: 'A morte chega para todos, mas há um caminho que atravessa a genealogia da morte sem terminar nela: andar com Deus pela fé (Hb 11.5-6), o caminho que Cristo abriu com a sua ressurreição. Comece hoje. Em Cristo, a última palavra não será "e morreu".',
    feed: {
      eixo: 'Cristo, primícias da ressurreição, venceu o refrão da morte (1Co 15.20-22).',
      aplicacao: 'Ande com Deus todos os dias, não só nas crises.',
    },
  },
  7: {
    tema: 'Deus se lembrou: o juízo que preserva e recria',
    texto: 'Gênesis 6.1-8.22',
    exordio: 'Imagine construir um barco gigantesco em terra seca, debaixo de um céu sem nuvens, ouvindo zombarias por anos. Assim foi a obediência de Noé. No ponto mais fundo das águas, quando toda carne havia perecido, o texto diz: "Lembrou-se Deus de Noé".',
    proposicao: 'No dilúvio, o juízo de Deus não destrói o seu plano: preserva o remanescente e recria o mundo.',
    transicao: 'Como o juízo do dilúvio preserva o remanescente e recria o mundo?',
    chave: '4 ações de Deus no dilúvio',
    rotulo: 'Ação',
    pontos: [
      { resposta: 'Expondo a maldade', titulo: 'Deus vê a corrupção da terra e decide julgar, mas Noé acha graça diante dele', verso: 'Gn 6.8' },
      { resposta: 'Chamando à obediência', titulo: 'Noé constrói a arca e faz tudo conforme Deus lhe ordenara', verso: 'Gn 6.22' },
      { resposta: 'Lembrando-se do remanescente', titulo: 'quando tudo pereceu, Deus se lembrou de Noé e fez as águas baixarem', verso: 'Gn 8.1' },
      { resposta: 'Recriando o mundo', titulo: 'Noé levanta um altar, e Deus promete que não cessarão sementeira e ceifa', verso: 'Gn 8.22' },
    ],
    eixoCristologico: 'Cristo é a arca: só nele há salvação do juízo, e ninguém arrebata das suas mãos os que são dele (Jo 10.28). As águas do dilúvio apontam para o batismo, que salva pela ressurreição de Cristo (1Pe 3.20-21). "Como foi nos dias de Noé, assim será a vinda do Filho do Homem" (Mt 24.37).',
    ilustracao: 'Numa enchente, o resgate não depende da força de quem está no telhado, mas de estar no barco certo. Quem entra no bote está seguro, mesmo que as águas continuem subindo. Noé não venceu as águas nadando: estava dentro da arca, e foi Deus quem fechou a porta (Gn 7.16).',
    aplicacao: 'Não confunda a demora do juízo com indiferença: entre em Cristo enquanto a porta está aberta. Obedeça à Palavra mesmo sem nuvens no céu; leve a sua casa para a arca; e, nas águas mais fundas, lembre que Deus se lembra dos seus.',
    conclusao: 'O relato que começa com a maldade do homem termina com um altar e uma promessa. No centro das águas, Deus se lembrou. O mesmo Deus enviou o Filho para ser a arca de todo pecador que entra pela fé. As águas podem subir: em Cristo, Deus se lembrou de você.',
    feed: {
      eixo: 'Cristo é a arca: só nele há salvação do juízo (1Pe 3.20-21; Mt 24.37).',
      aplicacao: 'Entre na arca enquanto a porta está aberta.',
    },
  },
};

/** Monta o texto do cartão (formato WhatsApp / legenda). */
export function textoResumoPregacao(r: ResumoPregacao): string {
  const pontos = r.pontos.map((p, i) => `${['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣'][i] ?? `${i + 1}.`} *${r.rotulo} ${i + 1} — ${p.resposta}:* ${p.titulo} _(${p.verso})_`).join('\n');
  return [
    `🔥 *${r.tema}*`,
    `📖 *Texto:* ${r.texto}`,
    '',
    `🎬 *Introdução:* ${r.exordio}`,
    '',
    `🎯 *Proposição:* ${r.proposicao}`,
    '',
    `❓ *${r.transicao}*`,
    `👉 *Resposta em ${r.chave}:*`,
    pontos,
    '',
    `✝️ *Eixo cristológico:* ${r.eixoCristologico}`,
    '',
    `💡 *Ilustração:* ${r.ilustracao}`,
    '',
    `🛠️ *Aplicação:* ${r.aplicacao}`,
    '',
    `🏁 *Conclusão:* ${r.conclusao}`,
  ].join('\n');
}
