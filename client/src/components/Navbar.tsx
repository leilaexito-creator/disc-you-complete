import { useLocation } from 'wouter';
import { Globe } from 'lucide-react';

export default function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center px-8 z-40 shadow-sm">
      {/* Decorative colored bars */}
      <div className="absolute top-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-red-500"></div>
        <div className="flex-1 bg-orange-500"></div>
        <div className="flex-1 bg-teal-500"></div>
        <div className="flex-1 bg-blue-600"></div>
      </div>

      {/* Logo */}
      <div className="flex items-center gap-2 mr-auto">
        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
          🎯
        </div>
        <span className="text-xl font-bold text-gray-900">DISC+</span>
        <span className="text-xl font-bold text-yellow-500">YOU</span>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 mr-8">
        <a href="/" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          Início
        </a>
        <a href="/test" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          Fazer Teste
        </a>
        <a href="/results" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          Resultado
        </a>
        <a href="/professions" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          Profissões
        </a>
        <a href="/jobs" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          Buscar Vagas
        </a>
        <a href="/coaching" className="text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          Mentoria IA
        </a>
      </div>

      {/* Language Selector */}
      <div className="flex items-center gap-4">
        <select className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-700">
          <option>🇧🇷 PT</option>
          <option>🇺🇸 EN</option>
          <option>🇪🇸 ES</option>
          <option>🇫🇷 FR</option>
          <option>🇩🇪 DE</option>
          <option>🇮🇹 IT</option>
          <option>🇯🇵 JA</option>
          <option>🇨🇳 ZH</option>
        </select>

        {/* Login Button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold text-sm transition">
          Entrar
        </button>
      </div>
    </nav>
  );
}
