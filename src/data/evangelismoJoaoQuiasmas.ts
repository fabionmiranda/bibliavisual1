// Estrutura literária (quiástica ou paralela) das perícopes de João.
// Fonte: Literary Structure of the Bible — Gospel of John, pericope
// (http://www.bible.literarystructure.info/bible/43_John_pericope_e.html).
// Os textos estão resumidos em português; a palavra grega indica o elo entre os pares.
// Cada perícope da página pode reunir uma ou mais perícopes do site.

export interface ElementoQuiasma {
  rotulo: string;   // A, B, C… A', B'…; P = prólogo/epílogo; A1, B1… = séries
  ref: string;      // versículos do elemento
  texto: string;    // resumo em português
  grego?: string;   // palavra que une o par
}

export interface Quiasma {
  titulo: string;
  ref: string;
  tipo: 'quiasma' | 'paralelo';      // espelho (A B C B' A') ou paralelo (A B A' B')
  elementos: ElementoQuiasma[];      // na ordem do texto
  pares: string[];                   // tema de A, B, C… (na ordem das letras)
  centro: string;                    // centro do espelho ou ênfase do paralelo
}

type E = [string, string, string, string?];
const q = (titulo: string, ref: string, tipo: Quiasma['tipo'], els: E[], pares: string[], centro: string): Quiasma => ({
  titulo, ref, tipo, pares, centro,
  elementos: els.map(([rotulo, r, texto, grego]) => ({ rotulo, ref: r, texto, grego })),
});

export const JOAO_QUIASMAS: Record<number, Quiasma[]> = {
  1: [q('O Verbo se fez carne', '1.1-18', 'quiasma', [
    ['A', '1.1-2', 'No princípio era o Verbo, e o Verbo estava com Deus.', 'ὁ λόγος'],
    ['B', '1.3', 'Todas as coisas foram feitas por intermédio dele.', 'δι’ αὐτοῦ'],
    ['C', '1.4-5', 'A vida estava nele, e a vida era a luz dos homens.', 'ζωή'],
    ['D', '1.6-7', 'Houve um homem enviado por Deus: João, para testemunhar.', 'Ἰωάννης'],
    ['E', '1.8-9', 'A verdadeira luz vinha ao mundo.', 'κόσμος'],
    ['F', '1.10-11', 'Os seus não o receberam.', 'παρέλαβον'],
    ["F'", '1.12-13', 'Mas a todos quantos o receberam, deu o poder de serem feitos filhos de Deus.', 'ἔλαβον'],
    ["E'", '1.14', 'O Verbo se fez carne e habitou entre nós.', 'σάρξ'],
    ["D'", '1.15', 'João testemunha: “Este é aquele de quem eu disse…”', 'Ἰωάννης'],
    ["C'", '1.16', 'Da sua plenitude todos nós recebemos graça sobre graça.', 'χάρις'],
    ["B'", '1.17', 'A graça e a verdade vieram por meio de Jesus Cristo.', 'διὰ Ἰησοῦ Χριστοῦ'],
    ["A'", '1.18', 'O Deus unigênito, que está junto do Pai, é quem o revelou.', 'μονογενής'],
  ], ['Deus e o Filho unigênito', 'Por meio de Jesus Cristo', 'Vida e graça para os homens', 'O testemunho de João', 'A luz vem ao mundo, o Verbo se faz carne', 'Rejeitado e recebido'],
  'O prólogo gira em torno de F–F′ (1.10-13): diante do Verbo, uns o rejeitam e outros o recebem. O ponto alto do espelho é o v. 12: quem recebe Jesus é feito filho de Deus.')],

  2: [
    q('O testemunho de João Batista', '1.19-28', 'quiasma', [
      ['A', '1.19', '“Quem és tu?”'],
      ['B', '1.20-21', '“Eu não sou o Cristo.”', 'ὁ χριστός'],
      ['C', '1.22', '“Que resposta daremos aos que nos enviaram?”', 'πέμψασιν'],
      ['D', '1.23', '“Eu sou a voz do que clama no deserto.”'],
      ["C'", '1.24', 'Os enviados eram dos fariseus.', 'ἀπεσταλμένοι'],
      ["B'", '1.25', '“Por que batizas, se não és o Cristo, nem Elias, nem o profeta?”', 'ὁ χριστός'],
      ["A'", '1.26-28', '“Eu batizo com água…”'],
    ], ['Quem é João', 'O Cristo, Elias e o profeta', 'Os enviados', 'A voz que clama no deserto'],
    'O centro é 1.23: João não é o Cristo; é apenas a voz que prepara o caminho do Senhor.'),
    q('O Cordeiro de Deus', '1.29-34', 'quiasma', [
      ['A', '1.29-30', '“Eis o Cordeiro de Deus, que tira o pecado do mundo!”', 'θεοῦ'],
      ['B', '1.31', '“Vim batizando com água.”', 'βαπτίζων'],
      ['C', '1.32', '“Vi o Espírito descer do céu como pomba e permanecer sobre ele.”'],
      ["B'", '1.33', '“Aquele que me enviou a batizar com água…”', 'βαπτίζειν'],
      ["A'", '1.34', '“Este é o Filho de Deus.”', 'θεοῦ'],
    ], ['O Cordeiro de Deus e o Filho de Deus', 'Batizar com água', 'O Espírito desce e permanece'],
    'O centro é 1.32: o Espírito desce e permanece sobre Jesus, provando que Ele é o Cordeiro e o Filho de Deus.'),
  ],

  3: [
    q('Os primeiros discípulos', '1.35-42', 'quiasma', [
      ['A', '1.35-36', '“Eis o Cordeiro de Deus!”', 'ὁ ἀμνὸς τοῦ θεοῦ'],
      ['B', '1.37', 'Os dois discípulos ouviram e seguiram Jesus.', 'ἠκολούθησαν'],
      ['C', '1.38a', '“Que buscais?”'],
      ['D', '1.38b', '“Rabi, onde moras?”'],
      ["C'", '1.39', '“Vinde e vede.”'],
      ["B'", '1.40', 'Os dois que ouviram João e seguiram Jesus.', 'ἀκολουθησάντων'],
      ["A'", '1.41-42', '“Achamos o Messias!”', 'τὸν Μεσσίαν'],
    ], ['O Cordeiro e o Messias', 'Seguir Jesus', 'As palavras de Jesus', 'A pergunta do discípulo'],
    'O centro é 1.38: “Rabi, onde moras?” — o discípulo quer estar onde Jesus está.'),
    q('Filipe e Natanael', '1.43-51', 'quiasma', [
      ['A', '1.43-44', 'Jesus chama: “Segue-me.”'],
      ['B', '1.45', '“Jesus de Nazaré, filho de José.”', 'υἱόν'],
      ['C', '1.46', 'Pergunta e resposta: “De Nazaré pode sair alguma coisa boa?”', 'Ναθαναήλ'],
      ['D', '1.47', '“Eis um verdadeiro israelita, em quem não há dolo!”'],
      ["C'", '1.48', 'Pergunta e resposta: “Donde me conheces?”', 'Ναθαναήλ'],
      ["B'", '1.49', '“Rabi, tu és o Filho de Deus!”', 'υἱός'],
      ["A'", '1.50-51', 'Jesus promete: “Vereis o céu aberto.”'],
    ], ['As palavras de Jesus', 'Quem é Jesus', 'Natanael pergunta e responde', 'Um verdadeiro israelita'],
    'O centro é 1.47: Jesus conhece Natanael antes de Natanael conhecê-lo.'),
  ],

  4: [q('As bodas de Caná', '2.1-12', 'quiasma', [
    ['A', '2.1-2', 'Caná da Galileia: Jesus e os discípulos são convidados.', 'Κανὰ τῆς Γαλιλαίας'],
    ['B', '2.3-4', '“Ainda não é chegada a minha hora.”', 'οὔπω'],
    ['C', '2.5-6', '“Fazei tudo o que ele vos disser.”', 'λέγῃ'],
    ["C'", '2.7-8', '“Enchei de água as talhas.”', 'λέγει'],
    ["B'", '2.9-10', '“Tu guardaste o bom vinho até agora.”', 'ἕως ἄρτι'],
    ["A'", '2.11-12', 'Caná da Galileia: Ele manifestou a sua glória e os discípulos creram.', 'Κανὰ τῆς Γαλιλαίας'],
  ], ['Caná da Galileia', '“Ainda não” e “até agora”', 'A palavra de Jesus'],
  'O centro é 2.5-8: a palavra de Jesus é obedecida, e a água se torna vinho.')],

  5: [q('A purificação do templo', '2.13-25', 'quiasma', [
    ['A', '2.13-16', 'Jesus sobe a Jerusalém e purifica o templo.', 'Ἱεροσόλυμα'],
    ['B', '2.17', 'Os discípulos se lembram da Escritura.', 'ἐμνήσθησαν'],
    ['C', '2.18', 'Os judeus pedem um sinal.', 'Ἰουδαῖοι'],
    ['D', '2.19', '“Destruí este templo, e em três dias o levantarei.”'],
    ["C'", '2.20-21', 'Os judeus questionam; Ele falava do templo do seu corpo.', 'Ἰουδαῖοι'],
    ["B'", '2.22', 'Os discípulos se lembram e creem na Escritura.', 'ἐμνήσθησαν'],
    ["A'", '2.23-25', 'Em Jerusalém, na Páscoa: Ele conhecia o que havia no homem.', 'Ἱεροσολύμοις'],
  ], ['Jerusalém', 'Os discípulos se lembram', 'A pergunta dos judeus', 'Em três dias o levantarei'],
  'O centro é 2.19: o verdadeiro templo é o corpo de Jesus, morto e ressuscitado.')],

  6: [q('Nicodemos vem a Jesus', '3.1-21', 'quiasma', [
    ['A', '3.1-2', '“Sabemos que és Mestre vindo da parte de Deus.”', 'θεός'],
    ['B', '3.3', '“Quem não nascer de novo não pode ver o Reino de Deus.”', 'τὴν βασιλείαν τοῦ θεοῦ'],
    ['C', '3.4', 'Pergunta de Nicodemos: “Como pode um homem nascer, sendo velho?”', 'Νικόδημος'],
    ['D', '3.5', '“Quem não nascer da água e do Espírito…”', 'πνεύματος'],
    ['E', '3.6-7', '“Importa-vos nascer de novo.”'],
    ["D'", '3.8', '“Assim é todo o que é nascido do Espírito.”', 'πνεῦμα'],
    ["C'", '3.9', 'Pergunta de Nicodemos: “Como pode suceder isso?”', 'Νικόδημος'],
    ["B'", '3.10-15', '“Ninguém subiu ao céu… importa que o Filho do Homem seja levantado.”', 'τὸν οὐρανόν'],
    ["A'", '3.16-21', '“Deus enviou o seu Filho ao mundo… para que o mundo fosse salvo.”', 'θεός'],
  ], ['Vindo de Deus', 'O Reino de Deus e o céu', 'As perguntas de Nicodemos', 'Nascer do Espírito', 'Nascer do alto'],
  'O centro é 3.7: “Importa-vos nascer de novo” — o novo nascimento é obra de Deus, não do homem.')],

  7: [q('O último testemunho de João Batista', '3.22-36', 'quiasma', [
    ['A', '3.22-24', 'Jesus estava com os discípulos e batizava.'],
    ['B', '3.25-26', '“Aquele de quem tu deste testemunho está batizando.”', 'μεμαρτύρηκας'],
    ['C', '3.27', '“Ninguém pode receber coisa alguma se do céu não lhe for dada.”'],
    ['D', '3.28-30', '“Convém que ele cresça e que eu diminua.”'],
    ["C'", '3.31', '“Aquele que vem do alto é sobre todos.”'],
    ["B'", '3.32-34', '“Ele testifica o que viu e ouviu.”', 'μαρτυρεῖ'],
    ["A'", '3.35-36', '“Quem crê no Filho tem a vida eterna.”'],
  ], ['Os que creem', 'O testemunho', 'O que vem do céu', 'Cristo deve crescer'],
  'O centro é 3.30: “Convém que ele cresça e que eu diminua.”')],

  8: [q('A samaritana e Samaria (estrutura da unidade inteira)', '4.1-42', 'quiasma', [
    ['A', '4.1-9', 'Judeus não se comunicam com samaritanos.', 'Σαμαρῖτις'],
    ['B', '4.10', '“Ele te daria água viva.”', 'ὕδωρ ζῶν'],
    ['C', '4.11-12', '“Onde, pois, tens a água viva?”', 'ἔχεις'],
    ['D', '4.13-14', '“Quem beber da água que eu lhe der nunca terá sede.”'],
    ['E', '4.15', '“Senhor, dá-me dessa água.”'],
    ['F', '4.16-18', '“Bem disseste: não tenho marido.”'],
    ['G', '4.19-20', '“Senhor, vejo que tu és profeta.”', 'προφήτης'],
    ['H', '4.21-24', '“Os verdadeiros adoradores adorarão o Pai em espírito e em verdade.”'],
    ["G'", '4.25-26', '“Eu sei que o Messias vem.” — “Eu o sou, eu que falo contigo.”', 'Μεσσίας'],
    ["F'", '4.27-29', '“Vinde ver um homem que me disse tudo quanto tenho feito.”'],
    ["E'", '4.30-31', '“Rabi, come.”'],
    ["D'", '4.32', '“Tenho uma comida que vós não conheceis.”'],
    ["C'", '4.33', '“Alguém lhe teria trazido de comer?”', 'ἤνεγκεν'],
    ["B'", '4.34-38', '“A minha comida é fazer a vontade daquele que me enviou.”', 'βρῶμα'],
    ["A'", '4.39-42', 'Os samaritanos vêm a Ele, creem e o chamam “Salvador do mundo”.', 'Σαμαρῖται'],
  ], ['Os samaritanos', 'Água viva e comida', 'Perguntas sobre a água e a comida', 'O que sacia de verdade', 'Pedidos: “dá-me” e “come”', 'A vida exposta e anunciada', 'Profeta e Messias', 'A verdadeira adoração'],
  'O centro é 4.23: o Pai procura verdadeiros adoradores — e os encontra entre os desprezados samaritanos.')],

  9: [
    q('Jesus volta à Galileia', '4.43-45', 'paralelo', [
      ['A', '4.43', 'Jesus parte para a Galileia.'],
      ['B', '4.44', '“O profeta não tem honra na sua própria terra.”'],
      ["A'", '4.45a', 'Ele chega à Galileia.'],
      ["B'", '4.45b', 'Os galileus o recebem.'],
    ], ['A Galileia', 'A resposta do povo'],
    'Ênfase: a mesma terra que não honra o profeta o recebe por causa dos sinais.'),
    q('A cura do filho do oficial', '4.46-54', 'quiasma', [
      ['A', '4.46-47', 'O filho do oficial está à morte.', 'ἠσθένει'],
      ['B', '4.48-49', '“Se não virdes sinais e prodígios, de modo nenhum crereis.”', 'πιστεύσητε'],
      ["B'", '4.50', '“O homem creu na palavra que Jesus lhe disse.”', 'ἐπίστευσεν'],
      ["A'", '4.51-54', 'Na mesma hora o filho começou a melhorar.', 'κομψότερον'],
    ], ['A doença e a cura do filho', 'Incredulidade e fé'],
    'O centro é 4.48-50: da fé que exige sinais à fé que crê na palavra de Jesus.'),
  ],

  10: [q('A cura no sábado', '5.1-18', 'quiasma', [
    ['A', '5.1-6', 'Jesus vê o enfermo: “Queres ser curado?”'],
    ['B', '5.7', '“Senhor, não tenho ninguém…”'],
    ['C', '5.8', '“Levanta-te, toma o teu leito e anda.”'],
    ['D', '5.9', 'O homem se levanta e anda.'],
    ['E', '5.10', 'Os judeus: “É sábado, não te é lícito.”'],
    ['F', '5.11', '“Aquele que me curou, esse mesmo me disse…”'],
    ["E'", '5.12', 'Os judeus: “Quem é o homem que te disse isso?”'],
    ["D'", '5.13', 'O homem não sabia quem era.'],
    ["C'", '5.14', '“Não peques mais, para que não te suceda coisa pior.”'],
    ["B'", '5.15-16', 'O homem anuncia que foi Jesus quem o curou.'],
    ["A'", '5.17-18', '“Meu Pai trabalha até agora, e eu trabalho também.”'],
  ], ['As palavras de Jesus', 'O que o enfermo faz', 'A ordem de Jesus', 'O que o enfermo faz', 'A pergunta dos judeus', 'A resposta do curado'],
  'O centro é 5.11: “Aquele que me curou” — a autoridade de quem cura está acima da tradição dos homens.')],

  11: [
    q('A autoridade do Filho', '5.19-30', 'quiasma', [
      ['A', '5.19', '“O Filho nada pode fazer de si mesmo.”'],
      ['B', '5.20-21', '“O Pai ressuscita os mortos e lhes dá vida.”'],
      ['C', '5.22-23', '“O Pai a ninguém julga.”'],
      ['D', '5.24', '“Quem ouve a minha palavra… passou da morte para a vida.”'],
      ["D'", '5.25', '“Os mortos ouvirão a voz do Filho de Deus.”'],
      ["C'", '5.26-27', '“Deu-lhe autoridade para julgar.”'],
      ["B'", '5.28-29', '“Os que fizeram o bem, para a ressurreição da vida.”'],
      ["A'", '5.30', '“Eu nada posso fazer de mim mesmo.”'],
    ], ['Nada faz de si mesmo', 'A ressurreição', 'O juízo', 'Da morte para a vida'],
    'O centro é 5.24-25: quem ouve a palavra do Filho e crê já passou da morte para a vida.'),
    q('As testemunhas de Jesus', '5.31-47', 'paralelo', [
      ['A', '5.31-35', '“Se eu testifico de mim mesmo, o meu testemunho não é verdadeiro.”'],
      ['B', '5.36-38', '“O Pai, que me enviou, testificou de mim.”'],
      ['C', '5.39-40', '“Examinais as Escrituras… são elas que testificam de mim.”'],
      ["A'", '5.41-42', '“Eu não recebo glória dos homens.”'],
      ["B'", '5.43-44', '“Vim em nome de meu Pai, e não me recebeis.”'],
      ["C'", '5.45-47', '“Se não credes nos escritos de Moisés, como crereis nas minhas palavras?”'],
    ], ['Testemunho humano', 'O testemunho do Pai', 'As Escrituras'],
    'Ênfase: o Pai e as Escrituras testemunham de Jesus; quem rejeita a Bíblia rejeita o Filho.'),
  ],

  12: [q('A multiplicação dos pães', '6.1-15', 'quiasma', [
    ['A', '6.1-4', 'A multidão o seguia porque via os sinais.', 'σημεῖα'],
    ['B', '6.5-6', '“Onde compraremos pão para lhes dar de comer?”', 'φάγωσιν'],
    ['C', '6.7', 'Filipe: “Duzentos denários não bastam.”', 'Φίλιππος'],
    ["C'", '6.8-9', 'André: “Cinco pães e dois peixes; mas que é isto para tantos?”', 'Ἀνδρέας'],
    ["B'", '6.10-11', 'Jesus tomou os pães, deu graças e os distribuiu.', 'διέδωκεν'],
    ["A'", '6.12-15', 'Vendo o sinal, queriam fazê-lo rei.', 'σημεῖον'],
  ], ['Os sinais', 'Dar de comer', 'A resposta dos discípulos'],
  'O centro é 6.7-9: os recursos humanos não bastam — tudo depende do que Cristo faz.')],

  13: [q('Jesus anda sobre o mar', '6.16-21', 'quiasma', [
    ['A', '6.16-17a', 'Atravessavam o mar para Cafarnaum.'],
    ['B', '6.17b', 'Jesus ainda não tinha vindo ter com eles.'],
    ['C', '6.18-19', 'O mar se agitava e tiveram medo.', 'ἐφοβήθησαν'],
    ["C'", '6.20', '“Sou eu. Não temais.”', 'φοβεῖσθε'],
    ["B'", '6.21a', 'Quiseram recebê-lo no barco.'],
    ["A'", '6.21b', 'Logo o barco chegou à terra para onde iam.'],
  ], ['O destino', 'Ausência e chegada de Jesus', 'O medo'],
  'O centro é 6.20: “Sou eu. Não temais” — a presença de Cristo vence o medo.')],

  14: [
    q('O pão do céu', '6.22-59', 'quiasma', [
      ['A', '6.22-25', 'Em Cafarnaum, a multidão procura Jesus.'],
      ['B', '6.26-27', '“…a comida que o Filho do Homem vos dará.”'],
      ['C', '6.28', 'Os judeus perguntam: “Que faremos?”'],
      ['D', '6.29', '“A obra de Deus é esta: que creiais naquele que por ele foi enviado.”'],
      ['E', '6.30-31', 'Os judeus pedem um sinal.'],
      ['F', '6.32-33', '“O pão de Deus é o que desce do céu.”'],
      ['G', '6.34', '“Senhor, dá-nos sempre desse pão.”'],
      ["F'", '6.35-40', '“Eu sou o pão da vida… desci do céu.”'],
      ["E'", '6.41-42', 'Os judeus murmuram.'],
      ["D'", '6.43-51', '“Ninguém pode vir a mim se o Pai, que me enviou, não o trouxer.”'],
      ["C'", '6.52', 'Os judeus discutem: “Como pode este dar-nos a sua carne?”'],
      ["B'", '6.53-58', '“Se não comerdes a carne do Filho do Homem…”'],
      ["A'", '6.59', 'Ele ensinava na sinagoga de Cafarnaum.'],
    ], ['Cafarnaum', 'O Filho do Homem', 'Perguntas dos judeus', 'O Enviado', 'Perguntas dos judeus', 'Descer do céu', 'O pedido dos judeus'],
    'O centro é 6.34: “Senhor, dá-nos sempre desse pão” — e a resposta é Jesus mesmo (6.35).'),
    q('As palavras de vida eterna', '6.60-71', 'quiasma', [
      ['A', '6.60', 'Muitos discípulos estranham: “Duro é este discurso.”'],
      ['B', '6.61-65', '“As palavras que eu vos digo são espírito e vida.”'],
      ['C', '6.66', 'Muitos voltaram atrás e não andavam mais com Ele.'],
      ['D', '6.67', '“Quereis vós também retirar-vos?”'],
      ["C'", '6.68-69', '“Senhor, para quem iremos? Tu tens as palavras da vida eterna.”'],
      ["B'", '6.70', '“Não vos escolhi eu a vós, os doze?”'],
      ["A'", '6.71', 'Judas, que haveria de traí-lo.'],
    ], ['Discípulos que se afastam', 'As palavras de Jesus', 'A atitude dos discípulos', 'A pergunta de Jesus'],
    'O centro é 6.67: “Quereis vós também retirar-vos?” — cada um precisa decidir diante de Jesus.'),
  ],

  15: [
    q('A incredulidade dos irmãos', '7.1-9', 'quiasma', [
      ['A', '7.1-2', 'Jesus permanece na Galileia.'],
      ['B', '7.3-5', '“Nem mesmo os seus irmãos criam nele.”'],
      ["A'", '7.6-9', '“O meu tempo ainda não chegou” — e ficou na Galileia.'],
    ], ['Ficar na Galileia', 'A incredulidade'],
    'O centro é 7.5: até a família de Jesus não cria nele.'),
    q('Jesus na festa dos tabernáculos', '7.10-24', 'paralelo', [
      ['A', '7.10-15', 'O povo pergunta: “Como sabe este letras, sem ter estudado?”'],
      ['B', '7.16-19', '“O meu ensino não é meu, mas daquele que me enviou.”'],
      ["A'", '7.20', 'O povo: “Tens demônio!”'],
      ["B'", '7.21-24', '“Não julgueis segundo a aparência, mas segundo a reta justiça.”'],
    ], ['As perguntas do povo', 'As palavras de Jesus'],
    'Ênfase: às dúvidas do povo, Jesus responde que o seu ensino vem do Pai.'),
    q('Seria este o Cristo?', '7.25-36', 'quiasma', [
      ['A', '7.25-27', 'O povo pergunta: “Será que é este o Cristo?”'],
      ['B', '7.28-29', '“Eu o conheço, porque venho da parte dele.”'],
      ['C', '7.30', 'Procuravam prendê-lo.'],
      ['D', '7.31', '“Muitos da multidão creram nele.”'],
      ["C'", '7.32', 'Os fariseus mandam guardas para prendê-lo.'],
      ["B'", '7.33-34', '“Vou para junto daquele que me enviou.”'],
      ["A'", '7.35-36', 'O povo pergunta: “Para onde irá este?”'],
    ], ['As perguntas do povo', 'As palavras de Jesus', 'Querem prendê-lo', 'Os que creem'],
    'O centro é 7.31: no meio da oposição, muitos creram nele.'),
    q('Rios de água viva', '7.37-44', 'paralelo', [
      ['A', '7.37-38', '“Quem crer em mim, como diz a Escritura, do seu interior fluirão rios de água viva.”'],
      ['B', '7.39', 'O Espírito ainda não fora dado.', 'οὔπω'],
      ["A'", '7.40-42', '“Não diz a Escritura que o Cristo vem de Belém?”'],
      ["B'", '7.43-44', 'Ninguém lhe pôs as mãos.', 'οὐδείς'],
    ], ['A Escritura', '“Ainda não” e “ninguém”'],
    'Ênfase: a Escritura aponta para Jesus, a fonte da água viva.'),
    q('A incredulidade das autoridades', '7.45-53', 'quiasma', [
      ['A', '7.45', 'Os principais sacerdotes e fariseus: “Por que não o trouxestes?”'],
      ['B', '7.46', 'Os guardas: “Jamais alguém falou como este homem.”'],
      ['C', '7.47-49', 'Os fariseus: “Também vós fostes enganados?”'],
      ["B'", '7.50-51', 'Nicodemos: “A nossa lei julga um homem sem primeiro ouvi-lo?”'],
      ["A'", '7.52-53', 'Os fariseus: “Da Galileia não surge profeta.”'],
    ], ['Sacerdotes e fariseus', 'Vozes contra os fariseus', 'O desprezo dos fariseus'],
    'O centro é 7.47-49: o orgulho religioso se fecha a Jesus.'),
  ],

  16: [q('A mulher apanhada em adultério', '8.1-11', 'quiasma', [
    ['A', '8.1-5', '“Moisés nos mandou apedrejar tais mulheres.”'],
    ['B', '8.6', 'Jesus escrevia com o dedo na terra.', 'γῆν'],
    ['C', '8.7', '“Aquele que dentre vós estiver sem pecado seja o primeiro a atirar-lhe uma pedra.”'],
    ["B'", '8.8', 'E, tornando a inclinar-se, escrevia na terra.', 'γῆν'],
    ["A'", '8.9-11', '“Nem eu te condeno; vai e não peques mais.”'],
  ], ['O julgamento do pecado', 'Escrever na terra', 'Quem está sem pecado'],
  'O centro é 8.7: ninguém está sem pecado — só Jesus pode perdoar.')],

  17: [q('A luz do mundo (estrutura da unidade inteira)', '8.12-30', 'quiasma', [
    ['A', '8.12', '“Quem me segue não andará nas trevas.”', 'ἀκολουθῶν'],
    ['B', '8.13', 'O povo não entende.'],
    ['C', '8.14-18', 'Enviado, juízo, verdade.', 'ἀληθής'],
    ['D', '8.19a', '“Onde está o teu pai?”', 'ποῦ'],
    ['E', '8.19b-20', '“Não me conheceis a mim, nem a meu Pai.”'],
    ['F', '8.20-21', '“Para onde eu vou, vós não podeis ir.”'],
    ["F'", '8.22', '“Para onde eu vou, vós não podeis ir.”'],
    ["E'", '8.23-24', '“Vós sois deste mundo… morrereis nos vossos pecados.”'],
    ["D'", '8.25a', '“Quem és tu?”', 'τίς'],
    ["C'", '8.25b-26', 'Enviado, juízo, verdade.', 'ἀληθής'],
    ["B'", '8.27', 'O povo não entende.'],
    ["A'", '8.28-30', '“Aquele que me enviou está comigo”; muitos creram nele.', 'πέμψας'],
  ], ['Seguir o Enviado', 'O povo não entende', 'Enviado, juízo, verdade', 'Perguntas: onde? quem?', 'Não conhecem / são deste mundo', 'Para onde eu vou'],
  'O centro é 8.21-22: “Para onde eu vou, vós não podeis ir” — sem crer em Jesus, o homem morre no seu pecado.')],

  18: [q('Antes que Abraão existisse, Eu Sou', '8.31-59', 'quiasma', [
    ['A', '8.31-32', 'Aos judeus que creram: “A verdade vos libertará.”'],
    ['B', '8.33', '“Somos descendência de Abraão.”', 'Ἀβραάμ'],
    ['C', '8.34-38', '“Falo o que vi junto de meu Pai.”', 'πατρί'],
    ['D', '8.39a', '“Nosso pai é Abraão.”', 'ὁ πατὴρ ἡμῶν Ἀβραάμ'],
    ['E', '8.39b-41a', '“Procurais matar-me, a mim que vos disse a verdade.”', 'ἀλήθειαν'],
    ['F', '8.41b', '“Nós não somos nascidos de prostituição.”'],
    ['G', '8.42-47', '“Porque eu digo a verdade, não me credes.”'],
    ["F'", '8.48', '“Não dizemos com razão que és samaritano e tens demônio?”'],
    ["E'", '8.49-51', '“Se alguém guardar a minha palavra, nunca verá a morte.”', 'λόγον'],
    ["D'", '8.52-53', '“És tu maior do que nosso pai Abraão?”', 'πατρὸς ἡμῶν Ἀβραάμ'],
    ["C'", '8.54-56', '“É meu Pai quem me glorifica.”', 'πατήρ'],
    ["B'", '8.57', '“Viste Abraão?”', 'Ἀβραάμ'],
    ["A'", '8.58-59', '“Antes que Abraão existisse, Eu Sou” — e pegaram pedras.'],
  ], ['A resposta dos judeus', 'Abraão', 'Deus Pai', 'O pai Abraão', 'A verdade e a palavra', 'Insultos', 'A verdade rejeitada'],
  'O centro é 8.45: “Porque eu digo a verdade, não me credes” — o problema não é falta de provas, é o coração.')],

  19: [q('O cego de nascença (estrutura da unidade inteira)', '9.1-41', 'quiasma', [
    ['A', '9.1-5', '“Nem ele pecou, nem seus pais.”', 'ἥμαρτεν'],
    ['B', '9.6-7', 'Foi, lavou-se e voltou vendo.', 'βλέπων'],
    ['C', '9.8-12', '“Como se te abriram os olhos?”', 'πῶς'],
    ['D', '9.13-17', '“Como pode um homem pecador fazer tais sinais?”', 'ἁμαρτωλός'],
    ['E', '9.18-23', 'Os pais, com medo, não querem confessar Jesus.'],
    ["D'", '9.24-25', '“Sabemos que esse homem é pecador.” — “Eu era cego e agora vejo.”', 'ἁμαρτωλός'],
    ["C'", '9.26-34', '“Se este não fosse de Deus, nada poderia fazer.”', 'παρὰ θεοῦ'],
    ["B'", '9.35-39', '“Creio, Senhor” — “para que os que não veem vejam.”', 'βλέπωσιν'],
    ["A'", '9.40-41', '“O vosso pecado permanece.”', 'ἁμαρτία'],
  ], ['O pecado', 'Ver', 'Como os olhos se abriram', 'Pecador?', 'O medo dos pais'],
  'O centro é 9.22: o medo de ser expulso impede os pais de confessar Jesus — o contrário da coragem do filho curado.')],

  20: [q('O Bom Pastor (estrutura da unidade inteira)', '10.1-21', 'paralelo', [
    ['A', '10.1', 'Quem sobe por outra parte é ladrão e salteador.', 'κλέπτης'],
    ['B', '10.2-3', 'Quem entra pela porta é o pastor das ovelhas.', 'ποιμήν'],
    ['C', '10.4-5', 'As ovelhas conhecem a sua voz.', 'φωνήν'],
    ['D', '10.6', 'Não entenderam o que lhes dizia.', 'ἐλάλει'],
    ["A'", '10.7-10', 'Todos os que vieram antes de mim são ladrões; “Eu sou a porta.”', 'κλέπται'],
    ["B'", '10.11-15', '“Eu sou o bom pastor; o bom pastor dá a vida pelas ovelhas.”', 'ποιμήν'],
    ["C'", '10.16-18', '“Elas ouvirão a minha voz; haverá um rebanho e um pastor.”', 'φωνῆς'],
    ["D'", '10.19-21', 'Houve divisão entre os judeus por causa dessas palavras.', 'λόγους'],
  ], ['O ladrão', 'O pastor', 'A voz', 'A reação dos ouvintes'],
  'Ênfase: a parábola (10.1-6) é explicada em paralelo (10.7-21) — e o centro de tudo é o Pastor que dá a vida (10.11).')],

  21: [
    q('Jesus rejeitado pelos judeus', '10.22-39', 'quiasma', [
      ['A', '10.22-24', 'Os judeus o rodeiam: “Se tu és o Cristo, dize-nos.”'],
      ['B', '10.25-30', '“Já vo-lo disse, e não credes; as obras que faço em nome de meu Pai testificam de mim.”', 'πιστεύετε'],
      ['C', '10.31-32', '“Por qual dessas obras me apedrejais?”', 'λιθάζετε'],
      ["C'", '10.33', '“Não te apedrejamos por boa obra, mas pela blasfêmia.”', 'λιθάζομεν'],
      ["B'", '10.34-38', '“Se não faço as obras de meu Pai, não me acrediteis.”', 'πιστεύετε'],
      ["A'", '10.39', 'Procuravam prendê-lo, mas Ele escapou.'],
    ], ['A atitude dos judeus', 'Crer nas obras do Pai', 'Apedrejar'],
    'O centro é 10.31-33: querem apedrejá-lo porque Ele, sendo homem, se faz Deus.'),
    q('Além do Jordão', '10.40-42', 'paralelo', [
      ['A', '10.40-41', 'Muitos vieram ter com Ele.'],
      ["A'", '10.42', 'E muitos ali creram nele.'],
    ], ['Muitos'],
    'Ênfase: onde Jesus é rejeitado, outros vêm e creem.'),
  ],

  22: [q('Lázaro (estrutura da unidade inteira)', '11.1-44', 'quiasma', [
    ['A', '11.1-4', '“Esta enfermidade não é para morte, mas para a glória de Deus.”'],
    ['B', '11.5-16', 'Jesus amava Marta, sua irmã e Lázaro.'],
    ['C', '11.17-22', 'Marta: “Senhor, se estiveras aqui, meu irmão não teria morrido.”'],
    ['D', '11.23-27', '“Eu sou a ressurreição e a vida; quem crê em mim, ainda que morra, viverá.”'],
    ["C'", '11.28-32', 'Maria: “Senhor, se estiveras aqui, meu irmão não teria morrido.”'],
    ["B'", '11.33-37', 'Jesus chorou. “Vede como o amava!”'],
    ["A'", '11.38-44', '“Se creres, verás a glória de Deus.” — “Lázaro, vem para fora!”'],
  ], ['A glória de Deus', 'O amor de Jesus', '“Se estiveras aqui”', 'A ressurreição e a vida'],
  'O centro é 11.25: “Eu sou a ressurreição e a vida.”')],

  23: [q('A conspiração para matar Jesus', '11.45-57', 'quiasma', [
    ['A', '11.45-53', 'Os principais sacerdotes e fariseus reúnem o Sinédrio e decidem matá-lo.'],
    ['B', '11.54', 'Jesus já não andava publicamente e se retira para Efraim.'],
    ["A'", '11.55-57', 'Os principais sacerdotes e fariseus dão ordem para prendê-lo.'],
  ], ['Os líderes contra Jesus', 'A ação de Jesus'],
  'O centro é 11.54: Jesus não foge do plano de Deus — Ele espera a sua hora.')],

  24: [
    q('Maria unge Jesus', '12.1-8', 'paralelo', [
      ['A', '12.1-3', 'Maria unge os pés de Jesus com perfume caríssimo.'],
      ['B', '12.4-6', '“Por que não se vendeu este perfume e não se deu aos pobres?”'],
      ["A'", '12.7', '“Deixa-a; ela guardou isto para o dia da minha sepultura.”'],
      ["B'", '12.8', '“Os pobres sempre os tendes convosco.”'],
    ], ['A atitude de Maria', 'Os pobres'],
    'Ênfase: Jesus defende a devoção de Maria e aponta para a sua morte.'),
    q('A conspiração para matar Lázaro', '12.9-11', 'quiasma', [
      ['A', '12.9', 'Uma grande multidão de judeus soube que Ele estava ali e veio.'],
      ['B', '12.10', 'Os sacerdotes resolvem matar também Lázaro.'],
      ["A'", '12.11', 'Por causa dele, muitos judeus criam em Jesus.'],
    ], ['Os judeus', 'O plano de matar'],
    'O centro é 12.10: a vida nova de Lázaro é um testemunho tão forte que querem calá-lo.'),
  ],

  25: [q('A entrada triunfal', '12.12-19', 'quiasma', [
    ['A', '12.12-13', 'A multidão sai ao encontro de Jesus: “Hosana!”'],
    ['B', '12.14-15', 'Montado num jumentinho, “como está escrito”.', 'γεγραμμένον'],
    ["B'", '12.16', 'Depois se lembraram de que isso estava escrito a respeito dele.', 'γεγραμμένα'],
    ["A'", '12.17-19', 'A multidão testemunha; “o mundo vai após ele”.'],
  ], ['A multidão vai ao encontro de Jesus', 'Estava escrito'],
  'O centro é 12.14-16: o Rei entra exatamente como a Escritura anunciou.')],

  26: [
    q('Gregos querem ver Jesus', '12.20-26', 'quiasma', [
      ['A', '12.20-22', '“Senhor, queremos ver Jesus.”'],
      ['B', '12.23-25', '“Quem odeia a sua vida neste mundo preservá-la-á para a vida eterna.”'],
      ["A'", '12.26', '“Se alguém me serve, siga-me.”'],
    ], ['Quem quer servir a Jesus', 'A vida eterna'],
    'O centro é 12.24-25: o grão de trigo que morre produz muito fruto.'),
    q('Jesus fala da sua morte', '12.27-36a', 'quiasma', [
      ['A', '12.27-28', '“Pai, glorifica o teu nome.”'],
      ['B', '12.29', 'A multidão: “Trovejou” — “Um anjo lhe falou.”'],
      ['C', '12.30-33', '“E eu, quando for levantado da terra, atrairei todos a mim mesmo.”'],
      ["B'", '12.34', 'A multidão: “Quem é esse Filho do Homem?”'],
      ["A'", '12.35-36a', '“Crede na luz, para que vos torneis filhos da luz.”'],
    ], ['As palavras de Jesus', 'A reação da multidão', 'A cruz que atrai'],
    'O centro é 12.32: a cruz é o meio pelo qual Cristo atrai pecadores de todos os povos.'),
  ],

  27: [
    q('A incredulidade do povo', '12.36b-41', 'quiasma', [
      ['A', '12.36b-37', 'Embora tivesse feito tantos sinais, não creram nele.'],
      ['B', '12.38', 'A profecia de Isaías: “Senhor, quem creu na nossa pregação?”'],
      ["B'", '12.39-40', 'A profecia de Isaías: “Cegou-lhes os olhos…”'],
      ["A'", '12.41', 'Isaías viu a glória dele.'],
    ], ['Ver', 'A profecia de Isaías'],
    'O centro é 12.38-40: a incredulidade cumpre o que a Escritura anunciou.'),
    q('O juízo pela palavra de Jesus', '12.42-50', 'quiasma', [
      ['P', '12.42-43', 'Muitos creram, mas amaram mais a glória dos homens do que a de Deus.'],
      ['A', '12.44-46', '“Quem crê em mim crê naquele que me enviou.”'],
      ['B', '12.47', '“Não vim para julgar o mundo, mas para salvá-lo.”'],
      ["B'", '12.48', '“A palavra que tenho proferido, essa o julgará no último dia.”'],
      ["A'", '12.49-50', '“O Pai, que me enviou, me deu mandamento.”'],
    ], ['O Enviado', 'O juízo'],
    'O centro é 12.47-48: Jesus veio salvar, mas a sua palavra rejeitada julgará no último dia.'),
  ],

  28: [
    q('O lava-pés', '13.1-20', 'quiasma', [
      ['A', '13.1-2', 'O diabo já tinha posto no coração de Judas traí-lo.'],
      ['B', '13.3-10', 'Jesus lava os pés dos discípulos: “Se eu não te lavar, não tens parte comigo.”'],
      ['C', '13.11', 'Ele sabia quem o havia de trair.'],
      ["B'", '13.12-17', '“Vós também deveis lavar os pés uns dos outros.”'],
      ["A'", '13.18-20', '“Aquele que come do meu pão levantou contra mim o calcanhar.”'],
    ], ['A traição', 'Lavar os pés', 'Jesus sabe da traição'],
    'O centro é 13.11: Jesus lava até os pés de quem o trairia — amor que vai até o fim.'),
    q('Jesus anuncia a traição', '13.21-30', 'paralelo', [
      ['A', '13.21', '“Um de vós me trairá.”'],
      ['B', '13.22-25', 'Os discípulos se olham: “Senhor, quem é?”'],
      ["A'", '13.26-27', '“O que fazes, faze-o depressa.”'],
      ["B'", '13.28-30', 'Ninguém entendeu; Judas saiu, e era noite.'],
    ], ['As palavras de Jesus', 'A reação dos discípulos'],
    'Ênfase: Jesus conhece e governa a hora da sua entrega.'),
    q('O novo mandamento', '13.31-35', 'quiasma', [
      ['A', '13.31-32', '“Agora é glorificado o Filho do Homem.”'],
      ['B', '13.33', '“Para onde eu vou, vós não podeis ir.”'],
      ["A'", '13.34-35', '“Amai-vos uns aos outros; assim como eu vos amei.”'],
    ], ['Glória e amor', 'Para onde eu vou'],
    'O centro é 13.33: Jesus vai para a cruz — e deixa o amor como marca dos seus discípulos.'),
    q('Jesus anuncia a negação de Pedro', '13.36-38', 'paralelo', [
      ['A', '13.36a', 'Pedro: “Senhor, para onde vais?”'],
      ['B', '13.36b', '“Agora não podes seguir-me, mas depois me seguirás.”'],
      ["A'", '13.37', 'Pedro: “Darei a minha vida por ti.”'],
      ["B'", '13.38', '“O galo não cantará sem que me negues três vezes.”'],
    ], ['As palavras de Pedro', 'As palavras de Jesus'],
    'Ênfase: a confiança de Pedro em si mesmo diante do conhecimento de Jesus.'),
  ],

  29: [
    q('Jesus, o caminho para o Pai', '14.1-14', 'quiasma', [
      ['A', '14.1-4', '“Não se turbe o vosso coração… vou preparar-vos lugar.”'],
      ['B', '14.5', 'Tomé: “Como saber o caminho?”'],
      ['C', '14.6-7', '“Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai senão por mim.”'],
      ["B'", '14.8', 'Filipe: “Mostra-nos o Pai.”'],
      ["A'", '14.9-14', '“Quem me vê a mim vê o Pai.”'],
    ], ['As palavras de Jesus', 'A pergunta dos discípulos', 'O único caminho'],
    'O centro é 14.6: Jesus é o único caminho ao Pai.'),
    q('A promessa do Espírito Santo', '14.15-24', 'quiasma', [
      ['A', '14.15-21', '“Rogarei ao Pai, e ele vos dará outro Consolador… não vos deixarei órfãos.”'],
      ['B', '14.22', 'Judas (não o Iscariotes): “Por que te manifestarás a nós e não ao mundo?”'],
      ["A'", '14.23-24', '“Se alguém me ama, guardará a minha palavra, e faremos nele morada.”'],
    ], ['As palavras de Jesus', 'A pergunta dos discípulos'],
    'O centro é 14.22: Cristo se revela aos que o amam e guardam a sua palavra.'),
    q('Não se turbe o vosso coração', '14.25-31', 'quiasma', [
      ['A', '14.25-27', '“Deixo-vos a paz… não vo-la dou como o mundo a dá.”'],
      ['B', '14.28', '“Se me amásseis, alegrar-vos-íeis de que eu vá para o Pai.”'],
      ["A'", '14.29-31', '“Aí vem o príncipe do mundo; ele nada tem em mim.”'],
    ], ['O mundo', 'Ir para o Pai'],
    'O centro é 14.28: a partida de Jesus para o Pai é motivo de alegria, não de medo.'),
  ],

  30: [
    q('A videira verdadeira', '15.1-10', 'paralelo', [
      ['A', '15.1-2', '“Eu sou a videira verdadeira.”'],
      ['B', '15.3-4', '“Já estais limpos pela palavra que vos tenho falado.”'],
      ["A'", '15.5-6', '“Eu sou a videira, vós, os ramos.”'],
      ["B'", '15.7-10', '“Se permanecerdes em mim, e as minhas palavras permanecerem em vós…”'],
    ], ['A videira', 'As palavras de Jesus'],
    'Ênfase: permanecer em Cristo é permanecer na sua palavra.'),
    q('Amai-vos uns aos outros', '15.11-17', 'quiasma', [
      ['A', '15.11-13', '“Que vos ameis uns aos outros.”'],
      ['B', '15.14-15', '“Vós sois meus amigos.”'],
      ["A'", '15.16-17', '“Que vos ameis uns aos outros.”'],
    ], ['Amai-vos uns aos outros', 'Vós sois meus amigos'],
    'O centro é 15.14-15: fomos feitos amigos de Cristo — e por isso amamos.'),
    q('O ódio do mundo', '15.18–16.4a', 'quiasma', [
      ['A', '15.18-20', 'Perseguição: “Se o mundo vos odeia, odiou a mim primeiro.”'],
      ['B', '15.21', '“Não conhecem aquele que me enviou.”'],
      ['C', '15.22-23', '“Se eu não viera, não teriam pecado.”'],
      ["C'", '15.24-25', '“Se eu não tivesse feito as obras, não teriam pecado.”'],
      ["B'", '15.26-27', '“O Consolador, que eu vos enviarei da parte do Pai, testificará de mim.”'],
      ["A'", '16.1-4a', 'Perseguição: “Vos expulsarão das sinagogas.”'],
    ], ['A perseguição', 'O Enviado', 'O pecado'],
    'O centro é 15.22-24: a vinda de Cristo deixa o mundo sem desculpa para o seu pecado.'),
  ],

  31: [
    q('A obra do Espírito', '16.4b-15', 'paralelo', [
      ['A', '16.4b-6', '“Não vos disse isto desde o princípio.”'],
      ['B', '16.7-11', '“Se eu não for, o Consolador não virá… ele convencerá o mundo.”'],
      ["A'", '16.12', '“Tenho ainda muito que vos dizer.”'],
      ["B'", '16.13-15', '“Quando vier o Espírito da verdade, ele vos guiará a toda a verdade.”'],
    ], ['As palavras de Jesus', 'O Espírito Santo'],
    'Ênfase: o Espírito continua a obra de Cristo — convence o mundo e guia a igreja.'),
    q('A tristeza se converterá em alegria', '16.16-33', 'quiasma', [
      ['A', '16.16', '“Um pouco, e não me vereis; outra vez um pouco, e ver-me-eis.”'],
      ['B', '16.17-18', 'Os discípulos: “Que é isto que ele diz?”'],
      ['C', '16.19-28', '“A vossa tristeza se converterá em alegria… o próprio Pai vos ama.”'],
      ["B'", '16.29-30', 'Os discípulos: “Agora falas claramente; cremos.”'],
      ["A'", '16.31-33', '“No mundo tereis aflições; mas tende bom ânimo, eu venci o mundo.”'],
    ], ['As palavras de Jesus', 'A reação dos discípulos', 'Tristeza em alegria'],
    'O centro é 16.20-22: a cruz e a ressurreição transformam a tristeza em alegria.'),
  ],

  32: [q('A oração sacerdotal', '17.1-26', 'quiasma', [
    ['A', '17.1-5', '“Glorifica-me com a glória que eu tinha contigo antes que houvesse mundo.”', 'πρὸ τοῦ τὸν κόσμον εἶναι'],
    ['B', '17.6-10', '“As palavras que me deste, eu lhas dei.”'],
    ['C', '17.11', '“Eu vou para ti.”', 'πρὸς σὲ ἔρχομαι'],
    ['D', '17.12', '“Nenhum deles se perdeu… para que se cumprisse a Escritura.”'],
    ["C'", '17.13', '“Agora vou para ti.”', 'πρὸς σὲ ἔρχομαι'],
    ["B'", '17.14-23', '“Eu lhes dei a tua palavra… santifica-os na verdade.”'],
    ["A'", '17.24-26', '“Vejam a minha glória… porque me amaste antes da fundação do mundo.”', 'πρὸ καταβολῆς κόσμου'],
  ], ['A glória antes do mundo', 'Dar a palavra', 'Vou para ti', 'A Escritura se cumpre'],
  'O centro é 17.12: Cristo guarda os seus — nenhum deles se perde.')],

  33: [
    q('A traição e a prisão', '18.1-14', 'quiasma', [
      ['A', '18.1-3', 'Chegam com lanternas, tochas e armas.', 'ὅπλων'],
      ['B', '18.4-6', '“Eu Sou” — e recuaram e caíram por terra.', 'ἐγώ εἰμι'],
      ["B'", '18.7-9', '“Eu Sou… se é a mim que buscais, deixai ir estes.”', 'ἐγώ εἰμι'],
      ["A'", '18.10-14', 'Pedro, que tinha uma espada, fere o servo.', 'μάχαιραν'],
    ], ['As armas', '“Eu Sou”'],
    'O centro é 18.5-8: o “Eu Sou” se entrega para que os seus sejam libertos.'),
    q('A negação de Pedro', '18.15-18', 'quiasma', [
      ['A', '18.15-16', 'Pedro e os servos do sumo sacerdote.'],
      ['B', '18.17', '“Não és tu também dos discípulos dele?” — “Não sou.”'],
      ["A'", '18.18', 'Pedro se aquenta com os servos.'],
    ], ['Pedro e os servos', 'A negação'],
    'O centro é 18.17: “Não sou” — o oposto do “Eu Sou” de Jesus.'),
    q('O interrogatório diante do sumo sacerdote', '18.19-24', 'quiasma', [
      ['A', '18.19', 'O sumo sacerdote interroga Jesus.'],
      ['B', '18.20-21', '“Eu tenho falado francamente ao mundo.”'],
      ['C', '18.22', 'Um guarda dá uma bofetada em Jesus.'],
      ["B'", '18.23', '“Se falei mal, dá testemunho do mal; se bem, por que me feres?”'],
      ["A'", '18.24', 'Anás o envia a Caifás.'],
    ], ['O sumo sacerdote', 'A resposta de Jesus', 'O guarda'],
    'O centro é 18.22: o Justo é ferido injustamente.'),
    q('Pedro nega de novo', '18.25-27', 'paralelo', [
      ['A', '18.25', 'A segunda negação de Pedro.'],
      ["A'", '18.26-27', 'A terceira negação — e o galo cantou.'],
    ], ['A negação de Pedro'],
    'Ênfase: a palavra de Jesus (13.38) se cumpre.'),
  ],

  34: [
    q('Jesus diante de Pilatos', '18.28-38', 'quiasma', [
      ['A', '18.28-32', '“Que acusação trazeis contra este homem?”'],
      ['B', '18.33', 'Pilatos: “Tu és o rei dos judeus?”'],
      ['C', '18.34', '“Dizes isso de ti mesmo, ou outros te disseram?”'],
      ['D', '18.35', 'Pilatos: “Que fizeste?”'],
      ['E', '18.36', '“O meu reino não é deste mundo.”'],
      ["D'", '18.37a', 'Pilatos: “Logo, tu és rei?”'],
      ["C'", '18.37b', '“Tu dizes que eu sou rei… vim para dar testemunho da verdade.”'],
      ["B'", '18.38a', 'Pilatos: “Que é a verdade?”'],
      ["A'", '18.38b', '“Não acho nele crime algum.”'],
    ], ['Nenhuma culpa', 'A pergunta de Pilatos', 'A resposta de Jesus', 'A pergunta de Pilatos', 'O reino de Jesus'],
    'O centro é 18.36: “O meu reino não é deste mundo.”'),
    q('Jesus condenado à morte', '18.29–19.16', 'quiasma', [
      ['A', '18.29–19.3', '“Salve, rei dos judeus!”'],
      ['B', '19.4-6', '“Crucifica-o!”'],
      ['C', '19.7', '“Temos uma lei, e segundo ela deve morrer.”'],
      ['D', '19.8-10', '“Tenho autoridade para te soltar e para te crucificar.”'],
      ['E', '19.11', '“Nenhuma autoridade terias sobre mim, se de cima não te fosse dada.”'],
      ["D'", '19.12a', 'Pilatos procurava soltá-lo.'],
      ["C'", '19.12b', '“Se soltas este, não és amigo de César.”'],
      ["B'", '19.13-15a', '“Crucifica-o!”'],
      ["A'", '19.15b-16', '“Não temos rei, senão César.”'],
    ], ['O Rei', 'A crucificação', 'A acusação dos judeus', 'A atitude de Pilatos', 'A resposta de Jesus'],
    'O centro é 19.11: nem Pilatos tem a última palavra — Deus governa até a condenação de Jesus.'),
  ],

  35: [
    q('A crucificação', '19.17-22', 'paralelo', [
      ['A', '19.17-18', 'O lugar chamado, em hebraico, Gólgota.', 'Ἑβραϊστί'],
      ['B', '19.19', '“Jesus Nazareno, o Rei dos Judeus.”', 'ὁ βασιλεὺς τῶν Ἰουδαίων'],
      ["A'", '19.20', 'O título estava escrito em hebraico, latim e grego.', 'Ἑβραϊστί'],
      ["B'", '19.21-22', '“O que escrevi, escrevi.”', 'ὁ βασιλεὺς τῶν Ἰουδαίων'],
    ], ['Hebraico', 'O Rei dos Judeus'],
    'Ênfase: o título da cruz anuncia a todos os povos que Jesus é Rei.'),
    q('Os que estavam junto à cruz', '19.23-27', 'paralelo', [
      ['A', '19.23', 'Os soldados crucificaram Jesus e repartiram as vestes.'],
      ['B', '19.24', 'Assim se cumpriu a Escritura.'],
      ["A'", '19.25-26', 'Junto à cruz estavam sua mãe e outras mulheres.'],
      ["B'", '19.27', 'O discípulo a recebeu em sua casa.'],
    ], ['Os que estão junto à cruz', 'A palavra se cumpre'],
    'Ênfase: até os detalhes da cruz cumprem a Escritura.'),
    q('A morte de Jesus', '19.28-30', 'quiasma', [
      ['A', '19.28', 'Sabendo que tudo estava consumado: “Tenho sede.”'],
      ['B', '19.29', 'Puseram uma esponja com vinagre num ramo de hissopo.'],
      ["A'", '19.30', '“Está consumado!”', 'τετέλεσται'],
    ], ['Consumado', 'O vinagre'],
    'O centro é 19.29 e o fecho é 19.30: a obra da salvação está completa.'),
    q('O lado traspassado', '19.31-37', 'quiasma', [
      ['A', '19.31-34', 'Não lhe quebraram as pernas; um soldado lhe abriu o lado.', 'κατέαξαν'],
      ['B', '19.35', 'Quem viu deu testemunho, e o seu testemunho é verdadeiro.'],
      ["A'", '19.36-37', '“Nenhum dos seus ossos será quebrado.”', 'συντριβήσεται'],
    ], ['Nenhum osso quebrado', 'O testemunho'],
    'O centro é 19.35: João testemunha “para que também vós creiais”.'),
    q('O sepultamento', '19.38-42', 'paralelo', [
      ['A', '19.38a', 'José de Arimateia.'],
      ['B', '19.38b', 'Tomou o corpo de Jesus.'],
      ["A'", '19.39', 'Nicodemos.'],
      ["B'", '19.40-42', 'Ali puseram Jesus.'],
    ], ['Os discípulos', 'O sepultamento'],
    'Ênfase: discípulos antes escondidos agora se expõem por Jesus.'),
  ],

  36: [
    q('A ressurreição', '20.1-10', 'quiasma', [
      ['A', '20.1-3', '“Tiraram o Senhor do sepulcro, e não sabemos onde o puseram.”', 'οἴδαμεν'],
      ['B', '20.4-5', 'O outro discípulo correu e chegou primeiro ao sepulcro.', 'μνημεῖον'],
      ['C', '20.6-7', 'Pedro entra e vê os lençóis e o lenço enrolado à parte.'],
      ["B'", '20.8', 'O que chegara primeiro entrou, viu e creu.', 'μνημεῖον'],
      ["A'", '20.9-10', 'Ainda não entendiam a Escritura: que era necessário ressuscitar.', 'ᾔδεισαν'],
    ], ['Ainda não entendem', 'Chegar primeiro ao sepulcro', 'Os lençóis'],
    'O centro é 20.6-7: os lençóis em ordem mostram que o corpo não foi roubado — Ele ressuscitou.'),
    q('Jesus aparece a Maria Madalena', '20.11-18', 'paralelo', [
      ['A', '20.11-12', 'Maria vê dois anjos.', 'θεωρεῖ'],
      ['B', '20.13a', '“Mulher, por que choras?”', 'τί κλαίεις'],
      ['C', '20.13b', '“…não sei onde o puseram.”', 'ποῦ ἔθηκαν αὐτόν'],
      ["A'", '20.14', 'Maria vê Jesus.', 'θεωρεῖ'],
      ["B'", '20.15a', '“Mulher, por que choras?”', 'τί κλαίεις'],
      ["C'", '20.15b', '“…dize-me onde o puseste.”', 'ποῦ ἔθηκας αὐτόν'],
      ['P', '20.16-18', '“Maria!” — “Raboni!” — “Vi o Senhor!”'],
    ], ['Ver', 'Por que choras?', 'Onde o puseram?'],
    'Ênfase: tudo converge para o fim (20.16-18): Jesus chama Maria pelo nome, e ela anuncia “Vi o Senhor!”.'),
  ],

  37: [
    q('Jesus aparece aos discípulos', '20.19-23', 'paralelo', [
      ['A', '20.19a', 'Os discípulos, com medo dos judeus.', 'μαθηταί'],
      ['B', '20.19b', '“Paz seja convosco!”', 'εἰρήνη'],
      ['C', '20.20a', 'Mostrou-lhes as mãos e o lado.'],
      ["A'", '20.20b', 'Os discípulos se alegraram ao ver o Senhor.', 'μαθηταί'],
      ["B'", '20.21', '“Paz seja convosco! Assim como o Pai me enviou, eu também vos envio.”', 'εἰρήνη'],
      ["C'", '20.22-23', 'Soprou sobre eles: “Recebei o Espírito Santo.”'],
    ], ['Os discípulos', 'Paz seja convosco', 'A ação de Jesus'],
    'Ênfase: do medo à alegria, e da alegria ao envio.'),
    q('Jesus e Tomé', '20.24-29', 'quiasma', [
      ['A', '20.24-25a', '“Vimos o Senhor!”', 'κύριον'],
      ['B', '20.25b', '“Se eu não vir… de modo algum crerei.”'],
      ['C', '20.26', '“Paz seja convosco!”'],
      ["B'", '20.27', '“Não sejas incrédulo, mas crente.”', 'πιστός'],
      ["A'", '20.28-29', '“Senhor meu e Deus meu!”', 'κύριός'],
    ], ['O Senhor', 'Crer', 'A paz'],
    'O centro é 20.26: a paz de Cristo vem ao encontro do que duvida.'),
    q('O propósito do livro', '20.30-31', 'paralelo', [
      ['A', '20.30a', 'Jesus fez muitos outros sinais.'],
      ['B', '20.30b', 'Que não estão escritos neste livro.'],
      ["B'", '20.31a', 'Estes, porém, foram escritos…'],
      ["A'", '20.31b', '…para que creiais que Jesus é o Cristo, o Filho de Deus.'],
    ], ['Jesus', 'Escrever'],
    'Ênfase: o livro foi escrito para que você creia em Jesus e tenha vida.'),
  ],

  38: [q('Jesus aparece a sete discípulos', '21.1-14', 'quiasma', [
    ['A', '21.1-3', 'Jesus se manifestou outra vez junto ao mar; naquela noite nada apanharam.', 'ἐφανέρωσεν'],
    ['B', '21.4-5', 'Os discípulos não sabiam que era Jesus.', 'ᾔδεισαν'],
    ['C', '21.6', 'Já não podiam puxar a rede, por causa da quantidade de peixes.', 'ἰχθύων'],
    ['D', '21.7-8', '“É o Senhor!”'],
    ["C'", '21.9-11', 'Cento e cinquenta e três peixes — e a rede não se rompeu.', 'ἰχθύων'],
    ["B'", '21.12-13', 'Sabiam que era o Senhor.', 'εἰδότες'],
    ["A'", '21.14', 'Esta foi a terceira vez que Jesus se manifestou ressuscitado.', 'ἐφανερώθη'],
  ], ['Jesus se manifesta', 'Não reconhecem / reconhecem', 'Muitos peixes', '“É o Senhor!”'],
  'O centro é 21.7: “É o Senhor!”')],

  39: [
    q('Jesus e Pedro', '21.15-19', 'paralelo', [
      ['A1', '21.15a', '“Simão, filho de João, amas-me mais do que estes?”', 'ἀγαπᾷς'],
      ['B1', '21.15b', '“Tu sabes que te amo.”', 'φιλῶ'],
      ['C1', '21.15c', '“Apascenta os meus cordeiros.”', 'ἀρνία'],
      ['A2', '21.16a', '“Simão, filho de João, amas-me?”', 'ἀγαπᾷς'],
      ['B2', '21.16b', '“Tu sabes que te amo.”', 'φιλῶ'],
      ['C2', '21.16c', '“Pastoreia as minhas ovelhas.”', 'πρόβατα'],
      ['A3', '21.17a', '“Simão, filho de João, tu me amas?”', 'φιλεῖς'],
      ['B3', '21.17b', '“Tu sabes que eu te amo.”', 'φιλῶ'],
      ['C3', '21.17c', '“Apascenta as minhas ovelhas.”', 'πρόβατα'],
      ['P', '21.18-19', '“Segue-me.”'],
    ], ['“Amas-me?”', '“Tu sabes que te amo”', '“Apascenta as minhas ovelhas”'],
    'Ênfase: três perguntas para três negações, e tudo termina no chamado “Segue-me” (21.19).'),
    q('Jesus e o discípulo amado', '21.20-25', 'quiasma', [
      ['A', '21.20', 'Pedro vê o discípulo a quem Jesus amava.', 'μαθητήν'],
      ['B', '21.21-22', '“Se eu quero que ele permaneça até que eu venha, que te importa? Segue-me tu.”', 'θέλω μένειν ἕως ἔρχομαι'],
      ["B'", '21.23', '“Se eu quero que ele permaneça até que eu venha…”', 'θέλω μένειν ἕως ἔρχομαι'],
      ["A'", '21.24-25', 'Este é o discípulo que testifica e escreveu estas coisas.', 'μαθητής'],
    ], ['O discípulo amado', '“Se eu quero que ele permaneça”'],
    'O centro é 21.22-23: o futuro está nas mãos de Cristo; a nossa parte é segui-lo.'),
  ],
};
