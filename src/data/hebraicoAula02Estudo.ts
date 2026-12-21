/* Hebraico Bíblico · Aula 02 — Estudo aprofundado de cada letra (piloto: álef).
   Regra: toda palavra hebraica é apontada por referência [osis, índice da palavra] em VERSOS
   (hebraicoAula02.ts), para sair sempre do texto da BHS, letra por letra, com acentos.
   Letras e sinais soltos (אֶ, אָ, אֱ…) são formas didáticas, não texto bíblico.
   Para acrescentar outra letra, basta criar a entrada ESTUDO[chave]; cada bloco é opcional. */

/** [osis, índice da palavra no versículo] */
export type RefPal = [string, number];
/** [osis, índice da palavra, índice do grupo (consoante + sinais)] */
export type RefGrupo = [string, number, number];

export interface Comportamento { titulo: string; texto: string; exemplos: RefPal[] }
export interface Ocorrencia { ref: RefGrupo; nota: string }
export interface SinalCartao {
  forma: string; nome: string; descricao: string; leitura: string; ocorrencias: Ocorrencia[];
  /** false = fica em “ver mais sinais” */
  principal?: boolean;
}
export interface Segmento { rot: string; grupos: number[]; texto: string }
export interface PalavraComentada {
  ref: RefPal; didatica: string; sbl: string; glosa: string; segmentos: Segmento[]; notas: string[];
}
export interface Erro { titulo: string; forma?: string; ref?: RefPal; texto: string }
export interface Classe { id: string; rot: string; explica: string }
export interface Classificacao {
  pergunta: string; classes: Classe[];
  /** grupos = grupos da palavra (texto com sinais); g = índice da ocorrência da letra */
  classe: (grupos: string[], g: number) => string;
}
export interface EstudoLetra {
  identidade?: { texto: string; ficha: [string, string][] };
  forma?: { comparar: { ch: string; nome: string }[]; texto: string; pronuncia: Comportamento[] };
  sinais?: { intro: string; cartoes: SinalCartao[]; nota?: string; gutural?: Comportamento };
  palavra?: PalavraComentada;
  erros?: Erro[];
  classificar?: Classificacao;
  dissertativa?: { pergunta: string; modelo: string };
}

const VOGAIS = /[ֱ-ֻ]/;

export const ESTUDO: Record<string, EstudoLetra> = {
  alef: {
    identidade: {
      texto: 'Álef é a primeira das 22 letras do alfabeto hebraico. É uma consoante, não a vogal A do português. Seu nome identifica a letra, mas não é pronunciado por inteiro dentro das palavras. Não possui forma final diferente. A letra participa da escrita das palavras, mas não recebe automaticamente o significado delas; sua função deve ser observada na palavra e no contexto.',
      ficha: [['Nome', 'álef (ʾālep̄)'], ['Posição', '1 de 22'], ['Valor numérico', '1'], ['Classe', 'gutural'], ['Forma final', 'não possui']],
    },
    forma: {
      comparar: [{ ch: 'א', nome: 'Álef' }, { ch: 'ע', nome: 'Áyin' }],
      texto: 'O álef (א) tem um traço diagonal e dois braços que nascem dela. Compare com o áyin (ע): são consoantes diferentes, não intercambiáveis.',
      pronuncia: [
        {
          titulo: 'Oclusão glotal',
          texto: 'Álef pode representar uma oclusão glotal (breve interrupção do ar na glote); a realização varia entre tradições. Nesta aula usamos uma aproximação didática próxima da pronúncia israelense.',
          exemplos: [['Deut.6.4', 5], ['Mic.6.8', 2]],
        },
        {
          titulo: 'Quiescente (mudo)',
          texto: 'Álef frequentemente fica quiescente: sem vogal própria e sem ser pronunciado. A sílaba se apoia na vogal da letra anterior.',
          exemplos: [['Gen.1.1', 1], ['Gen.1.1', 0]],
        },
        {
          titulo: 'Sem som de “h”',
          texto: 'Não acrescente som de “h” ao álef. Em Elohim, o “h” pertence à letra he (ה), não ao álef.',
          exemplos: [['Gen.1.1', 2]],
        },
      ],
    },
    sinais: {
      intro: 'Na escrita vocalizada, os sinais vocálicos (niqqud) não são letras novas; a consoante permanece, o sinal orienta a leitura. Toque em um cartão para ver o sinal em uma palavra real da BHS.',
      cartoes: [
        {
          forma: 'אֶ', nome: 'Segol', descricao: 'três pontos em triângulo', leitura: 'e', principal: true,
          ocorrencias: [
            { ref: ['Gen.1.1', 6, 2], nota: 'Em Gn 1.1, o segol aparece sob o rêsh.' },
            { ref: ['Deut.6.4', 5, 0], nota: 'Em Dt 6.4, o segol aparece sob o próprio álef.' },
          ],
        },
        {
          forma: 'אָ', nome: 'Qamats', descricao: 'sinal semelhante a um pequeno T', leitura: 'a (qamats gadol); o em sílaba fechada átona (qamats qatan)', principal: true,
          ocorrencias: [{ ref: ['Gen.1.1', 6, 1], nota: 'Qamats sob o álef. Ao lado dele, o pequeno traço vertical é o meteg.' }],
        },
        {
          forma: 'אֱ', nome: 'Ḥaṭep̄ segol', descricao: 'segol + shewa (cinco pontos), vogal reduzida', leitura: 'e (breve)', principal: true,
          ocorrencias: [{ ref: ['Gen.1.1', 2, 0], nota: 'Ḥaṭep̄ segol sob o álef: a palavra começa com “e” breve.' }],
        },
        { forma: 'אֵ', nome: 'Tsere', descricao: 'dois pontos lado a lado', leitura: 'e (longo)', ocorrencias: [{ ref: ['Gen.1.1', 3, 0], nota: 'Tsere sob o álef.' }] },
        { forma: 'אַ', nome: 'Pataḥ', descricao: 'traço horizontal', leitura: 'a', ocorrencias: [{ ref: ['Gen.12.1', 3, 0], nota: 'Pataḥ sob o álef.' }] },
        { forma: 'אֲ', nome: 'Ḥaṭep̄ pataḥ', descricao: 'pataḥ + shewa, vogal reduzida', leitura: 'a (breve)', ocorrencias: [{ ref: ['Gen.12.1', 12, 0], nota: 'Ḥaṭep̄ pataḥ sob o álef.' }] },
      ],
      nota: 'O qamats pode ter leitura “o” em determinados contextos; não memorize esse sinal como “a” em todas as palavras.',
      gutural: {
        titulo: 'Gutural: shewa composto (ḥaṭep̄)',
        texto: 'Por ser gutural, o álef não recebe shewa simples vocal; recebe shewa composto (ḥaṭep̄). Por isso Elohim (Gn 1.1) começa com ḥaṭep̄ segol, e não com shewa.',
        exemplos: [['Gen.1.1', 2], ['Gen.12.1', 12]],
      },
    },
    palavra: {
      ref: ['Gen.1.1', 2],
      didatica: 'e-lo-HIM',
      sbl: 'ʾĕlōhîm',
      glosa: 'Deus',
      segmentos: [
        { rot: 'e', grupos: [0], texto: 'Álef com ḥaṭep̄ segol: a leitura começa com “e” breve. O álef é a consoante; o sinal é a vogal.' },
        { rot: 'lo', grupos: [1], texto: 'Lámed com ḥolem: o ponto acima, à esquerda, indica “o”.' },
        { rot: 'hi', grupos: [2, 3], texto: 'He com ḥireq (ponto abaixo → “i”). O yod acompanha esse “i” sem som próprio: é o ḥireq male. O atnaḥ, acento em forma de arco sob o he, marca aqui a sílaba tônica.' },
        { rot: 'm', grupos: [4], texto: 'Mem final (ם): a forma de מ usada no fim da palavra.' },
      ],
      notas: [
        'Lê-se da direita para a esquerda: o álef é a primeira letra, à direita.',
        'O “h” de Elohim tem leve saída de ar e pertence ao he, não ao álef.',
        'HIM é a sílaba tônica (milraʿ, acento na última sílaba). O próprio atnaḥ da BHS confirma isso.',
        'A transliteração é apoio aproximado, não transcrição fonética exata.',
        'A palavra inteira significa “Deus” neste contexto; o álef isolado não tem esse significado.',
      ],
    },
    erros: [
      { titulo: 'Álef não é a vogal A', forma: 'א', texto: 'A letra pode acompanhar diferentes sinais vocálicos.' },
      { titulo: 'Álef e áyin', forma: 'א ע', texto: 'São letras diferentes, mesmo quando as leituras se aproximam na convenção adotada.' },
      { titulo: 'Letra e sinal', forma: 'אֱ', texto: 'Consoante e sinal vocálico têm funções diferentes.' },
      { titulo: 'Palavra em contexto', ref: ['Gen.1.1', 2], texto: 'O significado pertence à palavra inteira, não à letra isolada.' },
    ],
    classificar: {
      pergunta: 'Este álef tem vogal própria ou é quiescente?',
      classes: [
        { id: 'vogal', rot: 'Tem vogal própria', explica: 'O álef inicia uma sílaba: há um sinal vocálico sob ou junto dele (ou a vogal ô/û vem escrita no vav que o segue).' },
        { id: 'quiescente', rot: 'Quiescente (mudo)', explica: 'O álef não tem vogal própria e não é pronunciado: a sílaba se apoia na vogal da letra anterior.' },
      ],
      classe: (gs, g) => {
        if (VOGAIS.test(gs[g])) return 'vogal';
        const prox = gs[g + 1] ?? '';
        if (g === 0 || (prox.startsWith('ו') && /[ֹּ]/.test(prox))) return 'vogal';
        return 'quiescente';
      },
    },
    dissertativa: {
      pergunta: 'Explique, com suas palavras, a diferença entre letra, sinal vocálico e palavra, usando אֱלֹהִ֑ים (Gn 1.1) como exemplo.',
      modelo: 'A letra é a consoante escrita no texto: em אֱלֹהִ֑ים (Gn 1.1), o álef (א) é a primeira consoante. O sinal vocálico (niqqud) não é letra: é a marca que orienta a leitura, como o ḥaṭep̄ segol sob o álef, que faz a palavra começar com “e”. A palavra é a unidade que tem sentido: só a palavra inteira significa “Deus” em Gn 1.1; a letra isolada não carrega esse significado.',
    },
  },
};
