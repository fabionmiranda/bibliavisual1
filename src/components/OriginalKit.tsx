import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';

/* Kit para exibir grego (NA28) e hebraico (BHS) com a transliteração SEMPRE
   abaixo de cada palavra.
   - Grego: transliteração automática (η = ê, ω = ô, acento agudo na sílaba tônica).
   - Hebraico: dicionário revisado à mão (TR_HE); acentos massoréticos são ignorados
     na busca. Palavra sem entrada aparece com “?” em vermelho, para ser acrescentada. */

export type Lingua = 'grc' | 'he';
export const ehHebraico = (s: string) => /[֐-׿]/.test(s);

/* ─── Grego ──────────────────────────────────────────────────────────── */
const GR: Record<string, string> = { α: 'a', β: 'b', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'ê', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'y', φ: 'ph', χ: 'ch', ψ: 'ps', ω: 'ô' };
const VOGAIS = 'αεηιουω';
const DITONGOS = new Set(['αι', 'ει', 'οι', 'υι', 'αυ', 'ευ', 'ου', 'ηυ']);
const AGUDO: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', y: 'ý', u: 'ú' };

export function trGrego(palavra: string): string {
  const L: { b: string; up: boolean; ac: boolean; asp: boolean; dia: boolean }[] = [];
  for (const ch of palavra.normalize('NFD')) {
    const cp = ch.codePointAt(0)!;
    if (cp >= 0x300 && cp <= 0x36f) {
      const u = L[L.length - 1];
      if (!u) continue;
      if (ch === '́' || ch === '̀' || ch === '͂') u.ac = true;
      else if (ch === '̔') u.asp = true;
      else if (ch === '̈') u.dia = true;
      continue;
    }
    const low = ch.toLowerCase();
    if (GR[low] === undefined) continue;
    L.push({ b: low, up: ch !== low, ac: false, asp: false, dia: false });
  }
  if (!L.length) return '';
  const dit = new Array(L.length).fill(false);
  let silabas = 0;
  for (let i = 0; i < L.length; i++) {
    if (!VOGAIS.includes(L[i].b)) continue;
    const n = L[i + 1];
    if (n && DITONGOS.has(L[i].b + n.b) && !n.dia) { dit[i] = dit[i + 1] = true; silabas++; i++; continue; }
    silabas++;
  }
  let out = '';
  for (let i = 0; i < L.length; i++) {
    const c = L[i], n = L[i + 1];
    let t = GR[c.b];
    if (c.b === 'γ' && n && 'γκξχ'.includes(n.b)) t = 'n';
    if (c.b === 'υ' && dit[i] && i > 0 && dit[i - 1] && 'αεηο'.includes(L[i - 1].b)) t = 'u';
    if (c.ac && silabas > 1) t = AGUDO[t] ?? t;
    out += t;
  }
  if (L.some(x => x.asp)) out = L[0].b === 'ρ' ? 'rh' + out.slice(1) : 'h' + out;
  if (L[0].up) out = out[0].toUpperCase() + out.slice(1);
  return out;
}

/* ─── Hebraico ───────────────────────────────────────────────────────── */
const limpaHe = (w: string) => w.normalize('NFD').replace(/[֑-ֽ֯׀׃׃׀,.;:!?“”"()…·]/g, '').trim();

const TR_HE_BRUTO: Record<string, string> = {
  // Gn 1.1 · 1.27 · 2.7 · 1.31
  'בְּרֵאשִׁית': 'berêshît', 'בָּרָא': 'bara', 'אֱלֹהִים': 'elohîm', 'אֵת': 'êt', 'הַשָּׁמַיִם': 'hashshamayim', 'וְאֵת': 've’êt', 'הָאָרֶץ': 'ha’arets',
  'וַיִּבְרָא': 'vayyivra', 'וַיִּיצֶר': 'vayyîtser', 'מְאֹד': 'me’od',
  'עָשָׂה': '‘asah', 'יָצַר': 'yatsar',
  // Gn 2.18
  'וַיֹּאמֶר': 'vayyomer', 'יְהוָה': 'YHWH', 'לֹא': 'lo', 'טוֹב': 'tôv', 'הֱיוֹת': 'heyôt', 'הָאָדָם': 'ha’adam', 'לְבַדּוֹ': 'levaddô',
  'אֶעֱשֶׂהּ': 'e‘eseh', 'אֶעֱשֶׂה': 'e‘eseh', 'לּוֹ': 'lô', 'לוֹ': 'lô', 'עֵזֶר': '‘êzer', 'כְּנֶגְדּוֹ': 'kenegdô',
  'כְּ': 'ke', 'נֶגֶד': 'neged', 'וֹ': 'ô', 'נֶגְדּ': 'negd',
  // raiz ע־ז־ר
  'עֶזְרִי': '‘ezrî', 'עֶזְרֵנוּ': '‘ezrênû', 'עֶזְרֶךָ': '‘ezrekha', 'בְּעֶזְרִי': 'be‘ezrî', 'אֱלִיעֶזֶר': 'elî‘ezer', 'ע־ז־ר': '‘-z-r',
  // Sl 1.2 · Is 31.4 · Is 38.14
  'כִּי': 'kî', 'אִם': 'im', 'בְּתוֹרַת': 'betôrat', 'חֶפְצוֹ': 'cheftsô', 'וּבְתוֹרָתוֹ': 'ûvetôratô', 'יֶהְגֶּה': 'yehgeh',
  'יוֹמָם': 'yômam', 'וָלָיְלָה': 'valaylah', 'הָגָה': 'hagah', 'אֶהְגֶּה': 'ehgeh', 'הָאַרְיֵה': 'ha’aryêh', 'כַּיּוֹנָה': 'kayyônah',
  // Sl 23.5-6
  'אַךְ': 'akh', 'וָחֶסֶד': 'vachesed', 'חֶסֶד': 'chesed', 'יִרְדְּפוּנִי': 'yirdefûnî', 'רָדַף': 'radaf', 'כָּל': 'kol', 'יְמֵי': 'yemê',
  'חַיָּי': 'chayyay', 'וְשַׁבְתִּי': 'veshavtî', 'בְּבֵית': 'bevêt', 'לְאֹרֶךְ': 'le’orekh', 'יָמִים': 'yamîm', 'צֹרְרָי': 'tsorray',
  // Is 6.3
  'וְקָרָא': 'veqara', 'זֶה': 'zeh', 'אֶל': 'el', 'וְאָמַר': 've’amar', 'קָדוֹשׁ': 'qadôsh', 'צְבָאוֹת': 'tseva’ôt', 'מְלֹא': 'melo',
  'כָל': 'khol', 'כְּבוֹדוֹ': 'kevôdô',
  // sílabas e letras usadas como exemplo
  'עֵ': '‘ê', 'זֶר': 'zer', 'ה': 'h',
  'וְ': 've', 'הַ': 'ha', 'לְ': 'le',
  // Gn 1.1 (segmentos)
  'רֵאשִׁית': 'rêshît', 'שָּׁמַיִם': 'shamayim', 'אָרֶץ': 'arets', 'בְּ': 'be', 'הָ': 'ha', 'אֱלֹהִים־': 'elohîm',
  // Sl 1.1
  'אַשְׁרֵי': 'ashrê', 'הָאִישׁ': 'ha’îsh', 'אֲשֶׁר': 'asher', 'הָלַךְ': 'halakh', 'בַּעֲצַת': 'ba‘atsat', 'רְשָׁעִים': 'resha‘îm',
  'וּבְדֶרֶךְ': 'ûvederekh', 'חַטָּאִים': 'chatta’îm', 'עָמָד': '‘amad', 'וּבְמוֹשַׁב': 'ûvemôshav', 'לֵצִים': 'lêtsîm', 'יָשָׁב': 'yashav',
  // Sl 23.1 · 23.5
  'מִזְמוֹר': 'mizmôr', 'לְדָוִד': 'ledavid', 'רֹעִי': 'ro‘î', 'אֶחְסָר': 'echsar', 'תַּעֲרֹךְ': 'ta‘arokh', 'לְפָנַי': 'lefanay',
  'שֻׁלְחָן': 'shulchan', 'דִּשַּׁנְתָּ': 'dishshanta', 'בַשֶּׁמֶן': 'vashshemen', 'רֹאשִׁי': 'roshî', 'כּוֹסִי': 'kôsî', 'רְוָיָה': 'revayah',
  // Is 6.5 · glória
  'וָאֹמַר': 'va’omar', 'אוֹי': 'ôy', 'לִי': 'lî', 'כִי': 'khî', 'נִדְמֵיתִי': 'nidmêtî', 'אִישׁ': 'îsh', 'טְמֵא': 'teme', 'שְׂפָתַיִם': 'sefatayim',
  'אָנֹכִי': 'anokhî', 'וּבְתוֹךְ': 'ûvetôkh', 'עַם': '‘am', 'יוֹשֵׁב': 'yôshêv', 'אֶת': 'et', 'הַמֶּלֶךְ': 'hammelekh', 'רָאוּ': 'ra’û', 'עֵינָי': '‘ênay',
  'אָדָם': 'adam', 'אֲדָמָה': 'adamah', 'כָּבוֹד': 'kavôd', 'כ־ב־ד': 'k-b-d', 'כָּבֵד': 'kavêd',
};
const TR_HE: Record<string, string> = Object.fromEntries(Object.entries(TR_HE_BRUTO).map(([k, v]) => [limpaHe(k), v]));

export function trHebraico(palavra: string): string {
  const w = limpaHe(palavra);
  if (!w) return '';
  if (TR_HE[w]) return TR_HE[w];
  return w.split('־').filter(Boolean).map(p => TR_HE[p] ?? '?').join('-');
}

export const translit = (palavra: string, l: Lingua) => (l === 'he' ? trHebraico(palavra) : trGrego(palavra));

/* ─── Glosa em português (ARA) sob a transliteração ─────────────────────
   Ativada só dentro de <GlosaProvider> (seção “O que cada um enxerga” das aulas de grego e hebraico).
   Chave: palavra grega sem acentos/espíritos, em minúsculas, com σ no lugar de ς. */
const GlosaCtx = createContext(false);
export const GlosaProvider = ({ children }: { children: ReactNode }) => <GlosaCtx.Provider value>{children}</GlosaCtx.Provider>;
const normGr = (w: string) => w.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^Ͱ-Ͽ]/g, '').toLowerCase().replace(/ς/g, 'σ');

const GLOSA_GR: Record<string, string> = {
  // artigos, conjunções, preposições, pronomes
  ο: 'o', τον: 'o', του: 'do', τω: 'ao', το: 'o', τα: 'os / as', τη: 'à', ταισ: 'às', τασ: 'os / as',
  και: 'e', δε: 'e / ora', γαρ: 'porque', ουν: 'portanto', αλλα: 'mas', οτι: 'que', ινα: 'para que', ωστε: 'de modo que',
  καθωσ: 'assim como', ουτωσ: 'assim', μη: 'não', ναι: 'sim', ιδε: 'eis',
  εν: 'em / no', εισ: 'em / para', προσ: 'com / junto de', δι: 'por meio de', απο: 'de', εμπροσθεν: 'diante de', συν: 'com',
  με: 'me', σε: 'te', συ: 'tu', μου: 'meus', αυτον: 'ele', αυτου: 'dele', αυτουσ: 'os', αυτω: 'a ele', αυτων: 'deles',
  υμασ: 'vós', τουτω: 'este', τουτων: 'estes', ον: 'a quem', οσα: 'quanto', πλεον: 'mais',
  // João 1
  αρχη: 'princípio', ην: 'era / estava', λογοσ: 'Verbo / Palavra', θεον: 'Deus', θεοσ: 'Deus', θεου: 'de Deus', θειοσ: 'divino',
  παντα: 'todas / tudo', εγενετο: 'veio a ser / se fez', ανθρωποσ: 'homem', σαρξ: 'carne',
  // Mateus 28 · 10
  πορευθεντεσ: 'ide / indo', μαθητευσατε: 'fazei discípulos', εθνη: 'nações', εθνων: 'dos gentios', βαπτιζοντεσ: 'batizando',
  ονομα: 'nome', πατροσ: 'Pai', υιου: 'Filho', αγιου: 'Santo', πνευματοσ: 'Espírito', διδασκοντεσ: 'ensinando',
  πασα: 'toda', εξουσια: 'autoridade', ενετειλαμην: 'vos ordenei', πασασ: 'todos', ημερασ: 'dias',
  οδον: 'caminho', απελθητε: 'tomeis rumo',
  // João 21 · 3 · 5 · 11 · 13 · 20
  σιμων: 'Simão', ιωαννου: 'de João', αγαπασ: 'amas', λεγει: 'diz', κυριε: 'Senhor', οιδασ: 'sabes', φιλω: 'amo', φιλεισ: 'amas',
  βοσκε: 'apascenta', αρνια: 'cordeiros', ποιμαινε: 'pastoreia', προβατα: 'ovelhas', αγαπαω: 'amar', φιλεω: 'amar, querer bem',
  ανθρακια: 'braseiro', πατηρ: 'Pai', αγαπα: 'ama', υιον: 'Filho', φιλει: 'ama', ηγαπα: 'amava', εφιλει: 'amava',
  ιησουσ: 'Jesus', λαζαρον: 'Lázaro', ασθενει: 'está enfermo',
  // Romanos 12.2 e paralelos
  συσχηματιζεσθε: 'vos conformeis', αιωνι: 'século', μεταμορφουσθε: 'transformai-vos', ανακαινωσει: 'renovação', νοοσ: 'mente',
  δοκιμαζειν: 'experimentar', θελημα: 'vontade', μετεμορφωθη: 'foi transfigurado', μεταμορφουμεθα: 'somos transformados',
  δοξησ: 'glória', δοξαν: 'glória', συσχηματιζομενοι: 'amoldando-vos', επιθυμιαισ: 'paixões', μεταμορφοω: 'transformar',
  συσχηματιζω: 'amoldar-se', σχημα: 'forma exterior', μετα: 'mudança', μορφ: 'forma', ουσθε: 'vós sois…',
  // João 3
  ηγαπησεν: 'amou', κοσμον: 'mundo', μονογενη: 'unigênito', εδωκεν: 'deu', πασ: 'todo', πιστευων: 'o que crê',
  αποληται: 'pereça', εχη: 'tenha', ζωην: 'vida', αιωνιον: 'eterna', μωυσησ: 'Moisés', υψωσεν: 'levantou',
  οφιν: 'serpente', υψωθηναι: 'ser levantado', δει: 'é necessário',
};
export const glosaGrego = (w: string) => GLOSA_GR[normGr(w)];
/* Glosa hebraica (ARA). Chave: palavra sem acentos massoréticos; palavras ligadas por maqaf
   são procuradas inteiras e, se faltarem, parte por parte. */
const GLOSA_HE_BRUTA: Record<string, string> = {
  // Gn 1.1 · 2.18
  'בְּרֵאשִׁית': 'no princípio', 'בָּרָא': 'criou', 'אֱלֹהִים': 'Deus', 'אֵת': '(objeto)', 'הַשָּׁמַיִם': 'os céus', 'וְאֵת': 'e (objeto)', 'הָאָרֶץ': 'a terra',
  'וַיֹּאמֶר': 'e disse', 'יְהוָה': 'o SENHOR', 'לֹא': 'não', 'טוֹב': 'bom / bondade', 'הֱיוֹת': 'estar', 'הָאָדָם': 'o homem', 'לְבַדּוֹ': 'só',
  'אֶעֱשֶׂהּ': 'farei', 'אֶעֱשֶׂה': 'farei', 'לּוֹ': 'lhe', 'לוֹ': 'lhe', 'עֵזֶר': 'auxiliadora / socorro', 'כְּנֶגְדּוֹ': 'idônea / correspondente',
  'עָשָׂה': 'fazer', 'יָצַר': 'formar', 'מְאֹד': 'muito', 'רְשָׁעִים': 'ímpios',
  'כְּ': 'como', 'נֶגֶד': 'diante de', 'וֹ': 'dele', 'וְ': 'e', 'הַ': 'o', 'לְ': 'para',
  'עֶזְרִי': 'meu socorro', 'עֶזְרֵנוּ': 'nosso auxílio', 'עֶזְרֶךָ': 'teu socorro', 'בְּעֶזְרִי': 'em meu socorro', 'אֱלִיעֶזֶר': 'Eliézer',
  'ע־ז־ר': 'socorrer', 'כ־ב־ד': 'ser pesado',
  // Sl 1.1-2
  'כִּי': 'antes / porque', 'אִם': 'senão', 'בְּתוֹרַת': 'na lei de', 'חֶפְצוֹ': 'o seu prazer', 'וּבְתוֹרָתוֹ': 'e na sua lei', 'יֶהְגֶּה': 'medita',
  'יוֹמָם': 'de dia', 'וָלָיְלָה': 'e de noite', 'הָגָה': 'meditar / murmurar', 'אֶהְגֶּה': 'gemo',
  'הָלַךְ': 'anda', 'בַּעֲצַת': 'no conselho de', 'עָמָד': 'se detém', 'וּבְדֶרֶךְ': 'e no caminho de', 'חַטָּאִים': 'pecadores',
  'יָשָׁב': 'se assenta', 'וּבְמוֹשַׁב': 'e na roda de', 'לֵצִים': 'escarnecedores',
  // Sl 23
  'אַךְ': 'certamente', 'וָחֶסֶד': 'e misericórdia', 'חֶסֶד': 'misericórdia / amor leal', 'יִרְדְּפוּנִי': 'me seguirão', 'רָדַף': 'perseguir',
  'כָּל': 'todos', 'כָל': 'toda', 'יְמֵי': 'os dias de', 'חַיָּי': 'minha vida', 'וְשַׁבְתִּי': 'e habitarei', 'בְּבֵית': 'na Casa de',
  'לְאֹרֶךְ': 'por longos', 'יָמִים': 'dias', 'רֹעִי': 'meu pastor', 'תַּעֲרֹךְ': 'preparas', 'לְפָנַי': 'diante de mim', 'שֻׁלְחָן': 'mesa',
  'צֹרְרָי': 'meus adversários',
  // Is 6.3-5
  'וְקָרָא': 'e clamavam', 'זֶה': 'um / outro', 'אֶל': 'para', 'וְאָמַר': 'dizendo', 'קָדוֹשׁ': 'santo', 'צְבָאוֹת': 'dos Exércitos',
  'מְלֹא': 'cheia', 'כְּבוֹדוֹ': 'da sua glória', 'כָּבֵד': 'pesado', 'כָּבוֹד': 'glória', 'אוֹי': 'ai', 'לִי': 'de mim', 'כִי': 'porque',
  'נִדְמֵיתִי': 'estou perdido',
};
const GLOSA_HE: Record<string, string> = Object.fromEntries(Object.entries(GLOSA_HE_BRUTA).map(([k, v]) => [limpaHe(k), v]));
export function glosaHebraico(palavra: string): string | undefined {
  const w = limpaHe(palavra);
  if (!w) return undefined;
  if (GLOSA_HE[w]) return GLOSA_HE[w];
  const partes = w.split('־').filter(Boolean);
  if (partes.length < 2) return undefined;
  const gs = partes.map(x => GLOSA_HE[x]);
  return gs.every(Boolean) ? gs.join(' ') : undefined;
}
export const glosa = (palavra: string, l: Lingua) => (l === 'he' ? glosaHebraico(palavra) : glosaGrego(palavra));
const tamGl = (size: number | string) => (typeof size === 'number' ? `${Math.max(12, Math.round(size * 0.36))}px` : `max(12px, calc(${size} * 0.36))`);

/* ─── Componentes ────────────────────────────────────────────────────── */
const tirarPont = (w: string) => w.normalize('NFD').replace(/[֑-ֽ֯׀׃׃׀,.;:·…“”"()?!]/g, '');
const fonte = (l: Lingua) => (l === 'he' ? 'var(--font-hebrew)' : 'var(--font-garamond)');
const tamTr = (size: number | string) => (typeof size === 'number' ? `${Math.max(12.5, Math.round(size * 0.4))}px` : `max(12.5px, calc(${size} * 0.4))`);

/** Uma palavra ou frase no original: cada palavra com a transliteração logo abaixo. */
export function Pal({ t, lang, size = 28, cor = '#fff', trCor, destaques = [], corDestaque, peso, centro, style }: {
  t: string; lang?: Lingua; size?: number | string; cor?: string; trCor?: string;
  destaques?: string[]; corDestaque?: string; peso?: number; centro?: boolean; style?: CSSProperties;
}) {
  const l: Lingua = lang ?? (ehHebraico(t) ? 'he' : 'grc');
  const alvos = destaques.map(tirarPont);
  const palavras = t.split(/\s+/).filter(Boolean);
  const cD = corDestaque ?? trCor ?? '#fbbf24';
  const comGlosa = useContext(GlosaCtx);
  return (
    <span lang={l} dir={l === 'he' ? 'rtl' : 'ltr'} translate="no" className="notranslate"
      style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: centro ? 'center' : undefined, columnGap: '0.32em', rowGap: '0.2em', verticalAlign: 'middle', unicodeBidi: 'isolate', ...style }}>
      {palavras.map((p, i) => {
        const tr = translit(p, l);
        const gl = comGlosa ? glosa(p, l) : undefined;
        const d = alvos.includes(tirarPont(p));
        return (
          <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: d ? '0 0.18em' : undefined, borderRadius: 8, background: d ? `${cD}26` : undefined, boxShadow: d ? `inset 0 -3px 0 ${cD}` : undefined }}>
            <span style={{ fontFamily: fonte(l), fontSize: size, fontWeight: peso ?? (l === 'grc' ? 500 : 400), color: d ? '#fff' : cor, lineHeight: l === 'he' ? 1.45 : 1.3 }}>{p}</span>
            {tr && (
              <span dir="ltr" style={{ fontFamily: 'var(--font-mono)', fontSize: tamTr(size), fontWeight: 600, lineHeight: 1.25, color: tr.includes('?') ? '#f87171' : (d ? cD : (trCor ?? 'rgba(186,206,240,0.9)')), whiteSpace: 'nowrap', paddingBottom: d && !gl ? 3 : 0 }}>{tr}</span>
            )}
            {gl && (
              <span dir="ltr" lang="pt-BR" style={{ fontFamily: 'var(--font-sans)', fontStyle: 'italic', fontSize: tamGl(size), fontWeight: 600, lineHeight: 1.25, color: d ? '#fff' : 'rgba(167,243,208,0.92)', whiteSpace: 'nowrap', paddingBottom: d ? 3 : 0 }}>{gl}</span>
            )}
          </span>
        );
      })}
    </span>
  );
}

/** Texto em português com trechos em grego/hebraico: cada trecho vira <Pal> em linha. */
const RE_ORIG = /([֐-׿יִ-ﭏ]+(?:[\s־]+[֐-׿יִ-ﭏ]+)*|[Ͱ-Ͽἀ-῿]+(?:[\s’]+[Ͱ-Ͽἀ-῿]+)*)/g;
export function TextoOriginal({ t, cor = '#fff', trCor, size = '1.25em' }: { t: string; cor?: string; trCor?: string; size?: number | string }) {
  const partes = t.split(RE_ORIG);
  return <>{partes.map((p, i) => (i % 2 ? <Pal key={i} t={p} size={size} cor={cor} trCor={trCor} style={{ margin: '0 0.1em' }} /> : p))}</>;
}

/** Caixas “Em palavras simples” + “Fundamento exegético”. */
export function Explica({ simples, fundamento, children }: { simples: ReactNode; fundamento?: ReactNode; children?: ReactNode }) {
  const p: CSSProperties = { margin: 0, fontSize: 'clamp(16px,1.8vw,18px)', lineHeight: 1.75, color: 'rgba(230,238,255,0.92)' };
  const rot = (c: string): CSSProperties => ({ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c, marginBottom: 6 });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 12, marginTop: 16 }}>
      <div style={{ padding: '14px 16px', borderRadius: 16, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.35)' }}>
        <div style={rot('#34d399')}>💡 Em palavras simples</div>
        <p style={p}>{simples}</p>
      </div>
      {fundamento && (
        <div style={{ padding: '14px 16px', borderRadius: 16, background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.35)' }}>
          <div style={rot('#60a5fa')}>📖 Fundamento exegético</div>
          <p style={p}>{fundamento}</p>
        </div>
      )}
      {children}
    </div>
  );
}
