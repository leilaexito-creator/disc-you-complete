import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Building2, MapPin, Briefcase, ExternalLink, DollarSign, Globe, Loader } from 'lucide-react';
import JobComments from '@/components/JobComments';
import { getAllJobs, getCountries, getCurrencies, getExperienceLevels, AggregatedJob } from '@/lib/jobAggregator';

export default function JobSearch() {
  const [searchInput, setSearchInput] = useState('');
  const [selectedDISC, setSelectedDISC] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [jobs, setJobs] = useState<AggregatedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState<{ code: string; name: string }[]>([]);
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [levels, setLevels] = useState<string[]>([]);

  // Carregar dados iniciais
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [allJobs, countriesData, currenciesData, levelsData] = await Promise.all([
          getAllJobs(),
          getCountries(),
          getCurrencies(),
          getExperienceLevels()
        ]);

        setJobs(allJobs);
        setCountries(countriesData);
        setCurrencies(currenciesData);
        setLevels(levelsData);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Filtrar vagas baseado nos critérios
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Filtro por país
      if (selectedCountry && job.countryCode !== selectedCountry) {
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

      // Filtro por nível
      if (selectedLevel && job.level !== selectedLevel) {
        return false;
      }

      // Filtro por moeda
      if (selectedCurrency && job.currency !== selectedCurrency) {
        return false;
      }

      // Filtro por busca de texto
      if (searchInput.trim()) {
        const searchLower = searchInput.toLowerCase();
        return (
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower) ||
          job.skills.some(s => s.toLowerCase().includes(searchLower))
        );
      }

      return true;
    });
  }, [searchInput, selectedDISC, selectedCountry, selectedType, selectedLevel, selectedCurrency, jobs]);

  const handleDiscSearch = (disc: string) => {
    setSelectedDISC(selectedDISC === disc ? '' : disc);
  };

  // Cores para cada fonte
  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      'LinkedIn': 'bg-blue-100 text-blue-800',
      'Indeed': 'bg-orange-100 text-orange-800',
      'GitHub Jobs': 'bg-gray-100 text-gray-800',
      'RemoteOK': 'bg-green-100 text-green-800',
      'JustJoinIt': 'bg-purple-100 text-purple-800',
    };
    return colors[source] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4 flex items-center justify-center">
        <div className="text-center">
          <Loader size={48} className="animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-xl text-teal-900 font-semibold">Carregando vagas do mundo...</p>
          <p className="text-sm text-gray-600 mt-2">Conectando com múltiplas fontes de vagas</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Globe size={32} className="text-teal-900" />
            <h1 className="text-4xl font-bold text-teal-900">🌍 Buscar Vagas Globais</h1>
          </div>
          <p className="text-gray-600">Encontre oportunidades de emprego em {countries.length} países ao redor do mundo</p>
          <p className="text-sm text-teal-700 font-semibold mt-2">📊 Total de {jobs.length} vagas disponíveis</p>
        </div>

        {/* Filtros */}
        <Card className="p-6 mb-8 bg-white shadow-lg">
          <div className="space-y-4">
            {/* Busca por profissão */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🔎 Buscar por Profissão, Empresa ou Skill
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Ex: Developer, Python, React, Manager..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Seleção DISC */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📊 Ou selecione seu perfil DISC
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {['D', 'I', 'S', 'C'].map((disc) => (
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

            {/* Filtros adicionais - Linha 1 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                  {countries.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.name}
                    </option>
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

              {/* Nível */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📈 Nível de Experiência
                </label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Todos</option>
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* Moeda */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  💰 Moeda
                </label>
                <select
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Todas</option>
                  {currencies.map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Info */}
            <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
              <p className="text-sm text-teal-900 font-semibold">
                ✨ {filteredJobs.length} vaga{filteredJobs.length !== 1 ? 's' : ''} encontrada{filteredJobs.length !== 1 ? 's' : ''} em {countries.length} países
              </p>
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
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                        <span className="px-2 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-bold">
                          {job.discProfile}
                        </span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                          {job.level}
                        </span>
                      </div>
                      <div className="flex gap-4 text-sm text-gray-600 mb-3 flex-wrap">
                        <div className="flex items-center gap-1">
                          <Building2 size={16} />
                          {job.company}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          {job.location}, {job.country}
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

                      {/* Skills */}
                      <div className="flex gap-2 flex-wrap mb-3">
                        {job.skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">
                            {skill}
                          </span>
                        ))}
                        {job.skills.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">
                            +{job.skills.length - 3} mais
                          </span>
                        )}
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
                  <JobComments jobId={parseInt(job.id.split('_')[2])} jobTitle={job.title} />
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
