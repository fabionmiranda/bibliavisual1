/* Textos para divulgar as aulas de Teologia Exegética (botões abaixo do e-book).
   Regras:
   - começam com uma pergunta provocadora tirada da aula, sempre com a referência bíblica;
   - trazem algo bem prático do conteúdo da aula (um teste que a pessoa faz na hora), para chamar atenção;
   - terminam SEMPRE com o convite “se deseja aprender mais, acesse” + o link da aula (última linha). */

export const SITE = 'https://bibliavisual.fabionmiranda.com';

export interface TextosAula { url: string; resumo: string; legenda: string }

/** Fecho padrão: convite para aprender mais e o link como última linha. */
const comLink = (corpo: string, url: string) =>
  `${corpo.trim()}\n\n📚 Se você deseja aprender mais, acesse a aula completa (videoaula, infográficos e e-book em PDF):\n👉 ${url}`;

/* ─── Hebraico · Aula 01 ───────────────────────────────────────────── */
const URL_HE_01 = `${SITE}/teologia/exegetica/hebraico/aula-01`;

export const HEBRAICO_AULA_01: TextosAula = {
  url: URL_HE_01,
  resumo: comLink(`❓ Você já leu “Bondade e misericórdia certamente me seguirão” (Sl 23.6) e imaginou a bondade de Deus andando atrás de você, sem pressa? O hebraico diz outra coisa.

📖 HEBRAICO BÍBLICO · AULA 01
Todos leem o mesmo versículo. Nem todos ouvem o mesmo.

🧪 Faça estes 5 testes com a sua Bíblia aberta:

1️⃣ Salmo 23.6: leia de novo trocando “seguirão” por “perseguirão”. O verbo é radáf, usado para o exército que corre atrás do inimigo. A bondade de Deus está correndo para alcançar você.

2️⃣ Salmo 1.2: leia o versículo em voz baixa, duas vezes, devagar. Pronto: você meditou. Hagá, “meditar”, é murmurar, o mesmo verbo do leão que rosna (Is 31.4).

3️⃣ Gênesis 2.18: troque “auxiliadora” por “socorro”. Ézer é a mesma palavra de “o meu socorro vem do SENHOR” (Sl 121.2). Não é ajudante de segunda categoria.

4️⃣ Gênesis 1.1: pense em algo que você “criou” esta semana. Você usou material. Bará, “criar”, tem sempre Deus como sujeito, e o texto nunca menciona matéria-prima.

5️⃣ Isaías 6.3: diga “santo, santo, santo”. Em hebraico, repetir é o jeito de dizer “o mais santo de todos”. Por isso Isaías responde: “Ai de mim!” (Is 6.5).

A tradução está certa. O original mostra mais. 🔥`, URL_HE_01),
  legenda: comLink(`“Bondade e misericórdia certamente me seguirão todos os dias da minha vida” (Sl 23.6). 🤔 E se o hebraico disser que elas não só seguem você, mas perseguem?

🧪 Teste rápido:
Leia o versículo de novo trocando “seguirão” por “perseguirão”.

O verbo é radáf, o mesmo do exército que corre atrás do inimigo para alcançá-lo. 🏃
A bondade de Deus não está passeando atrás de você. Ela está correndo para alcançar você, todos os dias.

Mais dois testes da Aula 01 de Hebraico Bíblico:
🗣️ Sl 1.2: leia em voz baixa, duas vezes. Isso é meditar (hagá = murmurar).
🧩 Gn 2.18: troque “auxiliadora” por “socorro”, a mesma palavra usada para Deus (Sl 121.2).

Todos leem o mesmo versículo. Nem todos ouvem o mesmo. 📖
Mande para quem precisa saber que está sendo perseguido pela bondade de Deus. 🙌

#hebraicobiblico #hebraico #salmo23 #exegese #teologia #biblia #bibliavisual`, URL_HE_01),
};

/* ─── Hebraico · Aula 02 ───────────────────────────────────────────── */
const URL_HE_02 = `${SITE}/teologia/exegetica/hebraico/aula-02`;

export const HEBRAICO_AULA_02: TextosAula = {
  url: URL_HE_02,
  resumo: comLink(`❓ A primeira palavra da Bíblia, bereshít, “No princípio” (Gn 1.1), tem uma letra que você não pronuncia. Qual é, e por que ela está lá?

📖 HEBRAICO BÍBLICO · AULA 02
Alfabeto e escrita: 22 letras e 5 formas finais. Aprenda a ler, escrevendo.

🧪 Teste de 1 minuto: você vai ler hebraico agora.

1️⃣ Olhe a primeira palavra da Bíblia: בְּרֵאשִׁ֖ית (Gn 1.1). O hebraico se lê da direita para a esquerda. No meio dela está o א, o álef. Ele está escrito, mas fica mudo: “be-re-SHIT”.

2️⃣ Agora olhe אֱלֹהִ֑ים, Elohim, “Deus” (Gn 1.1). O mesmo א, à direita, com cinco pontinhos embaixo. São os pontos que dão o som “e”. A letra não é a vogal; o sinal é.

3️⃣ Pegue papel e caneta e escreva o א em 3 traços: primeiro a diagonal; depois o braço de cima, à direita; por fim a perna de baixo, à esquerda. Repita 10 vezes.

4️⃣ Abra Dt 6.4, “Ouve, Israel…”. No texto hebraico, duas letras são escritas maiores: o ע de shemá (“Ouve”) e o ד de ekhád (“único”).

✅ Pronto: você reconheceu uma letra, um sinal vocálico e uma palavra da Bíblia no original. Na aula você faz isso com as 22 letras e as 5 formas finais, com caligrafia animada, exercícios e versículos da Bíblia Hebraica (BHS).`, URL_HE_02),
  legenda: comLink(`A primeira palavra da Bíblia, bereshít, “No princípio” (Gn 1.1), tem uma letra que ninguém pronuncia. 🤫 Você sabe qual é?

🧪 Teste rápido:
👉 בְּרֵאשִׁ֖ית: leia da direita para a esquerda. No meio está o א (álef). Ele está escrito, mas fica mudo: “be-re-SHIT”.
👉 אֱלֹהִ֑ים (Elohim, “Deus”, Gn 1.1): o mesmo א, agora com cinco pontinhos embaixo. São eles que dão o som “e”.

Conclusão: o álef não é a vogal “a”. A letra é a consoante; o sinal embaixo é a vogal. 💡

✍️ Desafio: escreva o א no papel em 3 traços (diagonal, braço de cima, perna de baixo) e poste a foto.

Na Aula 02 de Hebraico Bíblico você aprende as 22 letras escrevendo, com animação dos traços e exercícios em versículos reais da Bíblia Hebraica. 📖

#hebraicobiblico #alfabetohebraico #hebraico #exegese #teologia #biblia #bibliavisual`, URL_HE_02),
};
