import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Building2, MapPin, Briefcase, ExternalLink, DollarSign } from 'lucide-react';
import JobComments from '@/components/JobComments';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  country: string;
  description: string;
  url: string;
  source: string;
  type: 'Remoto' | 'Presencial' | 'Híbrido';
  salary: string;
  posted_at: string;
  discProfile: string;
}

// Dados mock de vagas
const mockJobs: Job[] = [
  {
    id: 1,
    title: 'Senior Product Manager',
    company: 'TechCorp',
    location: 'São Paulo, SP',
    country: 'BR',
    description: 'Procuramos um Product Manager experiente para liderar nosso time de produto. Excelente oportunidade para quem tem perfil D (Dominância).',
    url: 'https://www.linkedin.com/jobs/search/?keywords=product%20manager',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: 'R$ 15.000 - R$ 25.000',
    posted_at: '2025-12-10',
    discProfile: 'D'
  },
  {
    id: 2,
    title: 'Marketing Specialist',
    company: 'BrandHub',
    location: 'Rio de Janeiro, RJ',
    country: 'BR',
    description: 'Buscamos um especialista em marketing criativo e comunicativo. Ideal para perfil I (Influência).',
    url: 'https://www.indeed.com/jobs?q=marketing',
    source: 'Indeed',
    type: 'Híbrido',
    salary: 'R$ 8.000 - R$ 12.000',
    posted_at: '2025-12-09',
    discProfile: 'I'
  },
  {
    id: 3,
    title: 'Customer Success Manager',
    company: 'CloudSoft',
    location: 'Belo Horizonte, MG',
    country: 'BR',
    description: 'Procuramos um profissional estável e confiável para gerenciar relacionamento com clientes. Perfil S (Estabilidade) ideal.',
    url: 'https://www.linkedin.com/jobs/search/?keywords=customer%20success',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: 'R$ 7.000 - R$ 10.000',
    posted_at: '2025-12-08',
    discProfile: 'S'
  },
  {
    id: 4,
    title: 'Data Analyst',
    company: 'DataInsights',
    location: 'Curitiba, PR',
    country: 'BR',
    description: 'Analista de dados com foco em precisão e conformidade. Perfil C (Conformidade) perfeito para esta posição.',
    url: 'https://www.indeed.com/jobs?q=data%20analyst',
    source: 'Indeed',
    type: 'Remoto',
    salary: 'R$ 9.000 - R$ 14.000',
    posted_at: '2025-12-07',
    discProfile: 'C'
  },
  {
    id: 5,
    title: 'Executive Director',
    company: 'GlobalLeaders',
    location: 'São Paulo, SP',
    country: 'BR',
    description: 'Diretor executivo para liderar transformação digital. Excelente para perfil D.',
    url: 'https://www.linkedin.com/jobs/search/?keywords=director',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: 'R$ 20.000 - R$ 35.000',
    posted_at: '2025-12-06',
    discProfile: 'D'
  },
  {
    id: 6,
    title: 'Creative Director',
    company: 'AdAgency',
    location: 'São Paulo, SP',
    country: 'BR',
    description: 'Diretor criativo para liderar campanhas inovadoras. Perfil I (Influência) essencial.',
    url: 'https://www.indeed.com/jobs?q=creative%20director',
    source: 'Indeed',
    type: 'Híbrido',
    salary: 'R$ 12.000 - R$ 18.000',
    posted_at: '2025-12-05',
    discProfile: 'I'
  },
  {
    id: 7,
    title: 'HR Manager',
    company: 'PeopleFirst',
    location: 'Brasília, DF',
    country: 'BR',
    description: 'Gerente de RH para manter estabilidade e conformidade nos processos. Perfil S ideal.',
    url: 'https://www.linkedin.com/jobs/search/?keywords=hr%20manager',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: 'R$ 8.000 - R$ 12.000',
    posted_at: '2025-12-04',
    discProfile: 'S'
  },
  {
    id: 8,
    title: 'Business Analyst',
    company: 'ConsultPro',
    location: 'São Paulo, SP',
    country: 'BR',
    description: 'Analista de negócios com foco em detalhes e conformidade. Perfil C (Conformidade) procurado.',
    url: 'https://www.indeed.com/jobs?q=business%20analyst',
    source: 'Indeed',
    type: 'Remoto',
    salary: 'R$ 10.000 - R$ 15.000',
    posted_at: '2025-12-03',
    discProfile: 'C'
  },
  {
    id: 9,
    title: 'Python Developer',
    company: 'TechStart',
    location: 'Remoto',
    country: 'BR',
    description: 'Desenvolvedor Python para projeto inovador. Oportunidade remota com bom salário.',
    url: 'https://www.linkedin.com/jobs/search/?keywords=python%20developer',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: 'R$ 8.000 - R$ 13.000',
    posted_at: '2025-12-02',
    discProfile: 'C'
  },
  {
    id: 10,
    title: 'Sales Manager',
    company: 'SalesForce',
    location: 'São Paulo, SP',
    country: 'BR',
    description: 'Gerente de vendas para liderar time agressivo. Perfil D (Dominância) essencial.',
    url: 'https://www.indeed.com/jobs?q=sales%20manager',
    source: 'Indeed',
    type: 'Presencial',
    salary: 'R$ 12.000 - R$ 20.000',
    posted_at: '2025-12-01',
    discProfile: 'D'
  }
];

const countries: Record<string, string> = {
  'BR': 'Brasil',
  'US': 'Estados Unidos',
  'CA': 'Canadá',
  'UK': 'Reino Unido',
  'DE': 'Alemanha',
  'FR': 'França',
  'ES': 'Espanha',
  'PT': 'Portugal',
  'MX': 'México',
  'AR': 'Argentina'
};

const discKeywords: Record<string, string[]> = {
  'D': ['Director', 'Manager', 'Leader', 'Executive'],
  'I': ['Creative', 'Marketing', 'Sales', 'Communication'],
  'S': ['Support', 'Customer', 'HR', 'Service'],
  'C': ['Analyst', 'Developer', 'Data', 'Engineer']
};

export default function JobSearch() {
  const [searchInput, setSearchInput] = useState('');
  const [selectedDISC, setSelectedDISC] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Filtrar vagas baseado nos critérios
  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      // Filtro por país
      if (selectedCountry && job.country !== selectedCountry) {
        return false;
      }

      // Filtro por tipo
      if (selectedType && job.type !== selectedType) {
        return false;
      }

      // Filtro por DISC
      if (selectedDISC && job.discProfile !== selectedDISC) {
        return false;
      }

      // Filtro por busca de texto
      if (searchInput.trim()) {
        const searchLower = searchInput.toLowerCase();
        return (
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  }, [searchInput, selectedDISC, selectedCountry, selectedType]);

  const handleDiscSearch = (disc: string) => {
    setSelectedDISC(selectedDISC === disc ? '' : disc);
  };

  // Cores para cada fonte
  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      'LinkedIn': 'bg-blue-100 text-blue-800',
      'Indeed': 'bg-orange-100 text-orange-800',
      'GitHub': 'bg-gray-100 text-gray-800',
    };
    return colors[source] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-teal-900 mb-2">🔍 Buscar Vagas</h1>
          <p className="text-gray-600">Encontre oportunidades de emprego alinhadas com seu perfil DISC</p>
        </div>

        {/* Filtros */}
        <Card className="p-6 mb-8 bg-white shadow-lg">
          <div className="space-y-4">
            {/* Busca por profissão */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🔎 Buscar por Profissão
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Ex: Developer, Manager, Designer..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Seleção DISC */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📊 Ou selecione seu perfil DISC
              </label>
              <div className="grid grid-cols-4 gap-2">
                {Object.keys(discKeywords).map((disc) => (
                  <Button
                    key={disc}
                    onClick={() => handleDiscSearch(disc)}
                    className={`${
                      selectedDISC === disc
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {disc === 'D' && '🦁 Dominância'}
                    {disc === 'I' && '🦜 Influência'}
                    {disc === 'S' && '🐢 Estabilidade'}
                    {disc === 'C' && '🦅 Conformidade'}
                  </Button>
                ))}
              </div>
            </div>

            {/* Filtros adicionais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* País */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  🌍 País
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Todos os países</option>
                  {Object.entries(countries).map(([code, name]) => (
                    <option key={code} value={code}>{name}</option>
                  ))}
                </select>
              </div>

              {/* Tipo */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  💼 Tipo de Trabalho
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Todos</option>
                  <option value="Remoto">🏠 Remoto</option>
                  <option value="Presencial">🏢 Presencial</option>
                  <option value="Híbrido">🔄 Híbrido</option>
                </select>
              </div>

              {/* Info */}
              <div className="flex items-end">
                <div className="w-full p-3 bg-teal-50 rounded-lg border border-teal-200">
                  <p className="text-sm text-teal-900 font-semibold">
                    ✨ {filteredJobs.length} vaga{filteredJobs.length !== 1 ? 's' : ''} encontrada{filteredJobs.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Resultados */}
        <div>
          <div className="grid gap-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card key={job.id} className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                        <span className="px-2 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-bold">
                          {job.discProfile}
                        </span>
                      </div>
                      <div className="flex gap-4 text-sm text-gray-600 mb-3 flex-wrap">
                        <div className="flex items-center gap-1">
                          <Building2 size={16} />
                          {job.company}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase size={16} />
                          {job.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign size={16} />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getSourceColor(job.source)}`}>
                        {job.source}
                      </span>
                    </div>
                  </div>

                  {/* Descrição */}
                  <p className="text-gray-700 mb-4">
                    {job.description}
                  </p>

                  {/* Link para candidatar */}
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    <ExternalLink size={16} />
                    Candidatar em {job.source}
                  </a>

                  {/* Seção de Comentários */}
                  <JobComments jobId={job.id} jobTitle={job.title} />
                </Card>
              ))
            ) : (
              <Card className="p-8 bg-white shadow-md text-center">
                <p className="text-xl text-gray-600 mb-2">😕 Nenhuma vaga encontrada</p>
                <p className="text-gray-500">Tente ajustar seus filtros de busca</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
