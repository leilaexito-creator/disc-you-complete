import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch } from 'wouter';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';
import { TestProvider } from './contexts/TestContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TestForm from './pages/TestForm';
import DiscTest from './pages/DiscTest';
import DiscResults from './pages/DiscResults';
import Professions from './pages/Professions';
import JobSearch from './pages/JobSearch';
import AiCoaching from './pages/AiCoaching';
import PdfReport from './pages/PdfReport';
import ReportGenerator from './pages/ReportGenerator';
import NotFound from './pages/NotFound';
import { Language, translations } from './data/translations';

function Layout({ children, currentLang, onLanguageChange }: { children: React.ReactNode; currentLang: Language; onLanguageChange: (lang: Language) => void }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar Multicolorida */}
      <Navbar />

      {/* Main Content */}

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 DISC+ YOU - Plataforma de Avaliação de Personalidade e Orientação de Carreira</p>
          <p className="text-sm text-blue-300">
            Desenvolvido com ❤️ para ajudar você a descobrir seu melhor potencial
          </p>
        </div>
      </footer>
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
      <Route path="/professions" component={Professions} />
      <Route path="/jobs" component={JobSearch} />
      <Route path="/coaching" component={AiCoaching} />
      <Route path="/report" component={PdfReport} />
      <Route path="/report-generator" component={ReportGenerator} />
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
    </ErrorBoundary>
  );
}

export default App;
