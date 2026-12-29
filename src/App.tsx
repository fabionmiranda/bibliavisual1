import { LanguageProvider } from './contexts/LanguageContext';
import FlagToggle from './components/FlagToggle';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import React from 'react';
import Home from './pages/Home';
import Method from './pages/Method';
import Tutorials from './pages/Tutorials';
import Biblioteca from './pages/Biblioteca';
import BibliotecaPage from './pages/BibliotecaPage';
import CursosLivresPage from './pages/CursosLivresPage';
import CursoPraticoLayout from './components/CursoPraticoLayout';
import { CURSO_POLITICA } from './data/cursoTeologiaPolitica';
import { CURSO_SCRUTON } from './data/cursoScruton';
import AcessarPage from './pages/AcessarPage';
import EducacaoCristaPage from './pages/EducacaoCristaPage';
import HomileticaPage from './pages/HomileticaPage';
import EducacaoCristaAula1Page from './pages/EducacaoCristaAula1Page';
import EducacaoCristaAula2Page from './pages/EducacaoCristaAula2Page';
import EducacaoCristaAula3Page from './pages/EducacaoCristaAula3Page';
import LivroIsThereiningPage from './pages/LivroIsTheremeaningPage';
import LivroBatistasBibliaPage from './pages/LivroBatistasBibliaPage';
import LivroComoSerConservadorPage from './pages/LivroComoSerConservadorPage';
import LivretoWasherEvangelhoPage from './pages/LivretoWasherEvangelhoPage';
import LivroComoSerConservadorCapituloPage from './pages/LivroComoSerConservadorCapituloPage';
import LeituraGuiadaParagrafosPage from './pages/LeituraGuiadaParagrafosPage';
import BibliotecaLeituraGuiadaPage from './pages/BibliotecaLeituraGuiadaPage';
import TeologoBatistaPage, { TeologoPresbiterianoPage } from './pages/TeologoBatistaPage';
import BibliotecaLivrosPage from './pages/BibliotecaLivrosPage';
import BibliotecaResenhasPage from './pages/BibliotecaResenhasPage';
import ResenhaGonzalezEraReformadoresPage from './pages/ResenhaGonzalezEraReformadoresPage';
import ResenhaGonzalezLuteroPage from './pages/ResenhaGonzalezLuteroPage';
import LivroPage from './pages/LivroPage';
import DiagramasPage from './pages/DiagramasPage';
import AdminPage from './pages/AdminPage';
import AdminLivroPage from './pages/AdminLivroPage';
import EstruturaPage from './pages/EstruturaPage';
import EstruturaDetalhePage from './pages/EstruturaDetalhePage';
import DiagramaLetraPage from './pages/DiagramaLetraPage';
import LivrosPage from './pages/LivrosPage';
import LibrariaPage from './pages/LibrariaPage';
import EbookMateusPage from './pages/EbookMateusPage';
import DevocionalPage from './pages/DevocionalPage';
import DevocionalHubPage from './pages/DevocionalHubPage';
import DevocionalConfessionalPage from './pages/DevocionalConfessionalPage';
import DevocionalFamiliarPage from './pages/DevocionalFamiliarPage';
import DevocionalFalaAlmaPage from './pages/DevocionalFalaAlmaPage';
import DevocionalReformaPage from './pages/DevocionalReformaPage';
import DevocionalReformaDiaPage from './pages/DevocionalReformaDiaPage';
import BibliotecaAutoresPage from './pages/BibliotecaAutoresPage';
import BibliotecaSemanaPage from './pages/BibliotecaSemanaPage';
import AutorMastrichtPage from './pages/AutorMastrichtPage';
import AutorTurretinPage from './pages/AutorTurretinPage';
import AutorWebsterPage from './pages/AutorWebsterPage';
import AutorBavinckPage from './pages/AutorBavinckPage';
import AutorPlantingaPage from './pages/AutorPlantingaPage';
import AutorGillespiePage from './pages/AutorGillespiePage';
import AutorRutherfordPage from './pages/AutorRutherfordPage';
import AutorNewmanPage from './pages/AutorNewmanPage';
import BibliotecaAutoresBatistasComparativoPage from './pages/BibliotecaAutoresBatistasComparativoPage';
import BibliotecaAutoresReformadoresPage from './pages/BibliotecaAutoresReformadoresPage';
import PregacaoPage from './pages/PregacaoPage';
import FamiliaPage, { EsbocosPage, NoivosHub, AulaInaugural, Aula02, CasadosPage } from './pages/FamiliaPage';
import EducacaoPage from './pages/EducacaoPage';
import EvangelizacaoPage from './pages/EvangelizacaoPage';
import EvangelismoJoao01EbookPage from './pages/EvangelismoJoao01EbookPage';
import EvangelismoJoao02EbookPage from './pages/EvangelismoJoao02EbookPage';
import TeologiaHubPage from './pages/TeologiaHubPage';
import TeologiaPage from './pages/TeologiaPage';
import TeologiaAulasPage from './pages/TeologiaAulasPage';
import TeologiaArtigosPage from './pages/TeologiaArtigosPage';
import TeologiaPoliticaIntroPage from './pages/TeologiaPoliticaIntroPage';
import TeologiaPoliticaAula01Page from './pages/TeologiaPoliticaAula01Page';
import GregoAula01Page from './pages/GregoAula01Page';
import GregoAula01EbookPage from './pages/GregoAula01EbookPage';
import HebraicoAula01Page from './pages/HebraicoAula01Page';
import HebraicoAula01EbookPage from './pages/HebraicoAula01EbookPage';
import HebraicoAula02Page from './pages/HebraicoAula02Page';
import HebraicoAula02EbookPage from './pages/HebraicoAula02EbookPage';
import TeologiaAreaPage from './pages/TeologiaAreaPage';
import DiscipuladoConfessionalCap1Page from './pages/DiscipuladoConfessionalCap1Page';
import DiscipuladoConfessionalCap2Page from './pages/DiscipuladoConfessionalCap2Page';
import DiscipuladoConfessionalCap3Page from './pages/DiscipuladoConfessionalCap3Page';
import EstudosConfessionaisPage from './pages/EstudosConfessionaisPage';
import DiscipuladoBatistaPage from './pages/DiscipuladoBatistaPage';
import DiscipuladoWestminsterPage from './pages/DiscipuladoWestminsterPage';
import DiscipuladoWestminsterCap1Page from './pages/DiscipuladoWestminsterCap1Page';
import DiscipuladoWestminsterCap2Page from './pages/DiscipuladoWestminsterCap2Page';
import TeologiaCredosPage from './pages/TeologiaCredosPage';
import TeologiaArtigoPage from './pages/TeologiaArtigoPage';
import ArtigosPage from './pages/ArtigosPage';
import ArtigoPage from './pages/ArtigoPage';
import BibliotecaArtigosPage from './pages/BibliotecaArtigosPage';
import HeroisDaFePage from './pages/HeroisDaFePage';
import HeroisDaFeAula01Page from './pages/HeroisDaFeAula01Page';
import HeroisDaFeAula02Page from './pages/HeroisDaFeAula02Page';
import EstudosBiblicosPage from './pages/EstudosBiblicosPage';
import HeroisDaFeHistoriaPage from './pages/HeroisDaFeHistoriaPage';
import Watermark from './components/Watermark';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';


function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; msg: string }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, msg: '' };
  }
  static getDerivedStateFromError(e: any) {
    return { hasError: true, msg: e?.message ?? String(e) };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg-deep flex flex-col items-center justify-center gap-4 p-8 text-center">
          <p className="text-white/50 font-mono text-sm uppercase tracking-widest">Erro ao carregar página</p>
          <p className="text-white/30 font-mono text-xs max-w-md">{this.state.msg}</p>
          <button
            onClick={() => { this.setState({ hasError: false, msg: '' }); window.history.back(); }}
            className="px-5 py-2.5 rounded-xl border border-brand-blue/40 text-brand-blue text-sm font-bold hover:bg-brand-blue/10 transition-all"
          >
            Voltar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
      <Router>
        <ScrollToTop />
        <ErrorBoundary>
        <Watermark />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/metodo" element={<Method />} />
          <Route path="/tutoriais" element={<Tutorials />} />
          <Route path="/acessar" element={<AcessarPage />} />
          <Route path="/diagramas" element={<Biblioteca />} />
          <Route path="/biblioteca" element={<BibliotecaPage />} />
          <Route path="/biblioteca/livros"                           element={<BibliotecaLivrosPage />} />
          <Route path="/biblioteca/livros/is-there-meaning"        element={<LivroIsThereiningPage />} />
          <Route path="/biblioteca/livros/os-batistas-e-a-biblia" element={<LivroBatistasBibliaPage />} />
          <Route path="/biblioteca/livros/como-ser-um-conservador" element={<LivroComoSerConservadorPage />} />
          <Route path="/biblioteca/livros/como-ser-um-conservador/:capSlug/paragrafos" element={<LeituraGuiadaParagrafosPage />} />
          <Route path="/biblioteca/livros/como-ser-um-conservador/:capSlug" element={<LivroComoSerConservadorCapituloPage />} />
          <Route path="/biblioteca/livros/os-batistas-e-a-biblia/:slug" element={<TeologoBatistaPage />} />
          <Route path="/estudos/biblicos"                               element={<EstudosBiblicosPage />} />
          <Route path="/estudos/biblicos/herois-da-fe-na-historia"    element={<HeroisDaFeHistoriaPage />} />
          <Route path="/estudos/biblicos/herois-da-fe"                 element={<HeroisDaFePage />} />
          <Route path="/estudos/biblicos/herois-da-fe/aula-01"         element={<HeroisDaFeAula01Page />} />
          <Route path="/estudos/biblicos/herois-da-fe/aula-02"         element={<HeroisDaFeAula02Page />} />
          <Route path="/discipulado/confessional/herois-da-fe"          element={<HeroisDaFePage />} />
          <Route path="/discipulado/confessional/herois-da-fe/aula-01" element={<HeroisDaFeAula01Page />} />
          <Route path="/biblioteca/artigos"           element={<BibliotecaArtigosPage />} />
          <Route path="/biblioteca/semana"            element={<BibliotecaSemanaPage />} />
          <Route path="/biblioteca/autores" element={<BibliotecaAutoresPage />} />
          <Route path="/biblioteca/autores/mastricht" element={<AutorMastrichtPage />} />
          <Route path="/biblioteca/autores/turretin" element={<AutorTurretinPage />} />
          <Route path="/biblioteca/autores/webster" element={<AutorWebsterPage />} />
          <Route path="/biblioteca/autores/bavinck" element={<AutorBavinckPage />} />
          <Route path="/biblioteca/autores/plantinga" element={<AutorPlantingaPage />} />
          <Route path="/biblioteca/autores/gillespie" element={<AutorGillespiePage />} />
          <Route path="/biblioteca/autores/rutherford" element={<AutorRutherfordPage />} />
          <Route path="/biblioteca/autores/newman" element={<AutorNewmanPage />} />
          <Route path="/biblioteca/autores/batistas-presbiterianos" element={<BibliotecaAutoresBatistasComparativoPage />} />
          <Route path="/biblioteca/autores/batistas-presbiterianos/:slug" element={<TeologoPresbiterianoPage />} />
          <Route path="/biblioteca/autores/reformadores" element={<BibliotecaAutoresReformadoresPage />} />
          <Route path="/biblioteca/resenhas"          element={<BibliotecaResenhasPage />} />
          <Route path="/biblioteca/resenhas/gonzalez-era-reformadores-cap1" element={<ResenhaGonzalezEraReformadoresPage />} />
          <Route path="/biblioteca/resenhas/gonzalez-lutero-cap2"           element={<ResenhaGonzalezLuteroPage />} />
          <Route path="/biblioteca/livretos/o-evangelho-de-jesus-cristo" element={<LivretoWasherEvangelhoPage />} />
          <Route path="/biblioteca/leitura-guiada"    element={<BibliotecaLeituraGuiadaPage />} />
          <Route path="/biblioteca/leitura-guiada/:livro" element={<BibliotecaLeituraGuiadaPage />} />
          <Route path="/biblioteca/guias"             element={<Navigate to="/biblioteca/leitura-guiada" replace />} />
          <Route path="/biblioteca/area/:slug"        element={<BibliotecaPage />} />
          <Route path="/livraria" element={<LibrariaPage />} />
          <Route path="/livros" element={<LivrosPage />} />
          <Route path="/livros/mateus" element={<Navigate to="/ebook/mateus" replace />} />
          <Route path="/ebook/mateus" element={<EbookMateusPage />} />

          {/* Aliases sob /livraria/ */}
          <Route path="/livraria/livros" element={<LivrosPage />} />
          <Route path="/livraria/livros/mateus" element={<Navigate to="/ebook/mateus" replace />} />
          <Route path="/livraria/ebook/mateus" element={<EbookMateusPage />} />

          {/* Devocional */}
          <Route path="/devocional" element={<DevocionalHubPage />} />
          <Route path="/devocional/espelhado" element={<DevocionalPage />} />
          <Route path="/devocional/confessional" element={<DevocionalConfessionalPage />} />
          <Route path="/devocional/familiar" element={<DevocionalFamiliarPage />} />
          <Route path="/devocional/fala-alma" element={<DevocionalFalaAlmaPage />} />
          <Route path="/devocional/fala-alma/:dia" element={<DevocionalFalaAlmaPage />} />
          <Route path="/devocional/reforma" element={<DevocionalReformaPage />} />
          <Route path="/devocional/reforma/:dia" element={<DevocionalReformaDiaPage />} />

          {/* Pregação */}
          <Route path="/pregacao" element={<PregacaoPage />} />

          {/* Família */}
          <Route path="/familia" element={<FamiliaPage />} />
          <Route path="/familia/esbocos" element={<EsbocosPage />} />
          <Route path="/familia/noivos" element={<NoivosHub />} />
          <Route path="/familia/noivos/aula-inaugural" element={<AulaInaugural />} />
          <Route path="/familia/noivos/aula-02" element={<Aula02 />} />
          <Route path="/familia/casados" element={<CasadosPage />} />

          {/* Educação (legado) */}
          <Route path="/educacao" element={<EducacaoPage />} />

          {/* Evangelismo */}
          <Route path="/evangelismo" element={<EvangelizacaoPage />} />
          <Route path="/evangelizacao" element={<EvangelizacaoPage />} />
          <Route path="/evangelismo/joao/1-1-18/ebook" element={<EvangelismoJoao01EbookPage />} />
          <Route path="/evangelismo/joao/1-19-34/ebook" element={<EvangelismoJoao02EbookPage />} />

          {/* Teologia */}
          <Route path="/teologia" element={<TeologiaHubPage />} />
          <Route path="/teologia/cursos" element={<TeologiaPage />} />
          <Route path="/teologia/cursos-livres" element={<CursosLivresPage />} />
          <Route path="/teologia/cursos-livres/idolatria-politica" element={<CursoPraticoLayout key="politica" curso={CURSO_POLITICA} />} />
          <Route path="/teologia/cursos-livres/ser-conservador-compensa" element={<CursoPraticoLayout key="scruton" curso={CURSO_SCRUTON} />} />
          <Route path="/teologia/aulas" element={<TeologiaAulasPage />} />
          <Route path="/teologia/pastoral/educacao-crista" element={<EducacaoCristaPage />} />
          <Route path="/teologia/pastoral/homiletica" element={<HomileticaPage />} />
          <Route path="/teologia/pastoral/educacao-crista/aula-1" element={<EducacaoCristaAula1Page />} />
          <Route path="/teologia/pastoral/educacao-crista/aula-2" element={<EducacaoCristaAula2Page />} />
          <Route path="/teologia/pastoral/educacao-crista/aula-3" element={<EducacaoCristaAula3Page />} />
          <Route path="/teologia/artigos" element={<TeologiaArtigosPage />} />

          {/* Artigos */}
          <Route path="/artigos" element={<Navigate to="/biblioteca/artigos" replace />} />
          <Route path="/artigos/:slug" element={<ArtigoPage />} />
          <Route path="/teologia/area/:slug" element={<TeologiaAreaPage />} />
          <Route path="/teologia/politica/introducao" element={<TeologiaPoliticaIntroPage />} />
          <Route path="/teologia/politica/aula-01" element={<TeologiaPoliticaAula01Page />} />
          <Route path="/teologia/exegetica/grego/aula-01" element={<GregoAula01Page />} />
          <Route path="/teologia/exegetica/grego/aula-01/ebook" element={<GregoAula01EbookPage />} />
          <Route path="/teologia/exegetica/hebraico/aula-01" element={<HebraicoAula01Page />} />
          <Route path="/teologia/exegetica/hebraico/aula-01/ebook" element={<HebraicoAula01EbookPage />} />
          <Route path="/teologia/exegetica/hebraico/aula-02" element={<HebraicoAula02Page />} />
          <Route path="/teologia/exegetica/hebraico/aula-02/ebook" element={<HebraicoAula02EbookPage />} />
          <Route path="/teologia/credos" element={<TeologiaCredosPage />} />
          <Route path="/discipulado/confessional" element={<EstudosConfessionaisPage />} />
          <Route path="/discipulado/confessional/batista" element={<DiscipuladoBatistaPage />} />
          <Route path="/discipulado/confessional/westminster" element={<DiscipuladoWestminsterPage />} />
          <Route path="/discipulado/confessional/westminster/cap1" element={<DiscipuladoWestminsterCap1Page />} />
          <Route path="/discipulado/confessional/westminster/cap2" element={<DiscipuladoWestminsterCap2Page />} />
          <Route path="/discipulado/confessional/cap1" element={<DiscipuladoConfessionalCap1Page />} />
          <Route path="/discipulado/confessional/cap2" element={<DiscipuladoConfessionalCap2Page />} />
          <Route path="/discipulado/confessional/cap3" element={<DiscipuladoConfessionalCap3Page />} />
          <Route path="/teologia/:slug" element={<TeologiaArtigoPage />} />

          {/* Login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Admin — protegido */}
          <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          <Route path="/admin/at/:livro" element={<ProtectedRoute><AdminLivroPage testamento="AT" /></ProtectedRoute>} />
          <Route path="/admin/nt/:livro" element={<ProtectedRoute><AdminLivroPage testamento="NT" /></ProtectedRoute>} />

          {/* Rotas legadas AT/NT */}
          <Route path="/at/:livro" element={<LivroPage testamento="AT" />} />
          <Route path="/nt/:livro" element={<LivroPage testamento="NT" />} />
          <Route path="/at/:livro/diagramas" element={<DiagramasPage testamento="AT" />} />
          <Route path="/nt/:livro/diagramas" element={<DiagramasPage testamento="NT" />} />

          {/* Rotas principais por livro */}
          <Route path="/:livro/estrutura" element={<EstruturaPage />} />
          <Route path="/:livro/estrutura/:indice" element={<EstruturaDetalhePage />} />
          <Route path="/:livro/estrutura/:indice/:letra" element={<DiagramaLetraPage />} />
          <Route path="/:livro/diagramas" element={<DiagramasPage testamento="AT" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </ErrorBoundary>
        <FlagToggle />
      </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}
