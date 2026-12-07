import type { TrilhaArea } from '../components/TeologiaTrilhas';

/* Trilhas da área Teologia Exegética.
   Para publicar uma aula: acrescente `link: '/teologia/exegetica/grego/aula-01'` (e a rota em App.tsx).
   Para acrescentar aulas: inclua novos itens no nível — a numeração e as contagens são automáticas. */

export const TRILHAS_EXEGETICA: TrilhaArea[] = [
  {
    id: 'grego',
    nome: 'Grego Bíblico',
    sub: 'Koinê do Novo Testamento',
    glifo: 'Αα',
    marcaDagua: 'ἐν ἀρχῇ ἦν ὁ λόγος',
    lingua: 'grc',
    cor: '#60a5fa',
    desc: 'Do alfabeto à leitura do Novo Testamento grego: morfologia nominal e verbal, sintaxe e exegese de textos selecionados, sempre com o texto bíblico diante dos olhos.',
    refs: {
      pt: 'REGA, Lourenço Stelio; BERGMANN, Johannes. Noções do grego bíblico: gramática fundamental. São Paulo: Vida Nova, 2004.',
      en: 'MOUNCE, William D. Basics of Biblical Greek: grammar. 4. ed. Grand Rapids: Zondervan, 2019.',
    },
    niveis: [
      {
        nome: 'Fundamentos',
        desc: 'Ler e pronunciar o grego; o sistema nominal.',
        aulas: [
          { nome: 'Por que estudar grego?', amostra: 'λόγος', desc: 'Todos leem o mesmo versículo, nem todos enxergam o mesmo: cinco casos do Novo Testamento, do original à pregação', link: '/teologia/exegetica/grego/aula-01' },
          { nome: 'Alfabeto e pronúncia', amostra: 'α β γ δ', desc: 'As 24 letras, ditongos e a pronúncia erasmiana' },
          { nome: 'Acentos, espíritos e pontuação', amostra: 'ἁ ἀ ά ᾶ', desc: 'Sinais diacríticos e como ler um texto do NA28' },
          { nome: 'O artigo e a 2ª declinação', amostra: 'ὁ λόγος', desc: 'Casos, gênero e número; o substantivo masculino' },
          { nome: 'A 1ª declinação', amostra: 'ἡ ἀλήθεια', desc: 'Substantivos femininos e o artigo feminino' },
          { nome: 'Preposições', amostra: 'ἐν Χριστῷ', desc: 'Preposições e seus casos; “em Cristo” em Paulo' },
          { nome: 'Adjetivos', amostra: 'ἀγαθός', desc: 'Concordância, posição atributiva e predicativa' },
          { nome: 'A 3ª declinação', amostra: 'ἡ σάρξ', desc: 'Radicais consonantais e a regra das oclusivas' },
          { nome: 'Pronomes', amostra: 'ἐγώ, σύ', desc: 'Pessoais, demonstrativos, relativos e interrogativos' },
        ],
      },
      {
        nome: 'Sistema verbal',
        desc: 'Tempo, aspecto, voz e modo.',
        aulas: [
          { nome: 'Introdução ao verbo', amostra: 'λύω', desc: 'Aspecto verbal: a ação vista de dentro ou de fora' },
          { nome: 'Presente ativo do indicativo', amostra: 'πιστεύω', desc: 'Desinências primárias e o verbo εἰμί' },
          { nome: 'Voz média e passiva', amostra: 'ἔρχομαι', desc: 'Depoentes e o sentido da voz média' },
          { nome: 'Imperfeito e futuro', amostra: 'ἔλυον · λύσω', desc: 'O aumento e o sigma do futuro' },
          { nome: 'Aoristo', amostra: 'ἔλυσα', desc: 'Primeiro e segundo aoristo; o aspecto perfectivo' },
          { nome: 'Perfeito', amostra: 'τετέλεσται', desc: 'Reduplicação e o estado resultante (Jo 19.30)' },
          { nome: 'Particípio', amostra: 'πιστεύων', desc: 'Usos adjetivo, substantivo e adverbial' },
          { nome: 'Subjuntivo, imperativo e infinitivo', amostra: 'ἵνα πιστεύητε', desc: 'Os modos não indicativos e as orações de propósito' },
          { nome: 'Verbos em -μι', amostra: 'δίδωμι', desc: 'A conjugação atemática' },
        ],
      },
      {
        nome: 'Sintaxe e leitura',
        desc: 'Do parsing à exegese do texto.',
        aulas: [
          { nome: 'Sintaxe dos casos', amostra: 'ἡ ἀγάπη τοῦ θεοῦ', desc: 'Genitivo subjetivo, objetivo e outros usos' },
          { nome: 'Orações e conjunções', amostra: 'γάρ · οὖν', desc: 'Diagramação do texto e o fluxo do argumento' },
          { nome: 'Ferramentas exegéticas', amostra: 'BDAG', desc: 'Léxicos, concordâncias, NA28/UBS5 e software bíblico' },
          { nome: 'Leitura: 1 João 1', amostra: 'ὃ ἦν ἀπ’ ἀρχῆς', desc: 'Leitura guiada com análise gramatical' },
          { nome: 'Leitura: João 1.1-18', amostra: 'ἐν ἀρχῇ ἦν', desc: 'O prólogo de João no original' },
          { nome: 'Exegese: Efésios 2.1-10', amostra: 'χάριτί ἐστε σεσῳσμένοι', desc: 'Do texto grego ao esboço do sermão' },
        ],
      },
    ],
  },
  {
    id: 'hebraico',
    nome: 'Hebraico Bíblico',
    sub: 'Hebraico do Antigo Testamento',
    glifo: 'אב',
    marcaDagua: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים',
    lingua: 'he',
    cor: '#fbbf24',
    desc: 'Das consoantes e vogais massoréticas à leitura da Bíblia Hebraica: substantivo, estado construto, os binyanim e a sintaxe narrativa, com textos do Pentateuco, dos Salmos e dos Profetas.',
    refs: {
      pt: 'KELLEY, Page H. Hebraico bíblico: uma gramática introdutória. São Leopoldo: Sinodal, 1998.',
      en: 'PRATICO, Gary D.; VAN PELT, Miles V. Basics of Biblical Hebrew: grammar. 3. ed. Grand Rapids: Zondervan, 2019.',
    },
    niveis: [
      {
        nome: 'Fundamentos',
        desc: 'Escrita, vogais e o sistema nominal.',
        aulas: [
          { nome: 'Por que estudar hebraico?', amostra: 'עֵזֶר כְּנֶגְדּוֹ', desc: 'Gênesis 2.18 na BHS: raiz, prefixo, sufixo e a palavra que a tradução escondeu', link: '/teologia/exegetica/hebraico/aula-01' },
          { nome: 'Alfabeto e escrita', amostra: 'א ב ג ד', desc: 'As 22 consoantes, letras finais e a direção da escrita', link: '/teologia/exegetica/hebraico/aula-02' },
          { nome: 'Vogais massoréticas', amostra: 'בָּ בֵּ בִּ בֹּ בֻּ', desc: 'Sinais vocálicos, vogais longas e breves' },
          { nome: 'Dagesh, sheva e sílabas', amostra: 'בְּ', desc: 'Dagesh forte e lene, sheva vocálico e silábico' },
          { nome: 'Artigo e conjunção', amostra: 'הַמֶּלֶךְ · וְ', desc: 'O artigo definido e o vav conjuntivo' },
          { nome: 'Substantivo: gênero e número', amostra: 'סוּסִים', desc: 'Masculino, feminino, plural e dual' },
          { nome: 'Preposições', amostra: 'בְּ כְּ לְ', desc: 'Preposições inseparáveis e independentes' },
          { nome: 'Adjetivos', amostra: 'טוֹב', desc: 'Usos atributivo, predicativo e substantivo' },
          { nome: 'Estado construto', amostra: 'דְּבַר יְהוָה', desc: 'A cadeia construta: “palavra do SENHOR”' },
          { nome: 'Sufixos pronominais', amostra: 'אֱלֹהֵינוּ', desc: 'Pronomes pessoais e sufixos em nomes e preposições' },
        ],
      },
      {
        nome: 'Sistema verbal',
        desc: 'A raiz trilítere e os binyanim.',
        aulas: [
          { nome: 'A raiz e o verbo', amostra: 'ק־ט־ל', desc: 'Raízes trilíteres, conjugações e aspecto' },
          { nome: 'Qal perfeito', amostra: 'קָטַל', desc: 'O perfeito e a ação completa' },
          { nome: 'Qal imperfeito', amostra: 'יִקְטֹל', desc: 'O imperfeito e a ação incompleta' },
          { nome: 'Wayyiqtol e weqatal', amostra: 'וַיֹּאמֶר', desc: 'A sequência narrativa: “e disse…”' },
          { nome: 'Imperativo, infinitivo e particípio', amostra: 'שְׁמַע', desc: 'O Shemá e as formas não finitas' },
          { nome: 'Verbos fracos', amostra: 'עָשָׂה', desc: 'Guturais, III-hê, I-nun e verbos ocos' },
          { nome: 'Niphal', amostra: 'נִקְטַל', desc: 'Passivo e reflexivo' },
          { nome: 'Piel e Pual', amostra: 'קִטֵּל', desc: 'O radical intensivo/factitivo' },
          { nome: 'Hiphil e Hophal', amostra: 'הִקְטִיל', desc: 'O radical causativo' },
          { nome: 'Hithpael', amostra: 'הִתְקַטֵּל', desc: 'O radical reflexivo-iterativo' },
        ],
      },
      {
        nome: 'Sintaxe e leitura',
        desc: 'Da gramática à exegese do Antigo Testamento.',
        aulas: [
          { nome: 'Sintaxe narrativa e poética', amostra: 'וַיְהִי', desc: 'Marcadores de discurso e paralelismo hebraico' },
          { nome: 'Ferramentas exegéticas', amostra: 'BHS', desc: 'BHS/BHQ, aparato massorético, HALOT e software' },
          { nome: 'Leitura: Gênesis 1.1-5', amostra: 'בְּרֵאשִׁית', desc: 'A criação no original' },
          { nome: 'Leitura: Deuteronômio 6.4-9', amostra: 'שְׁמַע יִשְׂרָאֵל', desc: 'O Shemá e a sintaxe do mandamento' },
          { nome: 'Leitura: Salmo 23', amostra: 'יְהוָה רֹעִי', desc: 'Poesia hebraica e imagens pastorais' },
          { nome: 'Exegese: Isaías 53', amostra: 'עַבְדִּי', desc: 'O Servo sofredor: do texto hebraico ao sermão' },
        ],
      },
    ],
  },
  {
    id: 'hermeneutica',
    nome: 'Hermenêutica e Método',
    sub: 'Interpretação gramático-histórica',
    glifo: '🔑',
    cor: '#f472b6',
    desc: 'Princípios e métodos de interpretação da Escritura: a analogia da fé, o contexto histórico e literário, os gêneros bíblicos e o método histórico-gramatical.',
    refs: {
      pt: 'KAISER JR., Walter C.; SILVA, Moisés. Introdução à hermenêutica bíblica. São Paulo: Cultura Cristã, 2002.',
      en: 'VANHOOZER, Kevin J. Is there a meaning in this text? The Bible, the reader, and the morality of literary knowledge. Grand Rapids: Zondervan, 1998.',
    },
    niveis: [
      {
        nome: 'Princípios',
        aulas: [
          { nome: 'O que é hermenêutica?', desc: 'Hermenêutica, exegese e exposição; a Escritura interpreta a Escritura (CFW I.9)' },
          { nome: 'História da interpretação', desc: 'Dos Pais à Reforma: alegoria, quadriga e o sentido literal' },
          { nome: 'O método histórico-gramatical', desc: 'Contexto histórico, análise gramatical e intenção do autor' },
          { nome: 'Contexto literário e gêneros', desc: 'Narrativa, lei, poesia, profecia, evangelho, epístola e apocalipse' },
          { nome: 'Analogia da fé e teologia bíblica', desc: 'A unidade do cânon e a leitura cristocêntrica' },
          { nome: 'Hermenêutica contemporânea', desc: 'Leitor, texto e autor: o debate desde Gadamer até Vanhoozer' },
        ],
      },
    ],
  },
  {
    id: 'critica-textual',
    nome: 'Crítica Textual',
    sub: 'Manuscritos e transmissão',
    glifo: '📜',
    cor: '#a78bfa',
    desc: 'Como o texto bíblico chegou até nós: manuscritos, famílias textuais, variantes e os princípios para estabelecer o texto original.',
    refs: {
      pt: 'PAROSCHI, Wilson. Origem e transmissão do texto do Novo Testamento. Barueri: Sociedade Bíblica do Brasil, 2012.',
      en: 'WEGNER, Paul D. A student’s guide to textual criticism of the Bible. Downers Grove: IVP Academic, 2006.',
    },
    niveis: [
      {
        nome: 'Introdução',
        aulas: [
          { nome: 'Por que crítica textual?', desc: 'Inspiração, preservação e a tarefa de restaurar o texto' },
          { nome: 'Manuscritos do Antigo Testamento', desc: 'Texto massorético, Qumran, Septuaginta e Pentateuco Samaritano' },
          { nome: 'Manuscritos do Novo Testamento', desc: 'Papiros, unciais, minúsculos, versões e Pais da Igreja' },
          { nome: 'Lendo o aparato crítico', desc: 'Critérios internos e externos e a prática com o NA28 e a BHS' },
        ],
      },
    ],
  },
  {
    id: 'exegese-aplicada',
    nome: 'Exegese Aplicada',
    sub: 'Do texto ao púlpito',
    glifo: '🎙️',
    cor: '#34d399',
    desc: 'Da análise do texto à pregação e ao ensino fiel: o percurso completo do original ao sermão expositivo.',
    refs: {
      pt: 'FEE, Gordon D.; STUART, Douglas. Entendes o que lês? 3. ed. São Paulo: Vida Nova, 2011.',
      en: 'FEE, Gordon D. New Testament exegesis: a handbook for students and pastors. 3. ed. Louisville: Westminster John Knox Press, 2002.',
    },
    niveis: [
      {
        nome: 'Prática',
        aulas: [
          { nome: 'Os passos da exegese', desc: 'Delimitação da perícope, tradução, análise e síntese' },
          { nome: 'Diagramação e estrutura', desc: 'Visualizar o argumento do texto: o método da Bíblia Visual Expositiva' },
          { nome: 'Da exegese à teologia', desc: 'Ideia central, contexto canônico e implicações doutrinárias' },
          { nome: 'Da teologia ao sermão', desc: 'Esboço expositivo, ilustração e aplicação fiel' },
        ],
      },
    ],
  },
];
