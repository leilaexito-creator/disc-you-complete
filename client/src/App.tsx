import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, useLocation } from 'wouter';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';
import { TestProvider } from './contexts/TestContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Home from './pages/Home';
import TestForm from './pages/TestForm';
import DiscTest from './pages/DiscTest';
import DiscResults from './pages/DiscResults';
import HistoryPanel from './pages/HistoryPanel';
import Professions from './pages/Professions';
import JobSearch from './pages/JobSearch';
import AICoaching from './pages/AICoaching';
import PdfReport from './pages/PdfReport';
import ReportGenerator from './pages/ReportGenerator';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import NotFound from './pages/NotFound';
import { Language, translations } from './data/translations';

function Layout({ children, currentLang, onLanguageChange }: { children: React.ReactNode; currentLang: Language; onLanguageChange: (lang: Language) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: translations[currentLang].nav.home, path: '/' },
    { label: translations[currentLang].nav.test, path: '/test' },
    { label: translations[currentLang].nav.results, path: '/results' },
    { label: '📊 Histórico', path: '/history' },
    { label: translations[currentLang].nav.professions, path: '/professions' },
    { label: translations[currentLang].nav.jobs, path: '/jobs' },
    { label: translations[currentLang].nav.coaching, path: '/coaching' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      {/* Header com cores multicoloridas */}
      <header className="sticky top-0 z-50 shadow-lg">
        {/* Barra multicolorida no topo */}
        <div className="h-1 flex">
          <div className="flex-1 bg-red-500"></div>
          <div className="flex-1 bg-orange-500"></div>
          <div className="flex-1 bg-teal-500"></div>
          <div className="flex-1 bg-blue-600"></div>
        </div>
        {/* Navbar branca com navegação */}
        <div className="bg-white text-gray-900 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold">DISC+</div>
            <div className="text-xl font-semibold">YOU</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6 items-center">
            {navItems.map(item => (
              <a
                key={item.path}
                href={item.path}
                className="text-gray-700 hover:text-blue-600 transition-colors font-semibold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Selector & Auth */}
          <div className="flex items-center gap-4">
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-white text-gray-700 px-3 py-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
            >
              <option value="pt">🇧🇷 PT</option>
              <option value="en">🇺🇸 EN</option>
              <option value="es">🇪🇸 ES</option>
              <option value="fr">🇫🇷 FR</option>
              <option value="de">🇩🇪 DE</option>
              <option value="it">🇮🇹 IT</option>
              <option value="ja">🇯🇵 JA</option>
              <option value="zh">🇨🇳 ZH</option>
            </select>

            <AuthButtons currentLang={currentLang} />

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden bg-gray-50 px-4 py-4 space-y-2 border-t border-gray-200">
            {navItems.map(item => (
              <a
                key={item.path}
                href={item.path}
                className="block text-gray-700 hover:text-blue-600 transition-colors font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-teal-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 DISC+ YOU - Plataforma de Avaliação de Personalidade e Orientação de Carreira</p>
          <p className="text-sm text-teal-300">
            Desenvolvido com ❤️ para ajudar você a descobrir seu melhor potencial
          </p>
        </div>
      </footer>
    </div>
  );
}

function AuthButtons({ currentLang }: { currentLang: Language }) {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-gray-700 font-semibold">👤 {user.name}</span>
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
        >
          Sair
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => navigate('/signup')}
        className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
      >
        Cadastro
      </button>
      <button
        onClick={() => navigate('/login')}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        {translations[currentLang].nav.login}
      </button>
    </div>
  );
}

function Router({ currentLang }: { currentLang: Language }) {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/test-form" component={TestForm} />
      <Route path="/test" component={DiscTest} />
      <Route path="/results" component={DiscResults} />
      <Route path="/history" component={HistoryPanel} />
      <Route path="/professions" component={Professions} />
      <Route path="/jobs" component={JobSearch} />
      <Route path="/coaching" component={AICoaching} />
      <Route path="/report" component={PdfReport} />
      <Route path="/report-generator" component={ReportGenerator} />
      <Route path="/signup" component={SignUp} />
      <Route path="/login" component={Login} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [currentLang, setCurrentLang] = useState<Language>('pt');

  return (
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider defaultTheme="light">
          <TestProvider>
            <TooltipProvider>
              <Toaster />
              <Layout currentLang={currentLang} onLanguageChange={setCurrentLang}>
                <Router currentLang={currentLang} />
              </Layout>
            </TooltipProvider>
          </TestProvider>
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
