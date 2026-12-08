// EstruturasGenesis.tsx — EstruturaHomiletica components for Genesis pericopes
import React from 'react';

const C = { white: '#ffffff', muted: 'rgba(255,255,255,0.45)', atColor: 'rgba(255,180,80,1)', ntColor: 'rgba(120,200,255,1)' };

type EMove = { letra: string; titulo: string; ref: string; indicacao: string; exegese: string; teologia: string; aplicacao: string; cor: string };
type ERedRow = { at: string; nt: string; cor: string };
type EChiasmRow = { sym: string; ref: string; label: string; cor: string };
type EData = {
  dia: number; book: string; ref: string; titulo: string; subtitulo: string;
  versoKey: string; versoHeb: string; versoHebTrad: string;
  accentColor: string; tags: string[];
  bigIdea: string; bigIdeaQuote: string;
  exordio: string; proposicao: string;
  interrogacao: string; transicao: string;
  chiasm: EChiasmRow[];
  moves: EMove[];
  redAxis: ERedRow[];
  doutrina: string;
};

function EstruturaTemplate({ d, pt }: { d: EData; pt: boolean }) {
  const acc = d.accentColor;
  const accL = acc.replace('1)', '0.10)');
  const accB = acc.replace('1)', '0.30)');

  const SC = ({ num, icon, title, children }: { num: string; icon: string; title: string; children: React.ReactNode }) => (
    <div style={{ borderRadius: 16, border: `1px solid ${accB}`, background: 'rgba(22,14,8,0.75)', padding: 'clamp(16px,4vw,24px) clamp(14px,4vw,28px)', marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: accL, border: `1px solid ${accB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21, flexShrink: 0 }}>{icon}</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', color: acc, textTransform: 'uppercase', marginBottom: 2 }}>{pt ? 'Seção' : 'Section'} {num}</div>
          <div style={{ fontSize: 'clamp(18px,2.2vw,20px)', fontWeight: 800, color: C.white }}>{title}</div>
        </div>
      </div>
      <div style={{ fontSize: 'clamp(16px,1.8vw,18px)', color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, overflowWrap: 'break-word', minWidth: 0 }}>{children}</div>
    </div>
  );

  const Tag = ({ label }: { label: string }) => (
    <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 20, background: accB, color: C.white, fontSize: 'clamp(13px,1.5vw,14px)', fontWeight: 700, marginRight: 6, marginBottom: 4 }}>{label}</span>
  );

  return (
    <div style={{ paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ borderRadius: 16, border: `1px solid ${accB}`, background: accL, padding: 'clamp(16px,4vw,20px) clamp(14px,4vw,24px)', marginBottom: 24, overflowWrap: 'break-word' }}>
        <div style={{ fontSize: 'clamp(12px,1.4vw,14px)', fontWeight: 900, letterSpacing: '0.2em', color: acc, textTransform: 'uppercase', marginBottom: 8 }}>
          {d.book} {d.ref} · {pt ? `Perícope ${d.dia} · Dia ${d.dia}` : `Pericope ${d.dia} · Day ${d.dia}`}
        </div>
        <div style={{ fontSize: 'clamp(21px,3.0vw,26px)', fontWeight: 900, color: C.white, lineHeight: 1.3, marginBottom: 8 }}>{d.titulo}</div>
        <div style={{ fontSize: 18, color: 'rgba(255,255,255,0.65)', fontStyle: 'italic' }}>"{d.interrogacao}"</div>
        <div style={{ marginTop: 12, padding: '10px 16px', borderRadius: 10, background: 'rgba(0,0,0,0.3)', fontFamily: 'monospace', fontSize: 16, color: 'rgba(255,255,255,0.60)', lineHeight: 1.7 }}>
          {d.versoHeb}<br />
          <span style={{ color: C.muted, fontFamily: 'sans-serif', fontSize: 15 }}>{d.versoHebTrad}</span>
        </div>
      </div>

      <SC num="I" icon="📌" title={pt ? 'Título' : 'Title'}>
        <p><strong style={{ color: acc }}>{pt ? 'Título Principal:' : 'Main Title:'}</strong> {d.titulo}</p>
        <p style={{ marginTop: 8 }}><strong style={{ color: acc }}>{pt ? 'Subtítulo:' : 'Subtitle:'}</strong> {d.subtitulo}</p>
        <div style={{ marginTop: 12, padding: '10px 16px', borderRadius: 10, background: 'rgba(0,0,0,0.3)', fontFamily: 'monospace', fontSize: 16, color: 'rgba(255,255,255,0.60)', lineHeight: 1.7 }}>
          {d.versoKey}<br /><span style={{ color: C.muted, fontFamily: 'sans-serif', fontSize: 15 }}>{d.versoHebTrad}</span>
        </div>
      </SC>

      <SC num="II" icon="📖" title={pt ? 'Texto Base' : 'Base Text'}>
        <p><strong style={{ color: acc }}>{pt ? 'Perícope:' : 'Pericope:'}</strong> {d.book} {d.ref} (ARA / NVI)</p>
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {d.tags.map(t => <Tag key={t} label={t} />)}
        </div>
      </SC>

      <SC num="III" icon="🎯" title={pt ? 'Tema (Big Idea)' : 'Theme (Big Idea)'}>
        <p>{d.bigIdea}</p>
        {d.bigIdeaQuote && (
          <p style={{ marginTop: 10, padding: '8px 14px', borderRadius: 8, background: `${acc}12`, borderLeft: `3px solid ${acc}`, fontSize: 17, color: 'rgba(255,255,255,0.70)', fontStyle: 'italic' }}>
            {d.bigIdeaQuote}
          </p>
        )}
      </SC>

      <SC num="IV" icon="🔥" title={pt ? 'Exórdio' : 'Exordium'}>
        <p>{d.exordio}</p>
      </SC>

      <SC num="V" icon="⚡" title={pt ? 'Proposição' : 'Proposition'}>
        <div style={{ padding: '14px 18px', borderRadius: 12, background: `${acc}12`, border: `1px solid ${accB}` }}>
          <p style={{ fontWeight: 800, fontSize: 'clamp(17px,2.2vw,20px)', color: C.white, margin: 0 }}>{d.proposicao}</p>
        </div>
      </SC>

      <SC num="VI" icon="❓" title={pt ? 'Interrogação e Transição' : 'Question and Transition'}>
        <p><strong style={{ color: acc }}>{pt ? 'Interrogação central:' : 'Central question:'}</strong> {d.interrogacao}</p>
        <p style={{ marginTop: 10 }}><strong style={{ color: acc }}>{pt ? 'Transição:' : 'Transition:'}</strong> {d.transicao}</p>
      </SC>

      {/* Chiasm */}
      <SC num="VII" icon="🔁" title={pt ? 'Estrutura Quiástica' : 'Chiastic Structure'}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(15px,1.7vw,17px)' }}>
            <thead>
              <tr>
                {[pt ? 'Símbolo' : 'Symbol', pt ? 'Referência' : 'Reference', pt ? 'Conteúdo' : 'Content'].map(h => (
                  <th key={h} style={{ padding: '8px clamp(6px,2vw,12px)', textAlign: 'left', color: acc, fontWeight: 900, fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: `1px solid ${accB}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.chiasm.map((r, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'transparent' }}>
                  <td style={{ padding: '8px clamp(6px,2vw,12px)', color: r.cor || acc, fontWeight: 900, fontFamily: 'monospace', fontSize: 18 }}>{r.sym}</td>
                  <td style={{ padding: '8px clamp(6px,2vw,12px)', color: 'rgba(255,255,255,0.65)', fontFamily: 'monospace', fontSize: 15 }}>{r.ref}</td>
                  <td style={{ padding: '8px clamp(6px,2vw,12px)', color: 'rgba(255,255,255,0.85)' }}>{r.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SC>

      {/* Movements */}
      <SC num="VIII" icon="📜" title={pt ? 'Movimentos do Sermão' : 'Sermon Movements'}>
        {d.moves.map((m, i) => (
          <div key={i} style={{ borderRadius: 12, border: `1px solid ${m.cor || accB}`, background: 'rgba(0,0,0,0.25)', padding: 'clamp(12px,3.5vw,16px) clamp(12px,3.5vw,20px)', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: accL, border: `1px solid ${m.cor || accB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 900, color: m.cor || acc, flexShrink: 0 }}>{m.letra}</div>
              <div>
                <div style={{ fontSize: 'clamp(16px,2.0vw,18px)', fontWeight: 800, color: C.white }}>{m.titulo}</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', fontFamily: 'monospace' }}>{m.ref}</div>
              </div>
            </div>
            <div style={{ fontSize: 'clamp(15px,1.7vw,16px)', color: 'rgba(255,255,255,0.65)', marginBottom: 6 }}><strong style={{ color: m.cor || acc }}>Indicação:</strong> {m.indicacao}</div>
            <div style={{ fontSize: 'clamp(15px,1.7vw,16px)', color: 'rgba(255,255,255,0.65)', marginBottom: 6 }}><strong style={{ color: m.cor || acc }}>Exegese:</strong> {m.exegese}</div>
            <div style={{ fontSize: 'clamp(15px,1.7vw,16px)', color: 'rgba(255,255,255,0.65)', marginBottom: 6 }}><strong style={{ color: m.cor || acc }}>Teologia:</strong> {m.teologia}</div>
            <div style={{ fontSize: 'clamp(15px,1.7vw,16px)', color: 'rgba(255,255,255,0.75)' }}><strong style={{ color: m.cor || acc }}>Aplicação:</strong> {m.aplicacao}</div>
          </div>
        ))}
      </SC>

      {/* Redemptive Axis */}
      <SC num="IX" icon="✝️" title={pt ? 'Eixo Redentor' : 'Redemptive Axis'}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(15px,1.7vw,16px)' }}>
            <thead>
              <tr>
                {['AT / Tipo', 'NT / Antítipo'].map(h => (
                  <th key={h} style={{ padding: '8px clamp(6px,2vw,12px)', textAlign: 'left', fontWeight: 900, fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: `1px solid ${accB}`, color: h.startsWith('AT') ? C.atColor : C.ntColor }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.redAxis.map((r, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'transparent' }}>
                  <td style={{ padding: '8px clamp(6px,2vw,12px)', color: 'rgba(255,210,120,0.85)', lineHeight: 1.6 }}>{r.at}</td>
                  <td style={{ padding: '8px clamp(6px,2vw,12px)', color: 'rgba(160,220,255,0.85)', lineHeight: 1.6 }}>{r.nt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 14, padding: '12px 16px', borderRadius: 10, background: `${acc}10`, borderLeft: `3px solid ${acc}`, fontSize: 'clamp(16px,1.8vw,17px)', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, fontStyle: 'italic' }}>
          {d.doutrina}
        </div>
      </SC>
    </div>
  );
}

// ─── DATA: Gênesis 2:18-25 (Dia 3) ──────────────────────────────────────────
const D3: EData = {
  dia: 3,
  book: 'Gênesis',
  ref: '2:18-25',
  titulo: 'Tirada do Lado: A Comunhão que Deus Forma',
  subtitulo: 'A aliança conjugal como mistério tipológico da união entre Cristo e a Igreja',
  versoKey: 'Gn 2:21-22 — וַיִּקַּח אַחַת מִצַּלְעֹתָיו וַיִּסְגֹּר בָּשָׂר תַּחְתֶּנָּה׃ וַיִּבֶן יְהוָה אֱלֹהִים אֶת-הַצֵּלָע',
  versoHeb: 'Gn 2:21-22 — וַיִּפֹּל עַל-אָדָם תַּרְדֵּמָה וַיִּישָׁן וַיִּקַּח אַחַת מִצַּלְעֹתָיו',
  versoHebTrad: '"O SENHOR Deus fez cair um sono profundo sobre o homem... tomou uma das suas costelas... e desta formou uma mulher e a trouxe ao homem."',
  accentColor: 'rgba(220,90,130,1)',
  tags: ['Pentateuco', 'Narrativa Fundacional', 'Criação', 'Matrimônio', 'Tipologia', 'Cristo e Igreja'],
  bigIdea: 'O Deus que declara "não é bom que o homem esteja só" cria a comunhão conjugal pela sua própria iniciativa soberana, formando da costela do homem a parceira que nenhuma criatura poderia ser.',
  bigIdeaQuote: '"O casamento humano em Gênesis 2 não é apenas instituição social — é sacramento tipológico apontando para a união mais profunda da história: o Noivo que deu a própria vida para ter sua Noiva." — Ef 5:31-32',
  exordio: 'Há uma solidão que nenhuma conquista, nenhum entretenimento e nenhum relacionamento superficial resolve. O texto de Gênesis 2 chama essa solidão de lo tov — "não é bom" — e o diagnóstico vem de Deus antes mesmo de qualquer pecado. Se Deus declara que algo "não é bom" em sua criação perfeita, não é para nos angustiar: é para nos direcionar. Porque o mesmo Deus que diagnostica a necessidade já tem a resposta preparada — enquanto o homem ainda dorme.',
  proposicao: 'O Deus que diagnostica a solidão como lo tov constrói, por iniciativa soberana e enquanto o homem dorme, a comunhão que o coração humano jamais alcançaria sozinho — e esse ato prefigura o maior mistério da redenção: Cristo entregando-se para formar sua Noiva.',
  interrogacao: 'De que forma Deus forma a comunhão que o coração humano jamais alcançaria sozinho?',
  transicao: 'Vejamos as ETAPAS pelas quais Deus constrói a comunhão que só Ele pode criar: da solidão declarada ao desfile pedagógico dos animais, chegando ao centro — o sono em que Deus opera o que o homem não alcança.',
  chiasm: [
    { sym: 'A', ref: 'Gn 2:18', label: 'Solidão declarada: lo tov — diagnóstico divino + promessa de ʿezer kenegdo', cor: 'rgba(220,90,130,1)' },
    { sym: 'B', ref: 'Gn 2:19-20', label: 'Adão nomeia os animais — pedagogia da incompletude', cor: 'rgba(180,120,200,1)' },
    { sym: '◉', ref: 'Gn 2:21-22', label: 'CENTRO: tardema — sono profundo; tsela — costela/lado; bana — Deus constrói a mulher', cor: 'rgba(255,200,80,1)' },
    { sym: "B'", ref: 'Gn 2:22-23', label: 'Deus apresenta a mulher — o grito exultante de Adão: "esta, desta vez!"', cor: 'rgba(180,120,200,1)' },
    { sym: "A'", ref: 'Gn 2:24-25', label: 'Solidão resolvida: deixará pai e mãe, unir-se-á à mulher (dabaq) — serão uma só carne', cor: 'rgba(220,90,130,1)' },
  ],
  moves: [
    {
      letra: 'I',
      titulo: 'A Solidão Declarada: "Não É Bom" como Diagnóstico Divino (A ↔ A\')',
      ref: 'Gn 2:18, 24-25',
      indicacao: 'Gn 2:18 ("lo tov — que o homem esteja só; far-lhe-ei uma ʿezer kenegdo") ecoa em 2:24-25 ("serão uma só carne") — a solidão em A encontra resolução plena em A\'.',
      exegese: 'Lo tov é surpreendente antes de qualquer pecado: há incompletude inscrita na natureza humana que clama por comunhão. ʿEzer kenegdo combina ʿezer (socorro — a mesma palavra usada para Deus em Sl 121:2) com kenegdo (correspondente a ele) — não subordinação, mas correspondência ontológica. Dabaq (unir-se) em 2:24 é mais íntimo que o laço pais-filhos.',
      teologia: 'CFW XXIV.1 define matrimônio como "ordenança de Deus" para "mútua ajuda". A solidão não é fraqueza — é projeto: Deus cria a criatura que precisa de comunhão para que aprenda que a comunhão mais profunda é com Ele mesmo.',
      aplicacao: 'Você foge da solidão ou a apresenta a Deus? A solidão lo tov não é para ser anestesiada com entretenimento — é para ser levada ao Criador que a conhece desde o princípio e já tem a resposta preparada enquanto você ainda dorme.',
      cor: 'rgba(220,90,130,1)',
    },
    {
      letra: 'II',
      titulo: 'Os Animais Desfilam: O Método de Deus para Revelar a Necessidade (B ↔ B\')',
      ref: 'Gn 2:19-20, 22-23',
      indicacao: 'Gn 2:19-20 (Adão nomeia e "não se achou auxiliadora idônea") ecoa em 2:22-23 (Deus apresenta a mulher e Adão a reconhece exultante: "esta, desta vez!").',
      exegese: 'Nomear (qara shem) os animais é exercício de domínio e, simultaneamente, experiência de insatisfação pedagógica. O grito de Adão em 2:23 é o primeiro poema bíblico: hapaʿam ("desta vez!") é interjeição de surpresa alegre, de encontro após busca longa.',
      teologia: 'CFW IV.2: Deus criou o homem "macho e fêmea... dotados de conhecimento, justiça e santidade". A complementaridade de gênero é estrutura criacional, não construção cultural.',
      aplicacao: 'Deus às vezes nos faz percorrer o que não é certo antes de nos mostrar o que é. A busca frustrada não é abandono divino: é pedagogia. Confie que o Deus que conduziu Adão pelo desfile dos animais também conduz você pela história que parece não ter resposta.',
      cor: 'rgba(180,120,200,1)',
    },
    {
      letra: '◉',
      titulo: 'A Costela no Sono: Deus Constrói o que o Homem Não Alcança — Centro',
      ref: 'Gn 2:21-22',
      indicacao: 'Gn 2:21-22: "o SENHOR Deus fez cair um sono profundo sobre o homem... tomou uma das suas costelas... e desta formou uma mulher e a trouxe ao homem".',
      exegese: 'Tardema (sono profundo) é o mesmo sono de Abraão na aliança de Gn 15:12 — passividade total diante da iniciativa divina. Tsela (costela/lado) e bana (constrói/edifica) — vocabulário arquitetônico, não de olaria simples, sugerindo design complexo. Deus "traz" (vayaveʾ) como pai que apresenta a noiva.',
      teologia: 'Ef 5:31-32 eleva este ato ao "grande mistério" que fala de Cristo e a Igreja. CFW V.2: pela providência Deus ordena que as coisas aconteçam conforme causas secundárias — o sono de Adão é ato providencial preciso, não acaso.',
      aplicacao: 'Você tenta construir por conta própria o que só Deus pode edificar? Durma em Deus — não por inércia, mas pela confiança ativa de quem sabe que o Arquiteto opera melhor quando paramos de interferir.',
      cor: 'rgba(255,200,80,1)',
    },
  ],
  redAxis: [
    {
      at: 'Gn 2:21 — Tardema: sono profundo de Adão; Deus retira a costela para formar Eva',
      nt: 'Jo 19:34 — Do lado aberto de Cristo morto brotou sangue e água; do seu lado a Igreja, a noiva do Cordeiro, é formada',
    },
    {
      at: 'Gn 2:22 — Bana: Deus constrói e apresenta a mulher ao homem',
      nt: 'Ef 5:27 — Cristo apresentará a si mesmo a Igreja "gloriosa, sem mácula nem ruga"',
    },
    {
      at: 'Gn 2:24 — "Serão uma só carne" — aliança conjugal de unidade indissolúvel',
      nt: 'Ef 5:31-32 — Paulo cita Gn 2:24 e declara: "grande é este mistério — refiro-me a Cristo e à Igreja"',
    },
  ],
  doutrina: 'A comunhão conjugal, criada por iniciativa soberana de Deus a partir do próprio tecido do homem, é mistério tipológico da união entre Cristo e a Igreja. Assim como Eva foi "tirada do lado" de Adão adormecido, a Igreja foi tirada do lado de Cristo crucificado e será apresentada a Ele gloriosa.',
};

const D4: EData = {
  dia: 4,
  book: 'Gênesis',
  ref: '3:1-24',
  titulo: 'Queda e Promessa: o Evangelho no Veredito',
  subtitulo: 'O protoevangelho de Gênesis 3:15 no centro do juízo sobre a queda',
  versoKey: 'Gn 3:15 — הוּא יְשׁוּפְךָ רֹאשׁ וְאַתָּה תְּשׁוּפֶנּוּ עָקֵב',
  versoHeb: 'Gn 3:15 — וְאֵיבָה אָשִׁית בֵּינְךָ וּבֵין הָאִשָּׁה וּבֵין זַרְעֲךָ וּבֵין זַרְעָהּ',
  versoHebTrad: '"Porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente. Este te ferirá a cabeça, e tu lhe ferirás o calcanhar."',
  accentColor: 'rgba(110,200,140,1)',
  tags: ['Pentateuco', 'Narrativa Fundacional', 'Queda', 'Pecado Original', 'Protoevangelho', 'Justificação'],
  bigIdea: 'No coração do maior desastre da história, a queda do homem, Deus pronuncia o primeiro evangelho: a Semente da mulher esmagará a cabeça da serpente.',
  bigIdeaQuote: '"Quando, porém, chegou a plenitude do tempo, Deus enviou seu Filho, nascido de mulher, nascido sob a lei." — Gl 4:4, eco direto da Semente da mulher de Gn 3:15',
  exordio: 'Toda história tem um momento em que tudo se perde. Em Gênesis 3, esse momento chega rápido: uma pergunta da serpente, uma fruta, olhos abertos, folhas de figueira e um homem escondido entre as árvores. Parece o fim. Mas, antes de qualquer sentença contra o homem e a mulher, Deus fala à serpente e planta uma promessa no meio do juízo. A noite mais escura da história começa com a primeira luz do evangelho.',
  proposicao: 'No próprio veredito contra a queda, Deus anuncia o primeiro evangelho: desmascara a mentira, cobre a vergonha, chama o culpado à confissão e promete a Semente que esmagará a serpente.',
  interrogacao: 'Como o veredito de Deus contra a queda anuncia o primeiro evangelho da redenção?',
  transicao: 'Vejamos as 4 MARCAS do evangelho escondido no veredito: da sedução desmascarada à Semente prometida, Deus tece a redenção no tecido do próprio juízo.',
  chiasm: [
    { sym: 'A', ref: 'Gn 3:1-6', label: 'A sedução: "sereis como Deus, conhecedores do bem e do mal" (3:5)', cor: 'rgba(110,200,140,1)' },
    { sym: 'B', ref: 'Gn 3:7-8', label: 'Folhas de figueira: a cobertura que o homem fabrica', cor: 'rgba(120,170,255,1)' },
    { sym: 'C', ref: 'Gn 3:9-13', label: '"Onde estás?": as desculpas do homem e da mulher', cor: 'rgba(230,130,90,1)' },
    { sym: '◉', ref: 'Gn 3:14-15', label: 'CENTRO: maldição da serpente e promessa da Semente (protoevangelho)', cor: 'rgba(255,200,80,1)' },
    { sym: "C'", ref: 'Gn 3:16-20', label: 'Sentenças sobre a mulher e o homem; Adão chama a esposa de Eva', cor: 'rgba(230,130,90,1)' },
    { sym: "B'", ref: 'Gn 3:21', label: 'Vestes de pele: a cobertura que Deus provê', cor: 'rgba(120,170,255,1)' },
    { sym: "A'", ref: 'Gn 3:22-24', label: 'A expulsão: "o homem se tornou como um de nós, conhecedor do bem e do mal" (3:22)', cor: 'rgba(110,200,140,1)' },
  ],
  moves: [
    {
      letra: 'I',
      titulo: 'A Sedução Desmascarada: Ser "como Deus" Afasta de Deus (A ↔ A\')',
      ref: 'Gn 3:1-6, 22-24',
      indicacao: 'Gn 3:5 ("sereis como Deus, conhecedores do bem e do mal") ecoa ironicamente em 3:22 ("o homem se tornou como um de nós, conhecedor do bem e do mal"): o que foi prometido como ganho termina em expulsão.',
      exegese: 'A serpente (nachash) é ʿarum, astuta, e começa distorcendo o mandamento: de "de toda árvore comerás livremente" (2:16) para "não comereis de toda árvore" (3:1). Questiona a palavra, depois a bondade de Deus, e por fim promete autonomia. A expulsão (3:22-24), guardada por querubins, impede que o homem coma da árvore da vida e viva para sempre no estado de pecado: é juízo e também misericórdia.',
      teologia: 'CFW VI.1-2: seduzidos pela astúcia de Satanás, nossos primeiros pais pecaram, caíram da retidão original e ficaram mortos no pecado e contaminados em todas as faculdades. Toda tentação repete a gramática da serpente; o desejo interior lhe dá eco (Tg 1:14-15).',
      aplicacao: 'Qual "sereis como Deus" está sendo vendido a você hoje? Toda promessa de autonomia absoluta termina em isolamento absoluto. Chame a mentira pelo nome e volte à Palavra que ela distorce.',
      cor: 'rgba(110,200,140,1)',
    },
    {
      letra: 'II',
      titulo: 'A Vergonha Coberta: Folhas de Figueira ou Vestes de Pele (B ↔ B\')',
      ref: 'Gn 3:7-8, 21',
      indicacao: 'Gn 3:7 (o casal coze folhas de figueira para cobrir a nudez) corresponde a 3:21 (Deus faz vestes de pele e os veste): duas coberturas, dois autores, dois materiais.',
      exegese: 'As folhas (ʿaleh teʾenah) murcham e não cobrem a culpa: são a religião que o homem fabrica. As vestes de pele (kotnot ʿor) pressupõem a morte de um animal: alguém morreu para que o culpado fosse coberto. O verbo lavash (vestir) tem Deus como sujeito: não é o homem que se veste de bondade, é Deus quem o reveste.',
      teologia: 'CFW XI.1: Deus justifica os eleitos não infundindo neles justiça, mas perdoando seus pecados e aceitando-os como justos, pela justiça de Cristo imputada. Breve Catecismo P.33: a justificação é ato da livre graça de Deus. As folhas são o melhor das obras; as peles, o que a graça provê.',
      aplicacao: 'Com que folhas você tenta cobrir a vergonha: reputação, ativismo, religiosidade? Tudo murcha. Só a cobertura que custou sangue cobre de verdade. Venha a Cristo como está e deixe que Ele o vista (Gl 3:27).',
      cor: 'rgba(120,170,255,1)',
    },
    {
      letra: 'III',
      titulo: 'O Culpado Chamado: "Onde Estás?" e o Fim das Desculpas (C ↔ C\')',
      ref: 'Gn 3:9-13, 16-20',
      indicacao: 'Gn 3:9-13 (Deus pergunta; o homem culpa "a mulher que me deste", a mulher culpa a serpente) corresponde a 3:16-20 (sentenças pessoais, que ninguém pode transferir; e Adão chama a esposa de Eva, "mãe de todos os viventes").',
      exegese: 'A pergunta ʾayyekkah ("onde estás?", 3:9) não busca informação: é convite à confissão. A resposta é a transferência de culpa, que acusa até o Criador ("que me deste"). As sentenças recaem sobre as esferas de cada um: dor (ʿitsavon) no dar à luz e no trabalho, e a morte: "ao pó tornarás" (3:19). Ainda assim, Adão dá à mulher um nome de vida (chavvah), crendo na promessa.',
      teologia: 'CFW XV.2: no arrependimento, o pecador vê e sente o perigo e a hediondez do seu pecado, e se volta dele para Deus. A transferência de culpa é o oposto do arrependimento; Davi diz "pequei contra ti" (Sl 51:4) e encontra perdão. "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar" (1Jo 1:9).',
      aplicacao: 'Quando o pecado é exposto, sua primeira resposta é confissão ou explicação? "As circunstâncias", "o cônjuge que Deus me deu" são versões modernas da mesma desculpa. A saída não é uma explicação melhor: é confissão limpa diante de Deus.',
      cor: 'rgba(230,130,90,1)',
    },
    {
      letra: '◉',
      titulo: 'A Semente Prometida: o Primeiro Evangelho no Centro do Juízo — Centro',
      ref: 'Gn 3:14-15',
      indicacao: 'Gn 3:14-15: a serpente é amaldiçoada, e Deus declara "porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente; este te ferirá a cabeça, e tu lhe ferirás o calcanhar".',
      exegese: 'ʾEyvah (inimizade) é decreto de Deus ("porei"), não acaso. Zeraʿ (semente/descendência) é coletivo, mas o pronome hu ("este") aponta para um descendente; Paulo lê a promessa da descendência como cumprida em Cristo (Gl 3:16). O verbo shuph aparece duas vezes: a cabeça esmagada é derrota definitiva; o calcanhar ferido é dor real, mas não final. Antes de qualquer sentença sobre o casal, Deus planta a promessa.',
      teologia: 'CFW VII.3: tendo o homem tornado-se incapaz de vida pela aliança das obras, aprouve a Deus fazer uma segunda, a aliança da graça, oferecendo vida e salvação por Jesus Cristo. CFW VIII.1: Cristo foi escolhido como Mediador desde a eternidade. Gn 3:15 é o anúncio mais antigo desse plano eterno, não um improviso.',
      aplicacao: 'Você lê Gênesis 3 só como catástrofe ou também como prefácio do evangelho? Quem enxerga a promessa no meio da maldição não se desespera quando a queda se repete na própria vida. A cabeça já foi esmagada; o calcanhar ferido é passageiro (Rm 16:20).',
      cor: 'rgba(255,200,80,1)',
    },
  ],
  redAxis: [
    {
      at: 'Gn 3:15 — A Semente da mulher esmagará a cabeça da serpente e terá o calcanhar ferido',
      nt: 'Gl 4:4; Hb 2:14 — O Filho "nascido de mulher" destrói, pela morte, aquele que tem o poder da morte, o diabo',
    },
    {
      at: 'Gn 3:21 — Deus faz vestes de pele e veste o casal: uma morte cobre o culpado',
      nt: 'Gl 3:27; 2Co 5:21 — Em Cristo somos revestidos da justiça de Deus; Ele foi feito pecado por nós',
    },
    {
      at: 'Gn 3:24 — Querubins guardam o caminho da árvore da vida; o jardim se fecha',
      nt: 'Ap 22:2, 14 — Na nova criação, os lavados no sangue do Cordeiro têm de novo direito à árvore da vida',
    },
  ],
  doutrina: 'No coração do juízo sobre a queda, Deus proclama o protoevangelho: a Semente da mulher esmagará a serpente. A graça não é resposta improvisada ao pecado, mas o plano eterno da aliança, anunciado antes da expulsão do jardim e cumprido na cruz de Cristo.',
};

const D5: EData = {
  dia: 5,
  book: 'Gênesis',
  ref: '4:1-26',
  titulo: 'A História se Bifurca: Caim, Abel e o Deus que Ainda Chama',
  subtitulo: 'Duas linhagens depois do Éden: a que se afasta de Deus e a que invoca o seu nome',
  versoKey: 'Gn 4:7 — לַפֶּתַח חַטָּאת רֹבֵץ וְאֵלֶיךָ תְּשׁוּקָתוֹ וְאַתָּה תִּמְשָׁל־בּוֹ',
  versoHeb: 'Gn 4:26 — אָז הוּחַל לִקְרֹא בְּשֵׁם יְהוָה',
  versoHebTrad: '"Se procederes bem, não é certo que serás aceito? Se, todavia, procederes mal, eis que o pecado jaz à porta; o seu desejo será contra ti, mas a ti cumpre dominá-lo." (Gn 4:7)',
  accentColor: 'rgba(220,90,80,1)',
  tags: ['Pentateuco', 'Narrativa Fundacional', 'Culto', 'Pecado', 'Duas Linhagens', 'Graça Comum'],
  bigIdea: 'Depois da queda, a história humana se bifurca entre a linhagem que constrói longe de Deus e a linhagem que invoca o seu nome; e Deus, mesmo no juízo, ainda chama o pecador pelo nome.',
  bigIdeaQuote: '"Pela fé, Abel ofereceu a Deus mais excelente sacrifício do que Caim." — Hb 11:4',
  exordio: 'O primeiro filho nascido no mundo se tornou o primeiro homicida, e a primeira vítima foi o seu irmão, depois de um culto. Gênesis 4 mostra que a queda não ficou no jardim: entrou na família, no altar e na cidade. Mas o mesmo capítulo que começa com sangue termina com oração: "daí se começou a invocar o nome do SENHOR".',
  proposicao: 'A história se bifurca entre os que se afastam de Deus e os que invocam o seu nome: o culto revela o coração, o pecado não dominado destrói, e a cultura longe de Deus não traz paz; mas Deus ainda chama e preserva a linhagem da graça.',
  interrogacao: 'Por que a história se bifurca entre os que se afastam de Deus e os que invocam o seu nome?',
  transicao: 'Vejamos as 3 RAZÕES dessa bifurcação: do altar de Caim e Abel ao sangue derramado, chegando ao centro, a civilização brilhante construída longe da presença do SENHOR.',
  chiasm: [
    { sym: 'A', ref: 'Gn 4:1-2', label: 'Nascimento de Caim e Abel: dois filhos, dois caminhos', cor: 'rgba(220,90,80,1)' },
    { sym: 'B', ref: 'Gn 4:3-16', label: 'Ofertas, homicídio e juízo: "Caim será vingado sete vezes" (4:15)', cor: 'rgba(230,160,80,1)' },
    { sym: '◉', ref: 'Gn 4:17-22', label: 'CENTRO: os descendentes de Caim — cidade, gado, música e metal, longe do SENHOR', cor: 'rgba(255,200,80,1)' },
    { sym: "B'", ref: 'Gn 4:23-24', label: 'Lameque: "de Caim, sete vezes; de Lameque, porém, setenta vezes sete" (4:24)', cor: 'rgba(230,160,80,1)' },
    { sym: "A'", ref: 'Gn 4:25-26', label: 'Nascimento de Sete: começa-se a invocar o nome do SENHOR', cor: 'rgba(220,90,80,1)' },
  ],
  moves: [
    {
      letra: 'I',
      titulo: 'O Altar como Espelho do Coração: Fé ou Forma (A ↔ A\')',
      ref: 'Gn 4:1-5, 25-26',
      indicacao: 'Gn 4:1-2 (nascem Caim e Abel, dois filhos de Adão) corresponde a 4:25-26 (nasce Sete "em lugar de Abel", e começa-se a invocar o nome do SENHOR): a linhagem da graça recomeça por dom de Deus depois do fratricídio.',
      exegese: 'O texto não aponta defeito ritual na oferta de Caim; a diferença está no ofertante. O verbo shaʿah ("agradou-se", 4:4) recai sobre "Abel e a sua oferta": pessoa e culto juntos. Hb 11:4 explica: "pela fé, Abel ofereceu mais excelente sacrifício". Abel traz "as primícias do seu rebanho e da gordura deste", o melhor; Caim, uma oferta sem fé. Em 4:26, liqroʾ beshem YHWH ("invocar o nome do SENHOR") marca a linhagem que depende de Deus.',
      teologia: 'CFW XIV.1: a fé pela qual os eleitos creem para a salvação é obra do Espírito de Cristo em seus corações. CFW XVI.7: obras feitas sem fé não agradam a Deus. O culto sem fé é o pecado de Caim repetido em cada geração que cumpre formas sem coração transformado.',
      aplicacao: 'Sua devoção, sua presença no culto, sua oferta: são de Abel ou de Caim? A questão não é a frequência nem o valor, mas o coração que confia no Deus que recebe, ou que tenta negociar com Ele.',
      cor: 'rgba(220,90,80,1)',
    },
    {
      letra: 'II',
      titulo: 'O Pecado à Porta e o Deus que Ainda Pergunta (B ↔ B\')',
      ref: 'Gn 4:6-16, 23-24',
      indicacao: 'Gn 4:15 ("Caim será vingado sete vezes") ecoa em 4:24 ("de Lameque, porém, setenta vezes sete"): a proteção dada a Caim vira, na sua linhagem, vingança sem limite.',
      exegese: 'Deus adverte antes do crime: o pecado "jaz à porta" (rovets, como fera agachada), "o seu desejo será contra ti, mas a ti cumpre dominá-lo" (4:7), linguagem que ecoa 3:16. Depois pergunta ʾey hevel ʾachicha ("onde está Abel, teu irmão?", 4:9), eco de "onde estás?" (3:9). Caim responde: "acaso sou eu tutor de meu irmão?". O sangue de Abel "clama" (tsoʿaq) da terra. Ainda assim, Deus põe um sinal em Caim para preservá-lo. Lameque transforma essa proteção em canção de vingança.',
      teologia: 'CFW VI.4: da corrupção original procedem todas as transgressões atuais. A narrativa mostra a cadeia: comparação, ira, advertência recusada, homicídio. A paciência de Deus, que adverte, pergunta e preserva Caim, é graça imerecida.',
      aplicacao: 'Quando a comparação acender a ira, leve-a a Deus antes que ela domine você. Você é tutor do seu irmão: a igreja é o antídoto contra a inveja que isola e destrói. À vingança de Lameque, "setenta vezes sete", Cristo responde com o perdão "até setenta vezes sete" (Mt 18:22).',
      cor: 'rgba(230,160,80,1)',
    },
    {
      letra: '◉',
      titulo: 'A Civilização sem Deus: Progresso Brilhante, Coração Distante — Centro',
      ref: 'Gn 4:16-22',
      indicacao: 'Gn 4:16-22: Caim se retira "da presença do SENHOR" e seus descendentes constroem cidade (Enoque), criam gado (Jabal), fazem música (Jubal) e forjam bronze e ferro (Tubalcaim).',
      exegese: 'A linhagem de Caim produz cultura real: urbanismo, pecuária, arte e técnica. Mas tudo floresce depois que Caim sai milifney YHWH ("da presença do SENHOR", 4:16), na terra de Node ("errante"). A primeira cidade leva o nome de um filho de Caim, não o nome de Deus. Cultura sem aliança pode criar beleza e ferramentas, mas não cria shalom: a mesma linhagem termina na canção violenta de Lameque.',
      teologia: 'Calvino (Institutas II.2.15) reconhece que os dons da arte e da ciência, mesmo nos ímpios, vêm do Espírito de Deus: é graça comum. Mas CFW XVI.7 lembra que as obras de quem não foi regenerado, ainda que úteis, não agradam a Deus nem preparam para a graça. Progresso não é redenção.',
      aplicacao: 'Você constrói sua identidade no que produz e conquista? É possível ser criativo, culto e bem-sucedido e estar longe da presença de Deus. A pergunta não é o que você construiu, mas para quem, e se há um altar no centro do que você ergueu. Amém.',
      cor: 'rgba(255,200,80,1)',
    },
  ],
  redAxis: [
    {
      at: 'Gn 4:10 — O sangue de Abel clama da terra por justiça',
      nt: 'Hb 12:24 — O sangue de Cristo "fala coisas superiores ao que fala o próprio Abel": clama por perdão',
    },
    {
      at: 'Gn 4:24 — Lameque: vingança "setenta vezes sete"',
      nt: 'Mt 18:21-22 — Cristo: perdoar "até setenta vezes sete"',
    },
    {
      at: 'Gn 4:26 — Com Sete, começa-se a invocar o nome do SENHOR',
      nt: 'Rm 10:13 — "Todo aquele que invocar o nome do Senhor será salvo"',
    },
  ],
  doutrina: 'A história humana depois da queda se divide entre a linhagem que constrói longe de Deus e a linhagem que invoca o seu nome. Mesmo no juízo sobre Caim, Deus mostra paciência, e preserva a linhagem da graça que culmina em Cristo, cujo sangue fala melhor que o de Abel.',
};

const D6: EData = {
  dia: 6,
  book: 'Gênesis',
  ref: '5:1-32',
  titulo: 'Andou com Deus: a Vida que Rompe o Refrão da Morte',
  subtitulo: 'Enoque no centro da genealogia do "e morreu"',
  versoKey: 'Gn 5:24 — וַיִּתְהַלֵּךְ חֲנוֹךְ אֶת־הָאֱלֹהִים וְאֵינֶנּוּ כִּי־לָקַח אֹתוֹ אֱלֹהִים',
  versoHeb: 'Gn 5:29 — זֶה יְנַחֲמֵנוּ מִמַּעֲשֵׂנוּ',
  versoHebTrad: '"Andou Enoque com Deus e já não era, porque Deus o tomou para si." (Gn 5:24)',
  accentColor: 'rgba(150,130,255,1)',
  tags: ['Pentateuco', 'Genealogia', 'Imagem de Deus', 'Morte', 'Andar com Deus', 'Esperança'],
  bigIdea: 'No coração de uma genealogia marcada pelo refrão "e morreu", Enoque rompe o ciclo: andar com Deus pela fé é o caminho que a morte não pode conter.',
  bigIdeaQuote: '"Pela fé, Enoque foi trasladado para não ver a morte; não foi achado, porque Deus o trasladara." — Hb 11:5',
  exordio: 'Leia Gênesis 5 em voz alta e você ouvirá um sino tocando: "viveu... gerou... e morreu". Oito vezes. Parece o capítulo mais monótono da Bíblia, mas é o mais honesto: a morte chega para todos. E então, no meio da lista, o sino se cala. De um homem não se diz "e morreu", mas "Deus o tomou".',
  proposicao: 'Em meio à genealogia da morte, Deus preserva a esperança da vida: guarda a sua imagem, expõe o salário do pecado e toma para si quem anda com Ele.',
  interrogacao: 'Como Deus preserva a esperança da vida em meio à genealogia da morte?',
  transicao: 'Vejamos as 3 AÇÕES de Deus nesta genealogia: da imagem preservada ao refrão da morte, chegando ao centro, o homem que andou com Deus e não foi achado.',
  chiasm: [
    { sym: 'A', ref: 'Gn 5:1-3', label: 'Adão, criado à semelhança de Deus, gera Sete "à sua semelhança, conforme a sua imagem"', cor: 'rgba(150,130,255,1)' },
    { sym: 'B', ref: 'Gn 5:4-20', label: 'O refrão: "viveu... gerou filhos e filhas... e morreu" (de Adão a Jarede)', cor: 'rgba(170,170,190,1)' },
    { sym: '◉', ref: 'Gn 5:21-24', label: 'CENTRO: Enoque andou com Deus e já não era, porque Deus o tomou', cor: 'rgba(255,200,80,1)' },
    { sym: "B'", ref: 'Gn 5:25-27', label: 'Matusalém: 969 anos, a vida mais longa, "e morreu"', cor: 'rgba(170,170,190,1)' },
    { sym: "A'", ref: 'Gn 5:28-32', label: 'Noé: "este nos consolará" da terra que o SENHOR amaldiçoou', cor: 'rgba(150,130,255,1)' },
  ],
  moves: [
    {
      letra: 'I',
      titulo: 'A Imagem Preservada e o Consolo Prometido (A ↔ A\')',
      ref: 'Gn 5:1-3, 28-32',
      indicacao: 'Gn 5:1-3 (Deus criou o homem "à semelhança de Deus"; Adão gera um filho "à sua semelhança, conforme a sua imagem") corresponde a 5:28-32 (Lameque chama o filho de Noé: "este nos consolará dos nossos trabalhos... nesta terra que o SENHOR amaldiçoou").',
      exegese: 'A genealogia recomeça pela criação (5:1-2, eco de 1:27): a queda manchou, mas não apagou a imagem; ela passa de pai para filho (5:3). O nome Noé (noach) soa como yenachamenu ("nos consolará", 5:29), e a frase retoma a maldição do solo de 3:17. Este Lameque, da linhagem de Sete, contrasta com o Lameque de Caim (4:23-24): um canta vingança, o outro espera consolo.',
      teologia: 'CFW IV.2: o homem foi criado à imagem de Deus, em conhecimento, justiça e santidade. CFW VI.2: pela queda ficou contaminado em todas as faculdades, mas a Escritura continua a tratar cada pessoa como portadora da imagem (Gn 9:6; Tg 3:9). A providência usa nomes e gerações para conduzir a promessa de Gn 3:15.',
      aplicacao: 'Cada "gerou filhos e filhas" é uma vida com a imagem de Deus: ninguém está fora da dignidade nem da responsabilidade diante dele. E Deus continua formando, nas famílias que esperam nele, pessoas que trazem consolo à sua geração.',
      cor: 'rgba(150,130,255,1)',
    },
    {
      letra: 'II',
      titulo: 'O Refrão "e Morreu": o Salário do Pecado Escrito na História (B ↔ B\')',
      ref: 'Gn 5:4-20, 25-27',
      indicacao: 'A fórmula "viveu... gerou filhos e filhas... e morreu" se repete de Adão a Jarede (5:5-20) e reaparece em Matusalém (5:27), cuja vida, a mais longa da Bíblia, também termina em vayyamot ("e morreu").',
      exegese: 'O refrão vayyamot cumpre, geração após geração, a advertência de 2:17 ("certamente morrerás"). As idades longas não anulam a sentença; apenas a adiam: nem 969 anos escapam dela. A morte não pergunta quantos filhos você teve nem o que construiu. Só um nome no capítulo recebe outro verbo.',
      teologia: 'CFW VI.6: todo pecado traz culpa e sujeita o pecador à ira de Deus, à maldição da lei e à morte, temporal e eterna. Rm 5:12: "por um só homem entrou o pecado no mundo, e pelo pecado, a morte". Gênesis 5 é essa doutrina em forma de registro histórico.',
      aplicacao: 'Você vive como se a morte fosse exceção? Lembrar o "e morreu" não é morbidez, é sobriedade (Sl 90:12). O evangelho não nega a morte: anuncia a vitória sobre ela em Cristo.',
      cor: 'rgba(170,170,190,1)',
    },
    {
      letra: '◉',
      titulo: 'Enoque Anda com Deus e Não É Achado — Centro',
      ref: 'Gn 5:21-24',
      indicacao: 'Gn 5:21-24: Enoque "andou com Deus" trezentos anos depois que gerou Metusalém, "e já não era, porque Deus o tomou para si".',
      exegese: 'O verbo hithallek (andar, no hitpael) descreve uma caminhada contínua, um modo de vida, não um episódio; o mesmo verbo é usado de Noé (6:9). Enoque andou com Deus enquanto criava filhos e filhas: em meio à vida comum. Na sua entrada falta o vayyamot: "já não era, porque Deus o tomou (laqach)". Ele é o sétimo desde Adão (Jd 14), e o refrão da morte existe para que essa exceção salte aos olhos.',
      teologia: 'Hb 11:5-6: Enoque "obteve testemunho de haver agradado a Deus", e "sem fé é impossível agradar a Deus". CFW XIII.1: os regenerados são santificados real e pessoalmente, vivendo cada vez mais para a justiça. O andar de Enoque é a fé que persevera no dia a dia.',
      aplicacao: 'Você anda com Deus de forma constante ou só nas crises? Enoque caminhou trezentos anos, com casa, filhos e rotina. É o ritmo diário de Palavra, oração e obediência que prepara para ser recebido por Deus. Amém.',
      cor: 'rgba(255,200,80,1)',
    },
  ],
  redAxis: [
    {
      at: 'Gn 5:24 — Enoque anda com Deus e não vê a morte: "Deus o tomou"',
      nt: '1Co 15:20, 51-52 — Cristo ressuscitou como primícias; os que são dele serão transformados',
    },
    {
      at: 'Gn 5:5-27 — O refrão "e morreu" de geração em geração',
      nt: 'Rm 5:17; 1Co 15:22 — Em Adão todos morrem; em Cristo todos serão vivificados',
    },
    {
      at: 'Gn 5:29 — Noé: "este nos consolará" da terra amaldiçoada',
      nt: 'Mt 11:28; Ap 22:3 — Cristo dá descanso, e na nova criação "nunca mais haverá maldição"',
    },
  ],
  doutrina: 'No coração da genealogia da morte, Deus guarda a sua imagem e a esperança da promessa, e mostra em Enoque que andar com Ele pela fé é o caminho que a morte não pode conter, cumprido plenamente em Cristo, que venceu a morte.',
};

const D7_COR = ['rgba(80,170,230,1)', 'rgba(110,200,170,1)', 'rgba(150,140,240,1)', 'rgba(230,160,90,1)', 'rgba(220,110,130,1)', 'rgba(140,190,90,1)', 'rgba(255,200,80,1)'];
const D7: EData = {
  dia: 7,
  book: 'Gênesis',
  ref: '6:1-8:22',
  titulo: 'Deus se Lembrou: o Juízo que Preserva e Recria',
  subtitulo: 'O dilúvio como juízo, salvação do remanescente e nova criação',
  versoKey: 'Gn 8:1 — וַיִּזְכֹּר אֱלֹהִים אֶת־נֹחַ',
  versoHeb: 'Gn 6:8 — וְנֹחַ מָצָא חֵן בְּעֵינֵי יְהוָה',
  versoHebTrad: '"Lembrou-se Deus de Noé e de todos os animais selváticos e de todos os animais domésticos que com ele estavam na arca; Deus fez soprar um vento sobre a terra, e baixaram as águas." (Gn 8:1)',
  accentColor: 'rgba(80,170,230,1)',
  tags: ['Pentateuco', 'Narrativa Fundacional', 'Juízo', 'Remanescente', 'Aliança', 'Nova Criação'],
  bigIdea: 'O Deus que decreta o dilúvio é o mesmo que preserva o remanescente na arca: o juízo divino nunca é um fim em si mesmo, mas instrumento de recriação do mundo para a glória de Deus.',
  bigIdeaQuote: '"Pela fé, Noé, divinamente instruído acerca de acontecimentos que ainda não se viam e sendo temente a Deus, aparelhou uma arca para a salvação de sua casa." — Hb 11:7',
  exordio: 'Imagine construir um barco gigantesco em terra seca, debaixo de um céu sem nuvens, ouvindo zombarias durante anos. Assim foi a obediência de Noé. Gênesis 6 a 8 é a história de um mundo que se corrompeu até o limite e de um Deus que julgou o pecado sem abandonar a sua promessa. No ponto mais fundo das águas, quando toda carne havia perecido, o texto diz: "Lembrou-se Deus de Noé".',
  proposicao: 'No dilúvio, o juízo de Deus não destrói o seu plano: Deus expõe a maldade, chama à obediência da fé, lembra-se do remanescente e recria o mundo sob uma aliança de paciência.',
  interrogacao: 'Como o juízo do dilúvio preserva o remanescente e recria o mundo?',
  transicao: 'Vejamos, nos 7 MOVIMENTOS espelhados do relato, como cada etapa da descida das águas encontra o seu par na subida da terra, até o centro: só Noé e os que estavam com ele na arca.',
  chiasm: [
    { sym: 'A', ref: 'Gn 6:1-8', label: 'Maldade do homem; Deus decide trazer o dilúvio; Noé acha graça', cor: D7_COR[0] },
    { sym: 'B', ref: 'Gn 6:9-7:4', label: 'Palavras de Deus a Noé e a obediência de Noé (a arca)', cor: D7_COR[1] },
    { sym: 'C', ref: 'Gn 7:5-9', label: 'Noé tinha seiscentos anos; entra na arca com a sua casa', cor: D7_COR[2] },
    { sym: 'D', ref: 'Gn 7:10-11', label: '"Passados sete dias", vêm as águas do dilúvio', cor: D7_COR[3] },
    { sym: 'E', ref: 'Gn 7:12-16', label: 'Quarenta dias de chuva; "o SENHOR fechou a porta após ele"', cor: D7_COR[4] },
    { sym: 'F', ref: 'Gn 7:17-20', label: 'Todas as altas montanhas são cobertas', cor: D7_COR[5] },
    { sym: '◉', ref: 'Gn 7:21-24', label: 'CENTRO: toda carne perece; ficou somente Noé e os que com ele estavam na arca', cor: D7_COR[6] },
    { sym: "F'", ref: 'Gn 8:1-5', label: '"Lembrou-se Deus de Noé"; os cumes dos montes aparecem', cor: D7_COR[5] },
    { sym: "E'", ref: 'Gn 8:6-9', label: 'Ao fim de quarenta dias, Noé abre a janela da arca', cor: D7_COR[4] },
    { sym: "D'", ref: 'Gn 8:10-12', label: 'Sete dias e a pomba com a folha de oliveira; mais sete, e ela não volta', cor: D7_COR[3] },
    { sym: "C'", ref: 'Gn 8:13-14', label: 'No ano seiscentos e um, as águas secam', cor: D7_COR[2] },
    { sym: "B'", ref: 'Gn 8:15-20', label: 'Palavras de Deus a Noé; Noé sai e levanta um altar', cor: D7_COR[1] },
    { sym: "A'", ref: 'Gn 8:21-22', label: 'O coração do homem continua mau; Deus decide não amaldiçoar mais a terra', cor: D7_COR[0] },
  ],
  moves: [
    {
      letra: 'I',
      titulo: 'A Maldade que Provoca e a Paciência que Promete (A ↔ A\')',
      ref: 'Gn 6:1-8; 8:21-22',
      indicacao: 'Gn 6:5 ("era continuamente mau todo desígnio do seu coração") ecoa em 8:21 ("é mau o desígnio íntimo do homem desde a sua mocidade"): a mesma maldade que justificou o juízo agora é o pano de fundo da paciência de Deus.',
      exegese: 'Vayyinnachem ("se arrependeu", 6:6) é linguagem humana para a dor de Deus diante do pecado ("isso lhe pesou no coração"), não mudança do seu conselho eterno (Nm 23:19). Noé "achou graça" (chen, 6:8): a graça é achada, não produzida. Depois do dilúvio, o coração humano não mudou; o que muda é a promessa: "não tornarei a amaldiçoar a terra" (8:21).',
      teologia: 'CFW III.5: Deus escolheu os seus em Cristo por sua livre graça, sem previsão de fé ou boas obras como causa. A graça vem antes da justiça de Noé (6:8 antes de 6:9). CFW V.1: Deus governa todas as coisas segundo o seu conselho imutável, inclusive o juízo.',
      aplicacao: 'O dilúvio mostra que Deus leva o pecado a sério e que a sua paciência tem um propósito (2Pe 3:9). Não confunda a demora do juízo com indiferença: hoje é tempo de achar graça.',
      cor: D7_COR[0],
    },
    {
      letra: 'II',
      titulo: 'A Palavra que Constrói e a Palavra que Liberta (B ↔ B\')',
      ref: 'Gn 6:9-7:4; 8:15-20',
      indicacao: 'Gn 6:22 ("assim fez Noé, consoante a tudo o que Deus lhe ordenara") corresponde a 8:15-20 (Deus ordena a saída, Noé sai e levanta um altar): obediência que constrói e obediência que adora.',
      exegese: 'A arca (tevah, 6:14) só volta a aparecer no cesto de Moisés (Êx 2:3): dois salvamentos pelas águas. As medidas são precisas e Noé não negocia o projeto. Ele não sai da arca por conta própria: espera a ordem (8:15-16). O altar de 8:20 é o primeiro altar mencionado na Bíblia; o "aroma agradável" (reach hannichoach, 8:21) é a linguagem dos sacrifícios de Levítico.',
      teologia: 'Hb 11:7: pela fé Noé aparelhou a arca. CFW XIV.2: os principais atos da fé salvadora são aceitar, receber e descansar só em Cristo; e essa fé obedece aos mandamentos. A obediência de Noé não é mérito, é fé que confia na Palavra antes de ver a chuva.',
      aplicacao: 'A obediência da fé às vezes parece absurda para quem olha de fora. Construa a arca que Deus mandou, mesmo sem nuvens no horizonte, e termine cada livramento num altar.',
      cor: D7_COR[1],
    },
    {
      letra: 'III',
      titulo: 'A Casa que Entra e o Tempo que Deus Marca (C ↔ C\')',
      ref: 'Gn 7:5-9; 8:13-14',
      indicacao: 'Gn 7:6 ("tinha Noé seiscentos anos") corresponde a 8:13 ("no ano seiscentos e um"): a vida de Noé serve de calendário para o juízo e para a restauração.',
      exegese: 'O convite é familiar: "entra na arca, tu e toda a tua casa" (7:1), e a casa inteira entra (7:7). Os animais entram "como Deus lhe ordenara" (7:9): dentro da arca, a criação está em ordem enquanto lá fora ela se desfaz. As datas precisas (600 e 601 anos) mostram que o juízo e o recomeço têm hora marcada por Deus.',
      teologia: 'CFW VII.5-6: a aliança da graça é a mesma em todas as épocas, administrada de modos diversos. A teologia reformada vê a família como esfera da aliança (Gn 17:7; At 2:39; At 16:31).',
      aplicacao: 'A arca foi para uma casa inteira. Você vive a fé como algo privado ou lidera os seus em direção à arca? E confie: o seu tempo de espera tem data no calendário de Deus.',
      cor: D7_COR[2],
    },
    {
      letra: 'IV',
      titulo: 'Os Sete Dias: o Silêncio antes do Juízo e antes da Paz (D ↔ D\')',
      ref: 'Gn 7:10-11; 8:10-12',
      indicacao: 'Gn 7:10 ("passados sete dias, vieram sobre a terra as águas") corresponde a 8:10-12 (sete dias e a pomba volta com folha de oliveira; mais sete, e ela não volta).',
      exegese: 'Antes da chuva, sete dias de espera com a arca pronta: última janela de misericórdia. Depois, sete dias e mais sete até o sinal de paz. A folha de oliveira (8:11) mostra vida nova brotando; a pomba que não volta (8:12) confirma que há terra seca.',
      teologia: 'CFW V.3: Deus usa meios na sua providência ordinária, mas é livre para agir sem eles, acima deles ou contra eles. 2Pe 3:9: o Senhor não retarda a promessa, mas é longânimo, não querendo que ninguém pereça.',
      aplicacao: 'O silêncio de Deus não é ausência. Antes do juízo, é paciência; antes da paz, é preparação. Em seus dias de espera, procure a folha de oliveira.',
      cor: D7_COR[3],
    },
    {
      letra: 'V',
      titulo: 'Os Quarenta Dias: a Porta Fechada e a Janela Aberta (E ↔ E\')',
      ref: 'Gn 7:12-16; 8:6-9',
      indicacao: 'Gn 7:12-16 (quarenta dias de chuva; "o SENHOR fechou a porta após ele") corresponde a 8:6-9 ("ao cabo de quarenta dias, abriu Noé a janela").',
      exegese: 'É Deus quem fecha a porta (7:16): a segurança de Noé não depende da sua habilidade, mas da mão de Deus. Quarenta é número de prova (Moisés no Sinai, Israel no deserto, Jesus no deserto). O corvo e a pomba (8:7-9) mostram Noé esperando com atenção, sem abrir a porta antes da hora.',
      teologia: 'CFW XVII.2: a perseverança dos santos depende não do livre-arbítrio deles, mas da imutabilidade do decreto de eleição e da intercessão de Cristo. A porta que Deus fecha ninguém abre (cf. Ap 3:7).',
      aplicacao: 'Dentro da arca, você está seguro não porque segura a porta, mas porque Deus a fechou. Nas provações longas, descanse na mão que guarda você.',
      cor: D7_COR[4],
    },
    {
      letra: 'VI',
      titulo: 'As Montanhas Cobertas e as Montanhas Reveladas (F ↔ F\')',
      ref: 'Gn 7:17-20; 8:1-5',
      indicacao: 'Gn 7:19 ("foram cobertos todos os altos montes que havia debaixo do céu") corresponde a 8:4-5 (a arca repousa sobre os montes de Ararate; "apareceram os cimos dos montes").',
      exegese: 'O dilúvio desfaz a criação: as "fontes do grande abismo" e as "comportas dos céus" (7:11) desfazem a separação das águas do segundo dia (1:6-7). Nenhuma altura humana escapa. Em 8:1, Deus faz soprar um vento (ruach), eco de 1:2, e a terra emerge de novo como na criação.',
      teologia: 'Sl 46:2-3: ainda que os montes se abalem, Deus é o nosso refúgio. 1Pe 3:20-21 lê as águas do dilúvio como figura do batismo: as águas que julgaram o velho mundo apontam para a salvação pela ressurreição de Cristo.',
      aplicacao: 'Não há montanha segura fora da arca: dinheiro, saúde ou reputação não resistem às águas. Mas a graça faz aparecer primeiro os cimos: Deus recomeça a partir do alto.',
      cor: D7_COR[5],
    },
    {
      letra: '◉',
      titulo: 'Só o Remanescente na Arca, e Deus se Lembrou — Centro',
      ref: 'Gn 7:21-24 (8:1)',
      indicacao: 'Gn 7:23: "ficou somente Noé e os que com ele estavam na arca"; o versículo seguinte à virada é 8:1: "Lembrou-se Deus de Noé".',
      exegese: 'O centro é o ponto mais baixo: toda carne pereceu (7:21-22). Mas o remanescente foi guardado. Logo em seguida, vayyizkor Elohim ("lembrou-se Deus", 8:1): na Bíblia, "lembrar" é agir em favor de alguém por fidelidade à aliança (cf. Êx 2:24). Deus não havia esquecido; ele age.',
      teologia: 'CFW V.7: assim como a providência de Deus alcança todas as criaturas, de modo especial cuida da sua igreja. CFW XVII.1: os que Deus aceitou em Cristo não podem cair total nem finalmente da graça. Noé na arca é figura dos eleitos guardados através do juízo.',
      aplicacao: 'Você se sente esquecido no meio das águas? O pior momento do relato é o lugar onde Deus "se lembra". Quem está em Cristo pode dizer: as águas sobem, mas Deus se lembrou de mim. Amém.',
      cor: D7_COR[6],
    },
  ],
  redAxis: [
    {
      at: 'Gn 7:1, 16 — A arca: dentro dela há salvação; Deus fecha a porta',
      nt: 'Jo 10:9, 28 — Cristo é a porta; ninguém arrebatará das suas mãos os que são dele',
    },
    {
      at: 'Gn 7:11-23 — As águas julgam o mundo e salvam os que estão na arca',
      nt: '1Pe 3:20-21 — A essa água corresponde o batismo, pela ressurreição de Jesus Cristo',
    },
    {
      at: 'Gn 6:5-7 — O juízo cai sobre um mundo que seguia a vida normalmente',
      nt: 'Mt 24:37-39 — "Como foi nos dias de Noé, assim será também a vinda do Filho do Homem"',
    },
  ],
  doutrina: 'O dilúvio mostra que Deus julga o pecado de verdade, mas nunca destrói sem preservar um remanescente: a sua memória fiel age no centro da devastação para recriar o mundo, figura de Cristo, a arca em quem os eleitos são guardados do juízo final.',
};

// ─── EXPORTED SECTION COMPONENTS ─────────────────────────────────────────────
export function EstruturaGenesis3Section({ pt }: { pt: boolean }) { return <EstruturaTemplate d={D3} pt={pt} />; }
export function EstruturaGenesis4Section({ pt }: { pt: boolean }) { return <EstruturaTemplate d={D4} pt={pt} />; }
export function EstruturaGenesis5Section({ pt }: { pt: boolean }) { return <EstruturaTemplate d={D5} pt={pt} />; }
export function EstruturaGenesis6Section({ pt }: { pt: boolean }) { return <EstruturaTemplate d={D6} pt={pt} />; }
export function EstruturaGenesis7Section({ pt }: { pt: boolean }) { return <EstruturaTemplate d={D7} pt={pt} />; }
