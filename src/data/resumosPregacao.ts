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
