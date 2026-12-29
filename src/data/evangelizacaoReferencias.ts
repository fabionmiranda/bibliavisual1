// Referências bibliográficas (ABNT NBR 6023) da área de Evangelização.
// Cada obra tem um id curto usado nas notas de rodapé da página.

export interface Referencia {
  id: string;
  autor: string;        // nome como aparece no texto: "Mark Dever"
  abnt: string;         // referência completa (sem o título em negrito)
  titulo: string;       // título destacado em negrito na ABNT
  resto: string;        // o que vem depois do título
  origem: 'brasil' | 'mundo';
}

export const REFERENCIAS: Referencia[] = [
  {
    id: 'carey', autor: 'William Carey', origem: 'mundo',
    abnt: 'CAREY, William.', titulo: 'An enquiry into the obligations of Christians to use means for the conversion of the heathens',
    resto: '. Leicester: Ann Ireland, 1792.',
  },
  {
    id: 'carson-joao', autor: 'D. A. Carson', origem: 'mundo',
    abnt: 'CARSON, D. A.', titulo: 'O comentário de João',
    resto: '. São Paulo: Shedd Publicações, 2007.',
  },
  {
    id: 'chapell', autor: 'Bryan Chapell', origem: 'mundo',
    abnt: 'CHAPELL, Bryan.', titulo: 'Pregação cristocêntrica',
    resto: ': restaurando o sermão expositivo. São Paulo: Cultura Cristã, 2002.',
  },
  {
    id: 'westminster', autor: 'Confissão de Westminster', origem: 'mundo',
    abnt: 'CONFISSÃO de Fé de Westminster.', titulo: '',
    resto: ' São Paulo: Cultura Cristã, 2017.',
  },
  {
    id: 'dever-evang', autor: 'Mark Dever', origem: 'mundo',
    abnt: 'DEVER, Mark.', titulo: 'O evangelho e a evangelização pessoal',
    resto: '. São José dos Campos: Fiel, 2011.',
  },
  {
    id: 'dever-nove', autor: 'Mark Dever', origem: 'mundo',
    abnt: 'DEVER, Mark.', titulo: 'Nove marcas de uma igreja saudável',
    resto: '. São José dos Campos: Fiel, 2007.',
  },
  {
    id: 'ferreira', autor: 'Franklin Ferreira', origem: 'brasil',
    abnt: 'FERREIRA, Franklin.', titulo: 'Servos de Deus',
    resto: ': espiritualidade e teologia na história da igreja. São José dos Campos: Fiel, 2014.',
  },
  {
    id: 'gilbert', autor: 'Greg Gilbert', origem: 'mundo',
    abnt: 'GILBERT, Greg.', titulo: 'O que é o evangelho?',
    resto: ' São José dos Campos: Fiel, 2011.',
  },
  {
    id: 'hendriksen-joao', autor: 'William Hendriksen', origem: 'mundo',
    abnt: 'HENDRIKSEN, William.', titulo: 'João',
    resto: '. São Paulo: Cultura Cristã, 2004. (Comentário do Novo Testamento).',
  },
  {
    id: 'keller', autor: 'Timothy Keller', origem: 'mundo',
    abnt: 'KELLER, Timothy.', titulo: 'A fé na era do ceticismo',
    resto: ': como a razão explica Deus. São Paulo: Vida Nova, 2015.',
  },
  {
    id: 'keller-centrada', autor: 'Timothy Keller', origem: 'mundo',
    abnt: 'KELLER, Timothy.', titulo: 'Igreja centrada',
    resto: ': desenvolvendo em sua cidade um ministério equilibrado e centrado no evangelho. São Paulo: Vida Nova, 2014.',
  },
  {
    id: 'reinke', autor: 'Tony Reinke', origem: 'mundo',
    abnt: 'REINKE, Tony.', titulo: '12 maneiras como seu celular está transformando você',
    resto: '. São José dos Campos: Fiel, 2020.',
  },
  {
    id: 'spurgeon-licoes', autor: 'C. H. Spurgeon', origem: 'mundo',
    abnt: 'SPURGEON, Charles H.', titulo: 'Lições aos meus alunos',
    resto: '. São Paulo: PES, 1990.',
  },
  {
    id: 'lloyd-jones', autor: 'D. Martyn Lloyd-Jones', origem: 'mundo',
    abnt: 'LLOYD-JONES, D. Martyn.', titulo: 'Pregação e pregadores',
    resto: '. São José dos Campos: Fiel, 1984.',
  },
  {
    id: 'nicodemus', autor: 'Augustus Nicodemus Lopes', origem: 'brasil',
    abnt: 'LOPES, Augustus Nicodemus.', titulo: 'O que estão fazendo com a igreja',
    resto: ': ascensão e queda do movimento evangélico brasileiro. São Paulo: Mundo Cristão, 2008.',
  },
  {
    id: 'literary-structure', autor: 'Literary Structure of the Bible', origem: 'mundo',
    abnt: 'LITERARY STRUCTURE OF THE BIBLE.', titulo: 'Literary structure (chiasm, chiasmus) of each pericope of Gospel of John',
    resto: '. [S. l.], [s. d.]. Disponível em: http://www.bible.literarystructure.info/bible/43_John_pericope_e.html. Acesso em: 21 dez. 2026.',
  },
  {
    id: 'hdl-joao', autor: 'Hernandes Dias Lopes', origem: 'brasil',
    abnt: 'LOPES, Hernandes Dias.', titulo: 'João',
    resto: ': as glórias do Filho de Deus. São Paulo: Hagnos, 2015. (Comentários Expositivos Hagnos).',
  },
  {
    id: 'murray', autor: 'Iain H. Murray', origem: 'mundo',
    abnt: 'MURRAY, Iain H.', titulo: 'Avivamento e revivalismo',
    resto: ': a formação e o declínio do evangelicalismo americano, 1750-1858. São Paulo: PES, 2006.',
  },
  {
    id: 'packer', autor: 'J. I. Packer', origem: 'mundo',
    abnt: 'PACKER, J. I.', titulo: 'A evangelização e a soberania de Deus',
    resto: '. São Paulo: Cultura Cristã, 2002.',
  },
  {
    id: 'piper', autor: 'John Piper', origem: 'mundo',
    abnt: 'PIPER, John.', titulo: 'Alegrem-se os povos',
    resto: ': a supremacia de Deus nas missões. São Paulo: Cultura Cristã, 2001.',
  },
  {
    id: 'spurgeon-ganhador', autor: 'C. H. Spurgeon', origem: 'mundo',
    abnt: 'SPURGEON, Charles H.', titulo: 'O ganhador de almas',
    resto: '. São Paulo: PES, 2009.',
  },
  {
    id: 'spurgeon-risca', autor: 'C. H. Spurgeon', origem: 'mundo',
    abnt: 'SPURGEON, Charles H. The wailing of Risca. In: SPURGEON, Charles H.', titulo: 'The Metropolitan Tabernacle Pulpit',
    resto: '. London: Passmore & Alabaster, 1861. v. 7, sermão n. 349.',
  },
  {
    id: 'stiles', autor: 'J. Mack Stiles', origem: 'mundo',
    abnt: 'STILES, J. Mack.', titulo: 'Evangelização',
    resto: ': como toda a igreja fala de Jesus. São José dos Campos: Fiel, 2015. (Série 9Marcas).',
  },
];

export const REF_POR_ID: Record<string, Referencia> =
  Object.fromEntries(REFERENCIAS.map(r => [r.id, r]));

// Autores em destaque no topo da página
export const AUTORES_DESTAQUE = [
  { nome: 'Mark Dever',             papel: 'Igreja saudável e evangelização pessoal', origem: 'mundo' as const },
  { nome: 'John Piper',             papel: 'Missões e a supremacia de Deus',          origem: 'mundo' as const },
  { nome: 'J. I. Packer',           papel: 'Soberania de Deus e evangelização',       origem: 'mundo' as const },
  { nome: 'C. H. Spurgeon',         papel: 'O ganhador de almas',                     origem: 'mundo' as const },
  { nome: 'Martyn Lloyd-Jones',     papel: 'Pregação: lógica em chamas',              origem: 'mundo' as const },
  { nome: 'J. Mack Stiles',         papel: 'Cultura evangelística na igreja',         origem: 'mundo' as const },
  { nome: 'Greg Gilbert',           papel: 'O que é o evangelho',                     origem: 'mundo' as const },
  { nome: 'Timothy Keller',         papel: 'Respostas ao ceticismo',                  origem: 'mundo' as const },
  { nome: 'Hernandes Dias Lopes',   papel: 'Exposição de João',                       origem: 'brasil' as const },
  { nome: 'Augustus Nicodemus',     papel: 'Evangelho e igreja no Brasil',            origem: 'brasil' as const },
  { nome: 'Franklin Ferreira',      papel: 'História e espiritualidade',              origem: 'brasil' as const },
];
