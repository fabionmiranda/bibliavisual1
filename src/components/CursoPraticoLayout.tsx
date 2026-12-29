import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronDown, ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import type { CursoPratico } from '../data/cursoPraticoTipos';
import { PROFESSOR } from '../data/professor';

/* Página dos cursos práticos de /teologia/cursos-livres. O conteúdo vem de src/data/curso*.ts. */

function Titulo({ children }: { children: ReactNode }) {
  return <h2 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight mb-3">{children}</h2>;
}

function Campo({ rotulo, cor, children }: { rotulo: string; cor: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="text-[16px] font-bold mb-1" style={{ color: cor }}>{rotulo}</h4>
      <div className="text-white/85 text-[17px] leading-relaxed">{children}</div>
    </div>
  );
}

/** Referência ABNT com o título em negrito (**título**). */
function Abnt({ texto }: { texto: string }) {
  return (
    <p className="notranslate text-white/85 text-[17px] leading-relaxed" translate="no">
      {texto.split('**').map((t, i) => (i % 2 ? <strong key={i} className="text-white">{t}</strong> : t))}
    </p>
  );
}

/** Foto e currículo padrão (src/data/professor.ts). */
function Professor({ cor }: { cor: string }) {
  const P = PROFESSOR;
  return (
    <section className="mt-20 rounded-3xl p-7 sm:p-10 border" style={{ borderColor: cor + '45', background: `linear-gradient(130deg, ${cor}20, rgba(2,6,23,0.65) 65%)` }}>
      <div className="flex flex-col sm:flex-row gap-7 sm:gap-10 sm:items-center">
        <img src={P.foto} alt="Prof. Dr. Fabio Miranda" loading="lazy" className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 rounded-full object-cover border-2" style={{ borderColor: cor }} />
        <div className="min-w-0">
          <p className="text-white/70 text-[16px] mb-1">Professor do curso</p>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight mb-2">Prof. Dr. Fabio Miranda</h2>
          <p className="font-bold text-[17px] mb-4" style={{ color: cor }}>{P.titulo}</p>
          <p className="text-white/85 text-[17px] leading-relaxed max-w-3xl">{P.resumo}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-9 pt-8 border-t border-white/10">
        <div>
          <h3 className="font-bold text-[18px] mb-3" style={{ color: cor }}>Formação</h3>
          <ul className="flex flex-col gap-3">
            {P.formacao.map(f => (
              <li key={f.grau + f.area} className="grid grid-cols-[104px_1fr] gap-3 text-[17px] leading-snug">
                <span className="text-white/65">{f.periodo}</span>
                <span className="text-white/85"><strong className="text-white">{f.grau}</strong> · {f.area}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-[18px] mb-3" style={{ color: cor }}>Atuação</h3>
          <ul className="flex flex-col gap-3 text-white/85 text-[17px] leading-snug">
            {P.atuacao.map(a => <li key={a}>{a}</li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-bold text-[18px] mb-3" style={{ color: cor }}>Publicação</h3>
          {P.publicacoes.map(p => <p key={p} className="notranslate text-white/85 text-[17px] leading-relaxed" translate="no">{p}</p>)}
          <p className="text-white/85 text-[17px] mt-5">
            Contato: <a href={`mailto:${P.contato}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">{P.contato}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function CursoPraticoLayout({ curso }: { curso: CursoPratico }) {
  const { cor: COR, livro, ferramenta, encontros } = curso;
  const [antes, realce = '', depois = ''] = curso.titulo.split('*');

  return (
    <div className="min-h-screen relative">
      <Navbar />

      <section className="relative pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full blur-3xl opacity-[0.12]" style={{ background: COR }} />

        <div className="relative max-w-6xl mx-auto [&_p]:[text-align:inherit] text-left">
          <nav className="flex flex-wrap items-center gap-2 mb-10 text-[15px] font-bold text-white/65">
            <Link to="/teologia" className="hover:text-white transition-colors">Teologia</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/teologia/cursos-livres" className="hover:text-white transition-colors">Cursos Livres</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/90">{antes}{realce}{depois}</span>
          </nav>

          {/* ── Abertura ── */}
          <header className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-center mb-20">
            <div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] mb-6">
                {antes}<span style={{ color: COR }}>{realce}</span>{depois}
              </h1>
              <p className="text-white/85 text-xl leading-relaxed max-w-2xl mb-4">
                {curso.chamada}
              </p>
              <p className="text-white/70 text-[17px] leading-relaxed max-w-2xl">
                {curso.apresentacao}
              </p>
            </div>
            <aside className="rounded-3xl p-7 border" style={{ borderColor: COR + '45', background: `linear-gradient(160deg, ${COR}22, rgba(2,6,23,0.65) 70%)` }}>
              {livro.capa
                ? <img src={livro.capa} alt={`Capa de ${livro.titulo}`} className="w-28 rounded-lg ring-1 ring-white/15 shadow-xl mb-6" />
                : <BookOpen className="w-8 h-8 mb-5" style={{ color: COR }} strokeWidth={1.6} />}
              <p className="text-white/70 text-[16px] mb-1">Livro-base</p>
              <p className="font-display font-black text-2xl text-white leading-snug mb-2">{livro.titulo}</p>
              <p className="text-white/85 text-[17px]">{livro.autor}</p>
              <p className="text-white/65 text-[16px] mt-4">{livro.edicao}</p>
            </aside>
          </header>

          {/* ── Trajetória do autor ── */}
          {curso.trajetoria && (
            <section className="mb-20">
              <Titulo>{curso.trajetoria.titulo}</Titulo>
              <p className="text-white/75 text-[17px] leading-relaxed max-w-2xl mb-8">{curso.trajetoria.intro}</p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
                {curso.trajetoria.marcos.map(m => (
                  <li key={m.quando} className="border-t-2 pt-4" style={{ borderColor: COR }}>
                    <h3 className="font-bold text-white text-[19px] mb-2">{m.quando}</h3>
                    <p className="text-white/75 text-[17px] leading-relaxed">{m.texto}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ── Ferramenta ── */}
          <section className="mb-20">
            <Titulo>{ferramenta.titulo}</Titulo>
            <p className="text-white/75 text-[17px] leading-relaxed max-w-2xl mb-7">
              {ferramenta.intro}
            </p>
            <ol className="rounded-3xl border border-white/12 bg-slate-950/50 divide-y divide-white/10 overflow-hidden">
              {ferramenta.perguntas.map((p, i) => (
                <li key={p.t} className="grid grid-cols-[44px_1fr] md:grid-cols-[56px_1fr_1.2fr] gap-x-4 gap-y-1 items-baseline px-5 sm:px-7 py-5">
                  <span className="font-display font-black text-2xl" style={{ color: COR }}>{i + 1}</span>
                  <span className="font-bold text-white text-[18px] sm:text-[19px]">{p.t}</span>
                  <span className="col-start-2 md:col-start-3 text-white/75 text-[17px] leading-relaxed">{p.d}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Quadro do livro ── */}
          {curso.quadro && (
            <section className="mb-20">
              <Titulo>{curso.quadro.titulo}</Titulo>
              <div role="table" className="mt-6 border-t border-white/15">
                <div role="row" className="hidden md:grid grid-cols-[220px_1fr_1fr] gap-8 py-4 border-b border-white/15 text-[16px] font-bold" style={{ color: COR }}>
                  {curso.quadro.colunas.map(c => <span role="columnheader" key={c}>{c}</span>)}
                </div>
                {curso.quadro.linhas.map(([nome, verdade, desvio]) => (
                  <div role="row" key={nome} className="grid grid-cols-1 md:grid-cols-[220px_1fr_1fr] gap-x-8 gap-y-2 py-5 border-b border-white/10 text-[17px] leading-relaxed">
                    <span role="cell" className="font-bold text-white text-[19px]">{nome}</span>
                    {[verdade, desvio].map((t, i) => (
                      <span role="cell" key={i} className={i ? 'text-white/70' : 'text-white/90'}>
                        <span className="md:hidden block text-[15px] font-bold" style={{ color: COR }}>{curso.quadro!.colunas[i + 1]}</span>
                        {t}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── Encontros ── */}
          <section className="mb-16">
            <Titulo>Os {encontros.length} encontros</Titulo>
            <p className="text-white/75 text-[17px] leading-relaxed max-w-2xl mb-7">
              {curso.introEncontros}
            </p>
            <div className="flex flex-col gap-4">
              {encontros.map((e, i) => (
                <Fragment key={e.titulo}>
                {e.parte && e.parte !== encontros[i - 1]?.parte && (
                  <h3 className="font-display font-black text-xl sm:text-2xl mt-8 first:mt-0 mb-1" style={{ color: COR }}>{e.parte}</h3>
                )}
                <details open={i === 0} className="group rounded-3xl border bg-slate-950/50" style={{ borderColor: COR + '35' }}>
                  <summary className="flex items-center gap-4 sm:gap-6 p-5 sm:p-7 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-3xl hover:bg-white/[0.03] transition-colors">
                    <span className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl flex items-center justify-center font-display font-black text-xl text-slate-950" style={{ background: COR }}>{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-black text-xl sm:text-2xl text-white leading-snug">{e.titulo}</span>
                      <span className="block text-white/70 text-[16px] sm:text-[17px] mt-1">{e.tema}</span>
                    </span>
                    <ChevronDown className="w-6 h-6 shrink-0 text-white/60 group-open:rotate-180 transition-transform" />
                  </summary>

                  <div className="px-5 sm:px-7 pb-7">
                    <p className="text-white text-xl sm:text-[22px] font-bold leading-snug pt-5 mb-6 border-t border-white/10">{e.pergunta}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                      <Campo cor={COR} rotulo={e.escritura ? `O que ${livro.autor.split(' ').pop()} defende` : 'A ideia'}>{e.ideia}</Campo>
                      {e.escritura && <Campo cor={COR} rotulo="À luz da Escritura">{e.escritura}</Campo>}
                      {e.conceito && <Campo cor={COR} rotulo="Conceito-chave">{e.conceito}</Campo>}
                      {e.exemplo && <Campo cor={COR} rotulo="Exemplo do livro">{e.exemplo}</Campo>}
                      <Campo cor={COR} rotulo="Textos bíblicos">{e.textos.join(' · ')}</Campo>
                      <Campo cor={COR} rotulo="Oficina em grupo">{e.oficina}</Campo>
                      <Campo cor={COR} rotulo="Para a semana">{e.semana}</Campo>
                      <Campo cor={COR} rotulo="Leitura no livro-base">
                        {e.leituras.map(l => (
                          <div key={l.rotulo}>
                            {l.rota
                              ? <Link to={l.rota} className="underline decoration-white/30 underline-offset-4 hover:decoration-white transition-colors">{l.rotulo}</Link>
                              : l.rotulo}
                          </div>
                        ))}
                      </Campo>
                    </div>
                    {e.link && (
                      <Link to={e.link} className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-[16px] text-slate-950" style={{ background: COR }}>
                        Abrir aula <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </details>
                </Fragment>
              ))}
            </div>
          </section>

          {/* ── Fecho ── */}
          {curso.fecho && (
            <section className="mb-16 rounded-3xl p-7 sm:p-10 border" style={{ borderColor: COR + '45', background: `linear-gradient(130deg, ${COR}20, rgba(2,6,23,0.65) 65%)` }}>
              <Titulo>{curso.fecho.titulo}</Titulo>
              {curso.fecho.paragrafos.map(p => (
                <p key={p} className="text-white/85 text-[18px] sm:text-[19px] leading-relaxed max-w-3xl mt-4">{p}</p>
              ))}
            </section>
          )}

          {/* ── Referência ── */}
          <section>
            <Titulo>Bibliografia</Titulo>
            <div className="max-w-3xl">
              <h3 className="font-bold text-[18px] mt-6 mb-2" style={{ color: COR }}>Livro-base</h3>
              <Abnt texto={livro.abnt} />
              {([['Obras nacionais', curso.bibliografia.nacionais], ['Obras internacionais', curso.bibliografia.internacionais]] as const).map(([grupo, obras]) => (
                <div key={grupo}>
                  <h3 className="font-bold text-[18px] mt-8 mb-2" style={{ color: COR }}>{grupo}</h3>
                  <ul className="flex flex-col gap-5">
                    {obras.map(o => (
                      <li key={o.abnt}>
                        <Abnt texto={o.abnt} />
                        <p className="text-white/65 text-[16px] leading-relaxed mt-1">{o.nota}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-white/65 text-[16px] leading-relaxed max-w-3xl mt-8">
              As perguntas, oficinas e tarefas foram preparadas para este curso e não substituem a leitura do livro.
            </p>
          </section>

          <Professor cor={COR} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
