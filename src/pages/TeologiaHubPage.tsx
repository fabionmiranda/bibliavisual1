import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, GraduationCap, Lightbulb } from 'lucide-react';
import Navbar from '../components/Navbar';
import VideoIntro from '../components/VideoIntro';
import Footer from '../components/Footer';
import { ARTIGOS_TEOLOGIA } from '../data/teologia';
import { useLanguage } from '../contexts/LanguageContext';

// Os módulos de /teologia/aulas são os itens com status 'rascunho'
const MODULOS_AVANCADOS = ARTIGOS_TEOLOGIA.filter(a => a.status === 'rascunho').length;

function getCursos(pt: boolean) {
  return [
    {
      icon: GraduationCap, accent: '#00d4ff', path: '/teologia/cursos',
      label: pt ? 'Cursos de Teologia' : 'Theology Courses',
      descricao: pt
        ? 'Formação por áreas: sistemática, bíblica, exegética, histórica, pastoral e outras.'
        : 'Training by field: systematic, biblical, exegetical, historical, pastoral and more.',
      cta: pt ? 'Ver as áreas' : 'See the fields',
    },
    {
      icon: Lightbulb, accent: '#34d399', path: '/teologia/cursos-livres',
      label: pt ? 'Cursos Livres' : 'Open Courses',
      descricao: pt
        ? 'Cursos práticos: Idolatria Política e Ser Conservador Compensa?'
        : 'Practical courses: Political Idolatry and Is Being a Conservative Worth It?',
      cta: pt ? 'Ver cursos livres' : 'See open courses',
    },
    {
      icon: Brain, accent: '#a78bfa', path: '/teologia/aulas',
      label: pt ? 'Aulas Avançadas' : 'Advanced Classes',
      descricao: pt
        ? 'Módulos progressivos, da epistemologia à história da razão teológica.'
        : 'Progressive modules, from epistemology to the history of theological reason.',
      cta: pt ? `Ver os ${MODULOS_AVANCADOS} módulos` : `See all ${MODULOS_AVANCADOS} modules`,
    },
  ];
}

/* Entrada do menu Teologia: três caminhos de estudo. */
export default function TeologiaHubPage() {
  const [lang] = useLanguage();
  const pt = lang === 'pt';
  const CURSOS = getCursos(pt);

  return (
    <div className="min-h-screen relative">
      <Navbar lang={lang} />

      <section className="relative pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-[0.12] bg-cyan-400" />
        <div className="pointer-events-none absolute top-40 -right-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-[0.10] bg-violet-500" />

        <div className="relative max-w-7xl mx-auto [&_p]:[text-align:inherit] text-left">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-center mb-14">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-5">
                <span className="bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
                  {pt ? 'Teologia' : 'Theology'}
                </span>
              </h1>
              <p className="text-white/80 text-lg sm:text-xl max-w-xl leading-relaxed">
                {pt
                  ? 'Escolha por onde estudar: a formação por áreas, um curso temático ou os módulos avançados.'
                  : 'Choose how to study: training by field, a themed course or the advanced modules.'}
              </p>
            </motion.div>
            <div className="w-full rounded-3xl p-2 bg-gradient-to-br from-cyan-400/25 via-white/5 to-violet-400/25">
              <div className="rounded-[20px] overflow-hidden bg-slate-950">
                <VideoIntro pt={pt} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CURSOS.map((c, i) => {
              const Icone = c.icon;
              return (
                <motion.div key={c.path} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }}>
                  <Link
                    to={c.path}
                    className="group relative flex flex-col h-full min-h-[270px] overflow-hidden rounded-3xl p-6 sm:p-7 border hover:-translate-y-1 transition-transform duration-300"
                    style={{ borderColor: c.accent + '45', background: `linear-gradient(150deg, ${c.accent}2b 0%, rgba(2,6,23,0.6) 65%)` }}
                  >
                    <Icone className="absolute -bottom-8 -right-8 w-44 h-44 opacity-[0.07] group-hover:-rotate-6 transition-transform duration-500" style={{ color: c.accent }} strokeWidth={1} />
                    <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: c.accent + '1f', border: `1px solid ${c.accent}50` }}>
                      <Icone className="w-7 h-7" style={{ color: c.accent }} strokeWidth={1.7} />
                    </div>
                    <h3 className="relative font-display font-black text-2xl sm:text-[28px] text-white leading-tight mb-2">{c.label}</h3>
                    <p className="relative text-white/75 text-[16px] sm:text-[17px] leading-relaxed">{c.descricao}</p>
                    <span className="relative mt-auto pt-6 inline-flex items-center gap-2 text-[16px] font-black group-hover:gap-3 transition-all" style={{ color: c.accent }}>
                      {c.cta} <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
