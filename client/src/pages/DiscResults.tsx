import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import DiscRadarChart from '@/components/DiscRadarChart';

interface Profile {
  letter: string;
  name: string;
  score: number;
  description: string;
  strengths: string[];
  challenges: string[];
  color: string;
  icon: string;
}

interface PsychologicalProfile {
  type: string;
  dimensions: {
    EI: string;
    SN: string;
    TF: string;
    JP: string;
  };
  description: string;
  strengths: string[];
  careers: string[];
}

export default function DiscResults() {
  const [location, navigate] = useLocation();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [psychProfile, setPsychProfile] = useState<PsychologicalProfile | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const storedResults = localStorage.getItem('discTestResults');
    if (storedResults) {
      const results = JSON.parse(storedResults);
      setUserName(results.formData?.name || 'Usuário');
      
      const scores = results.scores;
      if (!scores || !scores.D) {
        navigate('/test');
        return;
      }
      
      const profilesData: Profile[] = [
        {
          letter: 'D',
          name: 'Dominância',
          score: scores.D || 0,
          description: 'Você é direto, decidido e focado em resultados. Gosta de desafios e competição.',
          strengths: ['Liderança', 'Decisão', 'Competitividade', 'Foco em resultados', 'Coragem'],
          challenges: ['Impaciência', 'Agressividade', 'Dificuldade em ouvir', 'Rigidez', 'Falta de empatia'],
          color: '#FF6B6B',
          icon: '🦁'
        },
        {
          letter: 'I',
          name: 'Influência',
          score: scores.I || 0,
          description: 'Você é comunicativo, entusiasmado e gosta de estar cercado de pessoas.',
          strengths: ['Comunicação', 'Entusiasmo', 'Criatividade', 'Carisma', 'Otimismo', 'Persuasão'],
          challenges: ['Impulsividade', 'Falta de foco', 'Dificuldade com detalhes', 'Superficialidade', 'Desorganização'],
          color: '#FFA500',
          icon: '🦜'
        },
        {
          letter: 'S',
          name: 'Estabilidade',
          score: scores.S || 0,
          description: 'Você é paciente, confiável e valoriza a harmonia e a estabilidade.',
          strengths: ['Paciência', 'Confiabilidade', 'Harmonia', 'Lealdade', 'Empatia', 'Estabilidade'],
          challenges: ['Resistência à mudança', 'Passividade', 'Dificuldade em tomar decisões', 'Falta de iniciativa', 'Medo de conflito'],
          color: '#4ECDC4',
          icon: '🐢'
        },
        {
          letter: 'C',
          name: 'Conformidade',
          score: scores.C || 0,
          description: 'Você é cuidadoso, preciso e valoriza a qualidade e a excelência.',
          strengths: ['Atenção aos detalhes', 'Qualidade', 'Análise', 'Precisão', 'Organização', 'Confiabilidade'],
          challenges: ['Perfeccionismo', 'Crítica excessiva', 'Rigidez', 'Dificuldade em delegar', 'Análise paralisante'],
          color: '#45B7D1',
          icon: '🦉'
        }
      ];
      
      setProfiles(profilesData);
      
      // Configurar perfil psicológico
      const psychTypes = results.psychologicalTypes;
      if (psychTypes) {
        const typeCode = `${psychTypes.EI}${psychTypes.SN}${psychTypes.TF}${psychTypes.JP}`;
        setPsychProfile({
          type: typeCode,
          dimensions: psychTypes,
          description: getTypeDescription(typeCode),
          strengths: getTypeStrengths(typeCode),
          careers: getTypeCareers(typeCode)
        });
      }
    } else {
      navigate('/test');
    }
  }, [navigate]);

  const getTypeDescription = (type: string): string => {
    const descriptions: Record<string, string> = {
      'ESTJ': 'Você é um executivo natural - organizado, lógico e orientado para resultados. Excelente em liderar equipes e implementar sistemas.',
      'ESTP': 'Você é um empreendedor dinâmico - prático, adaptável e sempre pronto para ação. Adora desafios e novas experiências.',
      'ESFJ': 'Você é um provedor compassivo - atencioso, leal e focado no bem-estar dos outros. Excelente em criar harmonia.',
      'ESFP': 'Você é um animador entusiasmado - espontâneo, amigável e sempre animado. Traz alegria para qualquer ambiente.',
      'ISTJ': 'Você é um logístico confiável - responsável, prático e dedicado. Excelente em executar planos com precisão.',
      'ISTP': 'Você é um virtuoso analítico - independente, prático e focado em entender como as coisas funcionam.',
      'ISFJ': 'Você é um defensor dedicado - protetor, leal e atencioso. Excelente em apoiar e cuidar dos outros.',
      'ISFP': 'Você é um aventureiro sensível - artístico, flexível e focado em viver de acordo com seus valores.',
      'ENTJ': 'Você é um comandante estratégico - visão clara, determinado e excelente em planejamento de longo prazo.',
      'ENTP': 'Você é um inovador criativo - curioso, engenhoso e sempre buscando novas ideias e possibilidades.',
      'ENFJ': 'Você é um protagonista carismático - inspirador, empático e excelente em motivar outros.',
      'ENFP': 'Você é um ativista entusiasmado - criativo, espontâneo e sempre buscando novas experiências e conexões.',
      'INTJ': 'Você é um arquiteto visionário - independente, estratégico e focado em implementar suas ideias.',
      'INTP': 'Você é um lógico analítico - curioso, independente e focado em entender sistemas complexos.',
      'INFJ': 'Você é um conselheiro intuitivo - empático, insightful e focado em ajudar outros a crescer.',
      'INFP': 'Você é um mediador idealista - autêntico, criativo e focado em viver de acordo com seus valores profundos.'
    };
    return descriptions[type] || 'Seu tipo psicológico único oferece uma perspectiva valiosa.';
  };

  const getTypeStrengths = (type: string): string[] => {
    const strengthsMap: Record<string, string[]> = {
      'ESTJ': ['Liderança', 'Organização', 'Eficiência', 'Responsabilidade'],
      'ESTP': ['Adaptabilidade', 'Pragmatismo', 'Coragem', 'Ação rápida'],
      'ESFJ': ['Empatia', 'Lealdade', 'Organização', 'Dedicação'],
      'ESFP': ['Espontaneidade', 'Entusiasmo', 'Amabilidade', 'Flexibilidade'],
      'ISTJ': ['Confiabilidade', 'Atenção aos detalhes', 'Responsabilidade', 'Foco'],
      'ISTP': ['Análise', 'Independência', 'Praticidade', 'Objetividade'],
      'ISFJ': ['Lealdade', 'Atenção aos detalhes', 'Dedicação', 'Sensibilidade'],
      'ISFP': ['Autenticidade', 'Sensibilidade', 'Flexibilidade', 'Criatividade'],
      'ENTJ': ['Visão estratégica', 'Liderança', 'Determinação', 'Eficiência'],
      'ENTP': ['Criatividade', 'Inovação', 'Flexibilidade', 'Inteligência'],
      'ENFJ': ['Carisma', 'Empatia', 'Inspiração', 'Liderança'],
      'ENFP': ['Criatividade', 'Entusiasmo', 'Empatia', 'Espontaneidade'],
      'INTJ': ['Estratégia', 'Independência', 'Visão', 'Determinação'],
      'INTP': ['Análise', 'Criatividade', 'Independência', 'Lógica'],
      'INFJ': ['Empatia', 'Intuição', 'Inspiração', 'Dedicação'],
      'INFP': ['Autenticidade', 'Criatividade', 'Empatia', 'Idealismo']
    };
    return strengthsMap[type] || ['Perspectiva única', 'Criatividade', 'Autenticidade'];
  };

  const getTypeCareers = (type: string): string[] => {
    const careersMap: Record<string, string[]> = {
      'ESTJ': ['Gerente Executivo', 'Administrador', 'Oficial Militar', 'Auditor'],
      'ESTP': ['Empreendedor', 'Vendedor', 'Piloto', 'Detetive'],
      'ESFJ': ['Gerente de RH', 'Enfermeiro', 'Professor', 'Assistente Social'],
      'ESFP': ['Ator', 'Vendedor', 'Animador', 'Promotor de Eventos'],
      'ISTJ': ['Contador', 'Engenheiro', 'Bibliotecário', 'Técnico'],
      'ISTP': ['Mecânico', 'Engenheiro', 'Cirurgião', 'Investigador'],
      'ISFJ': ['Enfermeiro', 'Secretário', 'Assistente Social', 'Professor'],
      'ISFP': ['Artista', 'Designer', 'Músico', 'Terapeuta'],
      'ENTJ': ['CEO', 'Estrategista', 'Advogado', 'Diretor'],
      'ENTP': ['Inovador', 'Consultor', 'Pesquisador', 'Empreendedor'],
      'ENFJ': ['Coach', 'Treinador', 'Psicólogo', 'Líder Comunitário'],
      'ENFP': ['Criativo', 'Jornalista', 'Professor', 'Consultor'],
      'INTJ': ['Estrategista', 'Cientista', 'Arquiteto', 'Pesquisador'],
      'INTP': ['Cientista', 'Programador', 'Pesquisador', 'Professor'],
      'INFJ': ['Psicólogo', 'Conselheiro', 'Escritor', 'Terapeuta'],
      'INFP': ['Escritor', 'Artista', 'Psicólogo', 'Consultor']
    };
    return careersMap[type] || ['Profissional Criativo', 'Consultor', 'Pesquisador'];
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('https://5003-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer/api/generate-pdf-complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: userName,
          d: profiles.find(p => p.letter === 'D')?.score || 0,
          i: profiles.find(p => p.letter === 'I')?.score || 0,
          s: profiles.find(p => p.letter === 'S')?.score || 0,
          c: profiles.find(p => p.letter === 'C')?.score || 0
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      if (blob.size === 0) {
        throw new Error('PDF vazio recebido');
      }

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `DISC-Report-${userName}-${new Date().getTime()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao baixar PDF:', error);
      alert(`Erro ao gerar PDF: ${error}`);
    } finally {
      setIsDownloading(false);
    }
  };

  const primaryProfile = profiles.reduce((prev, current) => 
    (prev.score > current.score) ? prev : current
  , profiles[0]);

  if (!primaryProfile) {
    return <div className="min-h-screen flex items-center justify-center">Carregando resultados...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Encantador */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">{primaryProfile.icon}</div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Olá, {userName}!
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Você é um <span className="font-bold" style={{ color: primaryProfile.color }}>
              {primaryProfile.letter} - {primaryProfile.name}
            </span>
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {primaryProfile.description}
          </p>
        </div>

        {/* Seção Principal - Perfil DISC */}
        <div className="bg-white rounded-2xl border-2 border-blue-200 p-8 mb-8 shadow-xl">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">🎯 Seu Perfil DISC Detalhado</h2>
          
          {/* Gráfico Radar */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-xl border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 text-center">Seu Perfil em Radar</h3>
              <div style={{ height: '300px' }}>
                <DiscRadarChart 
                  d={profiles.find(p => p.letter === 'D')?.score || 0}
                  i={profiles.find(p => p.letter === 'I')?.score || 0}
                  s={profiles.find(p => p.letter === 'S')?.score || 0}
                  c={profiles.find(p => p.letter === 'C')?.score || 0}
                />
              </div>
            </div>

            {/* Análise Textual */}
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-blue-900 mb-3">💪 Seus Pontos Fortes:</h4>
                <div className="space-y-2">
                  {primaryProfile.strengths.map((strength, idx) => (
                    <div key={idx} className="flex items-center p-2 bg-blue-50 rounded-lg">
                      <span className="text-xl mr-3">✨</span>
                      <span className="text-gray-700 font-medium">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-orange-600 mb-3">🎯 Áreas de Desenvolvimento:</h4>
                <div className="space-y-2">
                  {primaryProfile.challenges.slice(0, 3).map((challenge, idx) => (
                    <div key={idx} className="flex items-center p-2 bg-orange-50 rounded-lg">
                      <span className="text-xl mr-3">📈</span>
                      <span className="text-gray-700 font-medium">{challenge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Scores Detalhados */}
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-xl border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">📊 Análise de Scores</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {profiles.map(profile => (
                <div key={profile.letter} className="bg-white p-4 rounded-lg border-2" style={{ borderColor: profile.color + '40' }}>
                  <div className="text-3xl font-bold mb-2" style={{ color: profile.color }}>
                    {profile.letter}
                  </div>
                  <div className="text-sm font-semibold text-gray-600 mb-2">{profile.name}</div>
                  <div className="text-2xl font-bold text-gray-800 mb-3">{profile.score}/10</div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      style={{ 
                        width: `${(profile.score / 10) * 100}%`,
                        backgroundColor: profile.color
                      }}
                      className="h-full rounded-full transition-all"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Seção Tipos Psicológicos */}
        {psychProfile && (
          <div className="bg-white rounded-2xl border-2 border-purple-200 p-8 mb-8 shadow-xl">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">🧠 Seu Tipo Psicológico (MBTI)</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-6 rounded-xl mb-4">
                  <div className="text-5xl font-bold text-purple-900 mb-2">{psychProfile.type}</div>
                  <p className="text-purple-700 font-semibold">Seu Tipo Psicológico Único</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-bold text-blue-600 mr-3">E/I:</span>
                    <span className="text-gray-700">{psychProfile.dimensions.EI === 'E' ? 'Extrovertido' : 'Introvertido'}</span>
                  </div>
                  <div className="flex items-center p-3 bg-green-50 rounded-lg">
                    <span className="font-bold text-green-600 mr-3">S/N:</span>
                    <span className="text-gray-700">{psychProfile.dimensions.SN === 'S' ? 'Sensitivo' : 'Intuitivo'}</span>
                  </div>
                  <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
                    <span className="font-bold text-yellow-600 mr-3">T/F:</span>
                    <span className="text-gray-700">{psychProfile.dimensions.TF === 'T' ? 'Pensamento' : 'Sentimento'}</span>
                  </div>
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-bold text-red-600 mr-3">J/P:</span>
                    <span className="text-gray-700">{psychProfile.dimensions.JP === 'J' ? 'Julgamento' : 'Percepção'}</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-purple-900 mb-3">📖 Sua Essência:</h4>
                  <p className="text-gray-700 leading-relaxed">{psychProfile.description}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-purple-900 mb-3">💼 Carreiras Ideais:</h4>
                  <div className="space-y-2">
                    {psychProfile.careers.map((career, idx) => (
                      <div key={idx} className="flex items-center p-2 bg-purple-50 rounded-lg">
                        <span className="text-xl mr-2">🎯</span>
                        <span className="text-gray-700">{career}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recomendações Personalizadas */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-8 mb-8 shadow-xl">
          <h2 className="text-3xl font-bold text-amber-900 mb-6">💡 Recomendações Personalizadas</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border-l-4 border-l-blue-600">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">🚀 Desenvolvimento Profissional</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Invista em habilidades de liderança e comunicação</li>
                <li>✓ Busque desafios que alinhem com seu perfil</li>
                <li>✓ Desenvolva empatia e escuta ativa</li>
                <li>✓ Trabalhe em equipes diversas</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border-l-4 border-l-green-600">
              <h3 className="text-lg font-semibold text-green-900 mb-3">🎯 Crescimento Pessoal</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Pratique mindfulness e reflexão</li>
                <li>✓ Busque feedback regularmente</li>
                <li>✓ Invista em relacionamentos significativos</li>
                <li>✓ Mantenha-se aberto a novas perspectivas</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border-l-4 border-l-purple-600">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">💼 Ambiente Ideal</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Procure organizações que valorizem seu estilo</li>
                <li>✓ Trabalhe com pessoas complementares</li>
                <li>✓ Busque autonomia e responsabilidade</li>
                <li>✓ Cultive um ambiente de confiança</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border-l-4 border-l-pink-600">
              <h3 className="text-lg font-semibold text-pink-900 mb-3">🌟 Próximos Passos</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Explore profissões recomendadas</li>
                <li>✓ Busque mentoria e coaching</li>
                <li>✓ Participe de comunidades de interesse</li>
                <li>✓ Acompanhe seu desenvolvimento</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Botão Download PDF */}
        <div className="mb-8">
          <Button 
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg"
            onClick={handleDownloadPDF}
            disabled={isDownloading}
          >
            📥 {isDownloading ? 'Gerando Relatório Completo...' : 'Baixar Relatório Completo em PDF'}
          </Button>
        </div>

        {/* Ações Finais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/professions">
            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg rounded-xl">
              🎯 Ver Profissões
            </Button>
          </a>
          <a href="/jobs">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg rounded-xl">
              💼 Buscar Vagas
            </Button>
          </a>
          <a href="/coaching">
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg rounded-xl">
              🤖 Mentoria IA
            </Button>
          </a>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600 text-sm">
          <p>© 2025 DISC+ YOU - Plataforma de Avaliação de Personalidade e Orientação de Carreira</p>
          <p className="mt-2">Desenvolvido com ❤️ para ajudar você a descobrir seu melhor potencial</p>
        </div>
      </div>
    </div>
  );
}
