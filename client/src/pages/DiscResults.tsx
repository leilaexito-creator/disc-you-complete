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
}

export default function DiscResults() {
  const [location, navigate] = useLocation();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const storedResults = localStorage.getItem('discTestResults');
    if (storedResults) {
      const results = JSON.parse(storedResults);
      const scores = results.scores;
      
      const profilesData: Profile[] = [
        {
          letter: 'D',
          name: 'Dominância',
          score: scores.D || 0,
          description: 'Você é direto, decidido e focado em resultados. Gosta de desafios e competição.',
          strengths: ['Liderança', 'Decisão', 'Competitividade', 'Foco em resultados'],
          challenges: ['Impaciência', 'Agressividade', 'Dificuldade em ouvir', 'Rigidez'],
          color: '#FF6B6B'
        },
        {
          letter: 'I',
          name: 'Influência',
          score: scores.I || 0,
          description: 'Você é comunicativo, entusiasmado e gosta de estar cercado de pessoas.',
          strengths: ['Comunicação', 'Entusiasmo', 'Criatividade', 'Carisma', 'Otimismo'],
          challenges: ['Impulsividade', 'Falta de foco', 'Dificuldade com detalhes', 'Superficialidade'],
          color: '#FFA500'
        },
        {
          letter: 'S',
          name: 'Estabilidade',
          score: scores.S || 0,
          description: 'Você é paciente, confiável e valoriza a harmonia e a estabilidade.',
          strengths: ['Paciência', 'Confiabilidade', 'Harmonia', 'Lealdade', 'Empatia'],
          challenges: ['Resistência à mudança', 'Passividade', 'Dificuldade em tomar decisões', 'Falta de iniciativa'],
          color: '#4ECDC4'
        },
        {
          letter: 'C',
          name: 'Conformidade',
          score: scores.C || 0,
          description: 'Você é cuidadoso, preciso e valoriza a qualidade e a excelência.',
          strengths: ['Atenção aos detalhes', 'Qualidade', 'Análise', 'Precisão', 'Organização'],
          challenges: ['Perfeccionismo', 'Crítica excessiva', 'Rigidez', 'Dificuldade em delegar'],
          color: '#45B7D1'
        }
      ];
      
      setProfiles(profilesData);
    }
  }, []);

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('https://5003-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer/api/generate-pdf-complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: 'Usuário DISC',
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

      // Criar URL e fazer download
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `DISC-Report-${new Date().getTime()}.pdf`;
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-900 mb-2">Seu Perfil DISC</h1>
          <p className="text-teal-700">Conheça seus traços de personalidade</p>
        </div>

        {/* Primary Profile */}
        {primaryProfile && (
          <div className="bg-white rounded-lg border-2 border-teal-200 p-8 mb-8 shadow-lg">
            <h2 className="text-2xl font-bold text-teal-900 mb-4">
              Seu Perfil Primário: <span style={{ color: primaryProfile.color }}>{primaryProfile.letter}</span>
            </h2>
            <h3 className="text-xl font-semibold text-teal-800 mb-4">{primaryProfile.name}</h3>
            <p className="text-gray-700 mb-6">{primaryProfile.description}</p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold text-teal-900 mb-3">Pontos Fortes:</h4>
                <ul className="space-y-2">
                  {primaryProfile.strengths.map((strength, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-teal-900 mb-3">Desafios:</h4>
                <ul className="space-y-2">
                  {primaryProfile.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Gráfico de Radar - Compacto */}
            <div className="mb-6 bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-lg border border-teal-200">
              <h4 className="text-lg font-semibold text-teal-900 mb-4 text-center">Seu Perfil em Radar</h4>
              <div style={{ height: '280px' }}>
                <DiscRadarChart 
                  d={profiles.find(p => p.letter === 'D')?.score || 0}
                  i={profiles.find(p => p.letter === 'I')?.score || 0}
                  s={profiles.find(p => p.letter === 'S')?.score || 0}
                  c={profiles.find(p => p.letter === 'C')?.score || 0}
                />
              </div>
            </div>

            {/* Botão Baixar PDF - Destaque */}
            <div className="mb-6">
              <Button 
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 text-lg font-semibold rounded-lg shadow-md"
                onClick={handleDownloadPDF}
                disabled={isDownloading}
              >
                📥 {isDownloading ? 'Gerando Relatório...' : 'Baixar Relatório Completo'}
              </Button>
            </div>

            {/* Gráfico de barras - Compacto */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h4 className="text-sm font-semibold text-teal-900 mb-4">Scores Detalhados</h4>
              {profiles.map(profile => (
                <div key={profile.letter} className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-gray-700 text-sm">{profile.letter} - {profile.name}</span>
                    <span className="text-teal-600 font-bold text-sm">{profile.score}/25</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      style={{ 
                        width: `${(profile.score / 25) * 100}%`,
                        backgroundColor: profile.color
                      }}
                      className="h-full rounded-full transition-all"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Análise Detalhada por Etapa */}
        <div className="bg-white rounded-lg border-2 border-teal-200 p-8 mb-8 shadow-lg">
          <h2 className="text-2xl font-bold text-teal-900 mb-6">📊 Análise Detalhada por Etapa</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Natural */}
            <div className="border-l-4 border-teal-600 pl-4">
              <h3 className="text-lg font-bold text-teal-900 mb-2">🌱 Como Você É (Natural)</h3>
              <p className="text-gray-700 text-sm mb-3">
                Esta etapa revela seu comportamento natural, sem filtros ou adaptações. É como você realmente é quando não está tentando se adequar a expectativas externas.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Seu verdadeiro padrão de comportamento</li>
                <li>✓ Preferências naturais de interação</li>
                <li>✓ Motivações intrínsecas</li>
                <li>✓ Reações espontâneas em situações</li>
              </ul>
            </div>

            {/* Adaptado */}
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-bold text-orange-600 mb-2">💼 Como Você Age no Trabalho (Adaptado)</h3>
              <p className="text-gray-700 text-sm mb-3">
                Mostra como você se comporta no ambiente profissional. Pode ser diferente de seu comportamento natural, refletindo adaptações às demandas do trabalho.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Comportamento profissional</li>
                <li>✓ Adaptações ao ambiente corporativo</li>
                <li>✓ Estilo de liderança e colaboração</li>
                <li>✓ Resposta a pressão e prazos</li>
              </ul>
            </div>

            {/* Valores */}
            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="text-lg font-bold text-cyan-600 mb-2">🎯 O Que Importa para Você (Valores)</h3>
              <p className="text-gray-700 text-sm mb-3">
                Reflete o que você realmente valoriza na vida. Seus princípios, prioridades e aquilo que te motiva profundamente.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Valores fundamentais</li>
                <li>✓ Prioridades de vida</li>
                <li>✓ O que te motiva intrinsecamente</li>
                <li>✓ Equilíbrio entre carreira e vida pessoal</li>
              </ul>
            </div>

            {/* Psicológico */}
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-lg font-bold text-purple-600 mb-2">🧠 Como Você Pensa (Psicológico)</h3>
              <p className="text-gray-700 text-sm mb-3">
                Revela seu processo de pensamento, como você processa informações e toma decisões. Seu padrão cognitivo e estilo de aprendizado.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Estilo de pensamento</li>
                <li>✓ Processo de tomada de decisão</li>
                <li>✓ Forma de processar informações</li>
                <li>✓ Padrões de aprendizado</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Other Profiles */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {profiles.filter(p => p.letter !== primaryProfile?.letter).map(profile => (
            <div key={profile.letter} className="bg-white rounded-lg border-2 p-6 shadow-md" style={{ borderColor: profile.color + '40' }}>
              <h3 className="text-lg font-bold mb-2" style={{ color: profile.color }}>
                {profile.letter} - {profile.name}
              </h3>
              <p className="text-sm text-gray-600 mb-3">Pontuação: {profile.score}/25</p>
              <p className="text-gray-700 text-sm mb-4">{profile.description}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  style={{ 
                    width: `${(profile.score / 25) * 100}%`,
                    backgroundColor: profile.color
                  }}
                  className="h-full rounded-full"
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/professions">
            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg">
              Ver Profissões
            </Button>
          </a>
          <a href="/jobs">
            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg">
              Buscar Vagas
            </Button>
          </a>
          <a href="/coaching">
            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg">
              Mentoria
            </Button>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 text-gray-600 text-sm">
        <p>© 2025 DISC+ YOU - Plataforma de Avaliação de Personalidade e Orientação de Carreira</p>
      </div>
    </div>
  );
}
