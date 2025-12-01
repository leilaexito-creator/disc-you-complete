import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, MapPin, Building2, Briefcase } from 'lucide-react';

interface Job {
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  source: string;
  type: string;
  posted_at: string;
}

export default function JobSearch() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [selectedDISC, setSelectedDISC] = useState<string>('');
  const [selectedCountry, setSelectedCountry] = useState('us');
  const [selectedType, setSelectedType] = useState('');
  const [countries, setCountries] = useState<Record<string, string>>({});
  const [discKeywords, setDiscKeywords] = useState<Record<string, string[]>>({});

  // Carregar países e palavras-chave DISC
  useEffect(() => {
    const loadData = async () => {
      try {
        const apiUrl = 'https://5001-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer';
        const [countriesRes, discRes] = await Promise.all([
          fetch(`${apiUrl}/api/jobs/countries`),
          fetch(`${apiUrl}/api/jobs/disc-keywords`)
        ]);

        if (countriesRes.ok) {
          const data = await countriesRes.json();
          setCountries(data.countries);
        }

        if (discRes.ok) {
          const data = await discRes.json();
          setDiscKeywords(data.keywords);
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      }
    };

    loadData();
  }, []);

  // Buscar vagas
  const handleSearch = async () => {
    if (!searchInput.trim() && !selectedDISC) {
      alert('Digite uma profissão ou selecione um perfil DISC');
      return;
    }

    setLoading(true);

    try {
      const apiUrl = 'https://5001-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer';
      const response = await fetch(`${apiUrl}/api/jobs/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          keywords: searchInput || (selectedDISC ? discKeywords[selectedDISC]?.join(' ') : ''),
          disc_type: selectedDISC,
          country: selectedCountry,
          job_type: selectedType,
        })
      });

      const data = await response.json();

      if (data.sucesso) {
        setJobs(data.vagas);
      } else {
        alert('Erro ao buscar vagas: ' + data.erro);
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao conectar ao servidor de vagas');
    } finally {
      setLoading(false);
    }
  };

  // Buscar por DISC
  const handleDiscSearch = async (disc: string) => {
    setSelectedDISC(disc);
    setLoading(true);

    try {
      const apiUrl = 'https://5001-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer';
      const response = await fetch(`${apiUrl}/api/jobs/by-disc/${disc}`);
      const data = await response.json();

      if (data.sucesso) {
        setJobs(data.vagas);
      }
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cores para cada fonte
  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      'Arbeitnow': 'bg-blue-100 text-blue-800',
      'RemoteOK': 'bg-green-100 text-green-800',
      'GitHub Jobs': 'bg-gray-100 text-gray-800',
      'JustJoinIt': 'bg-purple-100 text-purple-800',
    };
    return colors[source] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-teal-900 mb-2">🔍 Buscar Vagas</h1>
          <p className="text-gray-600">Encontre oportunidades de emprego no mundo inteiro</p>
        </div>

        {/* Filtros */}
        <Card className="p-6 mb-8 bg-white shadow-lg">
          <div className="space-y-4">
            {/* Busca por profissão */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Buscar por Profissão
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Ex: Python Developer, Product Manager..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Button
                  onClick={handleSearch}
                  disabled={loading}
                  className="bg-teal-600 hover:bg-teal-700 text-white"
                >
                  {loading ? '⏳ Buscando...' : '🔍 Buscar'}
                </Button>
              </div>
            </div>

            {/* Filtros DISC */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ou selecione seu perfil DISC
              </label>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(discKeywords).map(([disc]) => (
                  <Button
                    key={disc}
                    onClick={() => handleDiscSearch(disc)}
                    className={`${
                      selectedDISC === disc
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {disc}
                  </Button>
                ))}
              </div>
            </div>

            {/* Filtros adicionais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* País */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  País
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {Object.entries(countries).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tipo */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tipo
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Todos</option>
                  <option value="remoto">Remoto</option>
                  <option value="presencial">Presencial</option>
                </select>
              </div>

              {/* Botão de busca com filtros */}
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  disabled={loading}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                >
                  {loading ? '⏳ Aplicando...' : '🔍 Aplicar Filtros'}
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Resultados */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {jobs.length > 0 ? `${jobs.length} Vagas Encontradas` : 'Nenhuma vaga encontrada'}
          </h2>

          <div className="grid gap-4">
            {jobs.map((job, index) => (
              <Card key={index} className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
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
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getSourceColor(job.source)}`}>
                      {job.source}
                    </span>
                  </div>
                </div>

                {/* Descrição */}
                <p className="text-gray-700 mb-4 line-clamp-2">
                  {job.description.replace(/<[^>]*>/g, '').substring(0, 200)}...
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

                {/* Data de publicação */}
                {job.posted_at && (
                  <p className="text-xs text-gray-500 mt-4">
                    Publicado: {new Date(job.posted_at).toLocaleDateString('pt-BR')}
                  </p>
                )}
              </Card>
            ))}
          </div>

          {jobs.length === 0 && !loading && (
            <Card className="p-12 text-center bg-white">
              <p className="text-gray-500 text-lg">
                Nenhuma vaga encontrada. Tente buscar com outros termos ou filtros.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
