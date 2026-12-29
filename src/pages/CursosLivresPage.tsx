import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Lightbulb } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CURSOS_LIVRES, type CursoLivre } from '../data/cursosLivres';
import { useLanguage } from '../contexts/LanguageContext';

const ACCENT = '#34d399';

function Progresso({ curso, pt }: { curso: CursoLivre; pt: boolean }) {
  const { total, prontas, cor } = curso;
  const unidade = pt ? 'aulas' : 'lessons';
  const texto = prontas === 0
    ? (pt ? `${total} ${unidade} · em preparação` : `${total} ${unidade} · in preparation`)
    : prontas === total
      ? (pt ? `${total} ${unidade} · completo` : `${total} ${unidade} · complete`)
      : (pt ? `${prontas} de ${total} ${unidade} no ar` : `${prontas} of ${total} ${unidade} online`);
  return (
    <div className="w-full">
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-2" aria-hidden>
        <div className="h-full rounded-full" style={{ width: `${(prontas / total) * 100}%`, background: cor }} />
      </div>
      <p className="text-[14px] font-bold text-white/65">{texto}</p>
    </div>
  );
}

export default function CursosLivresPage() {
  const [lang] = useLanguage();
  const pt = lang === 'pt';

  return (
    <div className="min-h-screen relative">
      <Navbar lang={lang} />

      <section className="relative pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-[0.12] bg-emerald-400" />
        <div className="pointer-events-none absolute top-40 -right-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-[0.08] bg-amber-400" />

        <div className="relative max-w-7xl mx-auto [&_p]:[text-align:inherit] text-left">

          <nav className="flex items-center gap-2 mb-10 text-sm font-black uppercase tracking-widest text-white/65">
            <Link to="/teologia" className="hover:text-emerald-300 transition-colors">{pt ? 'Teologia' : 'Theology'}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/85">{pt ? 'Cursos Livres' : 'Open Courses'}</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 rounded-2xl" style={{ background: ACCENT + '18', border: `1.5px solid ${ACCENT}40` }}>
                <Lightbulb className="w-7 h-7" style={{ color: ACCENT }} strokeWidth={1.6} />
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
                {pt ? 'Cursos ' : 'Open '}<span style={{ color: ACCENT }}>{pt ? 'Livres' : 'Courses'}</span>
              </h1>
            </div>
            <p className="text-white/80 text-lg sm:text-xl leading-relaxed max-w-2xl">
              {pt
                ? 'Cursos temáticos para estudar no seu ritmo, seguindo as aulas em ordem.'
                : 'Themed courses to study at your own pace, following the lessons in order.'}
            </p>
          </motion.div>

          <div className="flex flex-col gap-5">
            {CURSOS_LIVRES.map(c => (
              <Link
                key={c.id}
                to={c.path}
                className="group relative grid grid-cols-1 md:grid-cols-[auto_1fr_260px] gap-6 md:gap-10 items-center overflow-hidden rounded-3xl p-6 sm:p-10 border transition-transform duration-300 hover:-translate-y-1"
                style={{ borderColor: c.cor + '50', background: `linear-gradient(120deg, ${c.cor}26 0%, rgba(2,6,23,0.6) 60%)` }}
              >
                {c.capa && (
                  <img src={c.capa} alt="" className="w-32 sm:w-36 aspect-[2/3] object-cover rounded-lg ring-1 ring-white/15 shadow-2xl" />
                )}
                <div className="min-w-0">
                  <h2 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight mb-3">
                    {pt ? c.titulo.pt : c.titulo.en}
                  </h2>
                  <p className="text-white/80 text-[17px] sm:text-lg leading-relaxed max-w-2xl">
                    {pt ? c.descricao.pt : c.descricao.en}
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <Progresso curso={c} pt={pt} />
                  <span className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-[16px] text-slate-950" style={{ background: c.cor }}>
                    {pt ? 'Abrir curso' : 'Open course'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
