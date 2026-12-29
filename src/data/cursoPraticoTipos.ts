/* Modelo dos cursos práticos de /teologia/cursos-livres (ver CursoPraticoLayout). */

export interface EncontroCurso {
  /** Divisão do livro; um subtítulo aparece quando ela muda. */
  parte?: string;
  titulo: string;
  tema: string;
  pergunta: string;
  ideia: string;
  /** Conceito e exemplo tirados do livro-base. */
  conceito?: string;
  exemplo?: string;
  /** Diálogo com o livro a partir da Bíblia. */
  escritura?: string;
  /** Leitura no livro-base; com `rota`, vira link para a página do capítulo no site. */
  leituras: { rotulo: string; rota?: string }[];
  textos: string[];
  oficina: string;
  semana: string;
  /** Rota da aula completa, quando publicada. */
  link?: string;
}

/** Referência ABNT; o título vai entre **asteriscos duplos**. */
export interface Obra { abnt: string; nota: string }

export interface CursoPratico {
  /** A parte entre *asteriscos* recebe a cor do curso. */
  titulo: string;
  cor: string;
  chamada: string;
  apresentacao: string;
  livro: { titulo: string; autor: string; edicao: string; abnt: string; capa?: string };
  ferramenta: { titulo: string; intro: string; perguntas: { t: string; d: string }[] };
  trajetoria?: { titulo: string; intro: string; marcos: { quando: string; texto: string }[] };
  quadro?: { titulo: string; colunas: [string, string, string]; linhas: [string, string, string][] };
  introEncontros: string;
  encontros: EncontroCurso[];
  fecho?: { titulo: string; paragrafos: string[] };
  bibliografia: { nacionais: Obra[]; internacionais: Obra[] };
}
