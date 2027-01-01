import type { ConteudoDia, FalaConteudo } from '../index';

/* Montagem enxuta dos dias de janeiro: as 8 fases são sempre as mesmas,
   então cada dia só informa títulos, falas, perguntas e passos. */
export const P = (texto: string): FalaConteudo => ({ voz: 'pastoral', texto });
export const U = (texto: string): FalaConteudo => ({ voz: 'pessoa', texto });
export const S: FalaConteudo = { voz: 'pausa', texto: 'silêncio' };

/** [título, falas, pergunta do ⏸️] */
type Conversa = [string, FalaConteudo[], string];

const FASES: [string, string][] = [
  ['🪑', 'Acolhimento'], ['🔍', 'Gatilhos'], ['🧠', 'Pensamentos'],
  ['❤️', 'Coração'], ['📖', 'Resposta de Deus'], ['✝️', 'Esperança em Cristo'],
];

interface DiaJaneiro {
  data: string; pergunta: string; titulo: string; emoji: string; subtitulo: string; frase: string;
  conversa: [Conversa, Conversa, Conversa, Conversa, Conversa, Conversa];
  pratica: { titulo: string; convite: string; passos: string[] };
  oracao: { titulo: string; texto: string };
  cuidado?: boolean;
}

/** A palavra hebraica vem de ./palavras e o bloco "Amanhã" é calculado pelo plano. */
export function dia(d: DiaJaneiro): ConteudoDia {
  return {
    data: d.data, status: 'publicado',
    pergunta: d.pergunta, titulo: d.titulo, emoji: d.emoji, subtitulo: d.subtitulo, frase_do_dia: d.frase,
    fases: [
      ...d.conversa.map(([titulo, falas, pausa], i) => ({
        numero: i + 1, emoji: FASES[i][0], fase: FASES[i][1], titulo, falas, lista: null, pergunta_pausa: pausa,
      })),
      { numero: 7, emoji: '✅', fase: 'Passo prático', titulo: d.pratica.titulo, falas: [P(d.pratica.convite)], lista: d.pratica.passos, pergunta_pausa: null },
      { numero: 8, emoji: '🙏', fase: 'Oração', titulo: d.oracao.titulo, falas: [], lista: null, pergunta_pausa: null },
    ],
    oracao: d.oracao.texto,
    amanha: null,
    nota_cuidado: d.cuidado ?? false,
    versiculo_ancora: null,
  };
}
