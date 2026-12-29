import type { CursoPratico } from './cursoPraticoTipos';
import { CURSO_POLITICA } from './cursoTeologiaPolitica';
import { CURSO_SCRUTON } from './cursoScruton';

/* Cursos livres exibidos em /teologia/cursos-livres.
   Para incluir um curso: acrescente um item abaixo. As aulas publicadas contam sozinhas. */

interface Texto { pt: string; en: string }

export interface CursoLivre {
  id: string;
  /** Capa do livro-base. */
  capa?: string;
  cor: string;
  path: string;
  titulo: Texto;
  descricao: Texto;
  /** Total de aulas do programa. */
  total: number;
  /** Aulas já publicadas no site. */
  prontas: number;
}

const contar = (c: CursoPratico) => ({
  cor: c.cor,
  capa: c.livro.capa,
  total: c.encontros.length,
  prontas: c.encontros.filter(e => e.link).length,
});

export const CURSOS_LIVRES: CursoLivre[] = [
  {
    id: 'idolatria-politica', path: '/teologia/cursos-livres/idolatria-politica',
    titulo: { pt: 'Idolatria Política', en: 'Political Idolatry' },
    descricao: {
      pt: 'Visões e ilusões políticas, de David Koyzis, capítulo por capítulo: cinco ideologias examinadas à luz da Escritura, com oficinas práticas.',
      en: 'David Koyzis’s Political Visions and Illusions, chapter by chapter: five ideologies examined in the light of Scripture, with practical workshops.',
    },
    ...contar(CURSO_POLITICA),
  },
  {
    id: 'ser-conservador-compensa', path: '/teologia/cursos-livres/ser-conservador-compensa',
    titulo: { pt: 'Ser Conservador Compensa?', en: 'Is Being a Conservative Worth It?' },
    descricao: {
      pt: 'Como ser um conservador, de Roger Scruton, capítulo por capítulo: o lar, a nação, o mercado, a liberdade e o que vale a pena guardar.',
      en: 'Roger Scruton’s How to Be a Conservative, chapter by chapter: home, nation, market, freedom and what is worth keeping.',
    },
    ...contar(CURSO_SCRUTON),
  },
];
