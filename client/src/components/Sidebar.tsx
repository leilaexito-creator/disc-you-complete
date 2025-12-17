import { useLocation } from 'wouter';
import { Home, FileText, Briefcase, MessageSquare, Target } from 'lucide-react';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

export default function Sidebar() {
  const [location] = useLocation();

  const navItems: NavItem[] = [
    { href: '/', label: 'Início', icon: <Home size={20} /> },
    { href: '/test', label: 'Fazer Teste', icon: <FileText size={20} /> },
    { href: '/results', label: 'Resultado', icon: <Target size={20} /> },
    { href: '/professions', label: 'Profissões', icon: <Briefcase size={20} /> },
    { href: '/jobs', label: 'Buscar Vagas', icon: <Briefcase size={20} /> },
    { href: '/coaching', label: 'Mentoria IA', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-6 flex flex-col shadow-lg z-50">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center font-bold text-lg">
            🎯
          </div>
          <h1 className="text-2xl font-bold">DISC+</h1>
        </div>
        <p className="text-blue-200 text-sm">Dashboard Completo</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${
                isActive
                  ? 'bg-yellow-400 text-blue-900 shadow-md'
                  : 'text-white hover:bg-blue-700'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {isActive && item.label === 'Início' && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">2</span>
              )}
            </a>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-blue-700 pt-4 text-center text-blue-200 text-xs">
        <p>© 2025 DISC+ YOU</p>
      </div>
    </div>
  );
}
