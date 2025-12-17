import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import DiscRadarChart from '@/components/DiscRadarChart';
import { generatePDF } from '@/components/PDFGenerator';

interface ResultsData {
  formData: { name: string; email: string; age: string };
  scores: { D: number; I: number; S: number; C: number };
  psychologicalTypes: { EI: string; SN: string; TF: string; JP: string };
  values: { Realização: number; Relacionamentos: number; Criatividade: number; Segurança: number };
  intelligences: Record<string, number>;
}

export default function DiscResults() {
  const [location, navigate] = useLocation();
  const [results, setResults] = useState<ResultsData | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pdfGenerated, setPdfGenerated] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('discTestResults');
    if (stored) {
      setResults(JSON.parse(stored));
    } else {
      navigate('/test');
    }
  }, [navigate]);

  if (!results) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;

  const { formData, scores, psychologicalTypes, values, intelligences } = results;

  // Dados DISC
  const discProfiles = [
    {
      letter: 'D',
      name: 'Dominância',
      score: scores.D,
      color: '#FF6B6B',
      icon: '🦁',
      description: 'Você é direto, decidido e focado em resultados.',
      strengths: ['Liderança forte', 'Tomada de decisão rápida', 'Foco em objetivos', 'Coragem', 'Iniciativa'],
      weaknesses: ['Impaciência', 'Agressividade', 'Dificuldade em ouvir', 'Falta de empatia', 'Rigidez'],
      improvements: ['Desenvolver escuta ativa', 'Praticar empatia', 'Delegar mais', 'Ser mais flexível'],
      careers: ['CEO', 'Gerente Executivo', 'Empreendedor', 'Militar', 'Vendedor Agressivo']
    },
    {
      letter: 'I',
      name: 'Influência',
      score: scores.I,
      color: '#FFA500',
      icon: '🦜',
      description: 'Você é comunicativo, entusiasmado e gosta de estar cercado de pessoas.',
      strengths: ['Comunicação excelente', 'Entusiasmo contagiante', 'Criatividade', 'Carisma', 'Otimismo'],
      weaknesses: ['Impulsividade', 'Falta de foco', 'Superficialidade', 'Desorganização', 'Falta de detalhes'],
      improvements: ['Melhorar foco e disciplina', 'Aprender a ouvir mais', 'Desenvolver atenção aos detalhes', 'Ser mais organizado'],
      careers: ['Vendedor', 'Ator', 'Apresentador', 'Coach', 'Consultor de Vendas']
    },
    {
      letter: 'S',
      name: 'Estabilidade',
      score: scores.S,
      color: '#4ECDC4',
      icon: '🐢',
      description: 'Você é paciente, confiável e valoriza a harmonia e a estabilidade.',
      strengths: ['Paciência', 'Confiabilidade', 'Harmonia', 'Lealdade', 'Empatia', 'Estabilidade'],
      weaknesses: ['Resistência à mudança', 'Passividade', 'Falta de iniciativa', 'Medo de conflito', 'Indecisão'],
      improvements: ['Abraçar mudanças', 'Tomar mais iniciativas', 'Ser mais assertivo', 'Sair da zona de conforto'],
      careers: ['Assistente Social', 'Enfermeiro', 'Professor', 'Gerente de RH', 'Conselheiro']
    },
    {
      letter: 'C',
      name: 'Conformidade',
      score: scores.C,
      color: '#45B7D1',
      icon: '🦉',
      description: 'Você é cuidadoso, preciso e valoriza a qualidade e a excelência.',
      strengths: ['Atenção aos detalhes', 'Qualidade', 'Análise profunda', 'Precisão', 'Confiabilidade'],
      weaknesses: ['Perfeccionismo', 'Crítica excessiva', 'Rigidez', 'Análise paralisante', 'Falta de flexibilidade'],
      improvements: ['Aceitar imperfeição', 'Ser menos crítico', 'Tomar decisões mais rápidas', 'Ser mais flexível'],
      careers: ['Contador', 'Engenheiro', 'Analista de Sistemas', 'Auditor', 'Pesquisador']
    }
  ];

  const primaryProfile = discProfiles.reduce((prev, current) => 
    (prev.score > current.score) ? prev : current
  );

  // Dados MBTI
  const mbtiType = `${psychologicalTypes.EI}${psychologicalTypes.SN}${psychologicalTypes.TF}${psychologicalTypes.JP}`;
  const mbtiDescriptions: Record<string, string> = {
    'ESTJ': 'Executivo - Organizado, lógico e orientado para resultados',
    'ESTP': 'Empreendedor - Prático, adaptável e sempre pronto para ação',
    'ESFJ': 'Provedor - Atencioso, leal e focado no bem-estar dos outros',
    'ESFP': 'Animador - Espontâneo, amigável e sempre animado',
    'ISTJ': 'Logístico - Responsável, prático e dedicado',
    'ISTP': 'Virtuoso - Independente, prático e focado em entender as coisas',
    'ISFJ': 'Defensor - Protetor, leal e atencioso',
    'ISFP': 'Aventureiro - Artístico, flexível e focado em valores',
    'ENTJ': 'Comandante - Visão clara, determinado e estratégico',
    'ENTP': 'Inovador - Curioso, engenhoso e sempre buscando novas ideias',
    'ENFJ': 'Protagonista - Inspirador, empático e excelente em motivar',
    'ENFP': 'Ativista - Criativo, espontâneo e sempre buscando experiências',
    'INTJ': 'Arquiteto - Independente, estratégico e focado em implementar',
    'INTP': 'Lógico - Curioso, independente e focado em sistemas complexos',
    'INFJ': 'Conselheiro - Empático, insightful e focado em ajudar',
    'INFP': 'Mediador - Autêntico, criativo e focado em valores'
  };

  // Dados de Inteligências
  const topIntelligences = Object.entries(intelligences)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([name, score]) => ({ name, score }));

  // Dados de Valores
  const topValues = Object.entries(values)
    .sort(([, a], [, b]) => b - a)
    .map(([name, score]) => ({ name, score }));

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center p-4 text-white">
            <div className="text-center">
              <div className="text-8xl mb-6">{primaryProfile.icon}</div>
              <h1 className="text-6xl font-bold mb-4">DISC+ YOU</h1>
              <h2 className="text-4xl mb-8">Relatório Completo de Avaliação Comportamental</h2>
              <p className="text-2xl mb-4">Seu Perfil: <span className="font-bold">{primaryProfile.letter} - {primaryProfile.name}</span></p>
              <p className="text-xl mb-12">Avaliação de {formData.name}</p>
              <p className="text-lg opacity-90">Uma análise profunda de seu perfil comportamental,</p>
              <p className="text-lg opacity-90">tipo psicológico, valores e inteligências múltiplas</p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-blue-900 mb-8">📊 Análise DISC Detalhada</h1>
              
              <div className="bg-white rounded-xl p-8 mb-8 shadow-lg border-l-4 border-l-blue-600">
                <h2 className="text-3xl font-bold mb-4" style={{ color: primaryProfile.color }}>
                  {primaryProfile.icon} {primaryProfile.letter} - {primaryProfile.name}
                </h2>
                <p className="text-xl text-gray-700 mb-6">{primaryProfile.description}</p>
                <p className="text-lg text-gray-600">
                  Seu score DISC: D={scores.D}, I={scores.I}, S={scores.S}, C={scores.C}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-green-700 mb-4">💪 Competências Principais</h3>
                  <ul className="space-y-3">
                    {primaryProfile.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-2xl">✨</span>
                        <span className="text-gray-700 font-medium">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">⚠️ Áreas de Desenvolvimento</h3>
                  <ul className="space-y-3">
                    {primaryProfile.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-2xl">📌</span>
                        <span className="text-gray-700 font-medium">{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">📈 Comparativo de Scores</h3>
                <div className="grid grid-cols-4 gap-4">
                  {discProfiles.map(profile => (
                    <div key={profile.letter} className="bg-white p-4 rounded-lg border-2" style={{ borderColor: profile.color + '40' }}>
                      <div className="text-3xl font-bold mb-2" style={{ color: profile.color }}>
                        {profile.letter}
                      </div>
                      <div className="text-sm font-semibold text-gray-600 mb-2">{profile.name}</div>
                      <div className="text-2xl font-bold text-gray-800 mb-3">{profile.score}/10</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          style={{ 
                            width: `${(profile.score / 10) * 100}%`,
                            backgroundColor: profile.color
                          }}
                          className="h-full rounded-full"
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-purple-900 mb-8">🧠 Seu Tipo Psicológico (MBTI)</h1>
              
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-8 mb-8 shadow-lg">
                <div className="text-6xl font-bold text-purple-900 mb-4">{mbtiType}</div>
                <p className="text-2xl text-purple-800 font-semibold mb-4">{mbtiDescriptions[mbtiType]}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">E/I: Extroversão/Introversão</h3>
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    {psychologicalTypes.EI === 'E' ? '🔴 Extrovertido' : '🔵 Introvertido'}
                  </p>
                  <p className="text-gray-600">
                    {psychologicalTypes.EI === 'E' 
                      ? 'Você se energiza com interações sociais e ambientes movimentados.'
                      : 'Você se energiza com tempo sozinho e reflexão pessoal.'}
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-green-600 mb-4">S/N: Sensação/Intuição</h3>
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    {psychologicalTypes.SN === 'S' ? '🔴 Sensitivo' : '🔵 Intuitivo'}
                  </p>
                  <p className="text-gray-600">
                    {psychologicalTypes.SN === 'S'
                      ? 'Você foca em fatos concretos e experiências práticas.'
                      : 'Você vê padrões, possibilidades e significados mais profundos.'}
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-yellow-600 mb-4">T/F: Pensamento/Sentimento</h3>
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    {psychologicalTypes.TF === 'T' ? '🔴 Pensamento' : '🔵 Sentimento'}
                  </p>
                  <p className="text-gray-600">
                    {psychologicalTypes.TF === 'T'
                      ? 'Você toma decisões baseado em lógica e análise objetiva.'
                      : 'Você toma decisões considerando valores e impacto nas pessoas.'}
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-red-600 mb-4">J/P: Julgamento/Percepção</h3>
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    {psychologicalTypes.JP === 'J' ? '🔴 Julgamento' : '🔵 Percepção'}
                  </p>
                  <p className="text-gray-600">
                    {psychologicalTypes.JP === 'J'
                      ? 'Você prefere estrutura, planejamento e decisões finais.'
                      : 'Você prefere flexibilidade, espontaneidade e manter opções abertas.'}
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-4">🎯 Características Principais</h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Como um {mbtiType}, você combina características únicas que moldam sua forma de ver o mundo,
                  tomar decisões e interagir com outras pessoas. Essa combinação de preferências psicológicas
                  influencia sua carreira, relacionamentos e desenvolvimento pessoal.
                </p>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-amber-900 mb-8">💎 Seus Valores Pessoais</h1>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {topValues.map((value, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-l-amber-600">
                    <h3 className="text-2xl font-bold text-amber-900 mb-2">{value.name}</h3>
                    <div className="text-4xl font-bold text-amber-600 mb-4">{value.score}/10</div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        style={{ width: `${(value.score / 10) * 100}%` }}
                        className="h-full bg-amber-600 rounded-full"
                      ></div>
                    </div>
                    <p className="text-gray-600 mt-4 text-sm">
                      {value.name === 'Realização' && 'Você valoriza alcançar objetivos e ter sucesso.'}
                      {value.name === 'Relacionamentos' && 'Você valoriza conexões significativas com pessoas.'}
                      {value.name === 'Criatividade' && 'Você valoriza expressão criativa e inovação.'}
                      {value.name === 'Segurança' && 'Você valoriza estabilidade e previsibilidade.'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-4">📋 Análise de Valores</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Seus valores pessoais são a base de suas decisões, comportamentos e satisfação na vida.
                  Eles guiam suas escolhas profissionais, relacionamentos e como você gasta seu tempo.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Compreender seus valores principais ajuda você a:
                </p>
                <ul className="mt-4 space-y-2 text-gray-700">
                  <li>✓ Tomar decisões mais alinhadas com quem você é</li>
                  <li>✓ Encontrar maior satisfação e propósito na vida</li>
                  <li>✓ Construir relacionamentos mais autênticos</li>
                  <li>✓ Escolher uma carreira que o realize</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-green-900 mb-8">🎨 Suas Inteligências Múltiplas</h1>
              
              <div className="bg-white rounded-xl p-8 mb-8 shadow-lg">
                <h3 className="text-2xl font-bold text-green-900 mb-6">🏆 Top 3 Inteligências</h3>
                <div className="space-y-4">
                  {topIntelligences.map((intel, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-green-600 min-w-fit">{idx + 1}.</div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-2">
                          <span className="font-bold text-gray-800">{intel.name}</span>
                          <span className="text-green-600 font-bold">{intel.score}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            style={{ width: `${(intel.score / 10) * 100}%` }}
                            className="h-full bg-green-600 rounded-full"
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-green-900 mb-4">📚 O que são Inteligências Múltiplas?</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A teoria das inteligências múltiplas reconhece que as pessoas têm diferentes formas
                    de ser inteligentes. Você não tem apenas uma inteligência, mas várias que trabalham juntas.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-green-900 mb-4">🎯 Como Usar Isso?</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Compreender suas inteligências ajuda você a escolher carreiras, hobbies e métodos
                    de aprendizado que se alinhem com suas forças naturais.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-4">🔍 As 8 Inteligências</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div>
                    <p><strong>🔢 Lógica-Matemática:</strong> Análise, números, padrões</p>
                    <p><strong>📝 Linguística:</strong> Palavras, escrita, comunicação</p>
                    <p><strong>🎨 Espacial:</strong> Visualização, design, imagens</p>
                    <p><strong>💃 Corporal-Cinestésica:</strong> Movimento, esportes, ação</p>
                  </div>
                  <div>
                    <p><strong>🎵 Musical:</strong> Sons, ritmo, música</p>
                    <p><strong>👥 Interpessoal:</strong> Pessoas, relacionamentos, liderança</p>
                    <p><strong>🧘 Intrapessoal:</strong> Autoconhecimento, reflexão, meditação</p>
                    <p><strong>🌿 Naturalista:</strong> Natureza, padrões naturais, observação</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-blue-900 mb-8">💪 Suas Competências Principais</h1>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-l-green-600">
                  <h3 className="text-2xl font-bold text-green-700 mb-4">🎯 Competências DISC</h3>
                  <ul className="space-y-3">
                    {primaryProfile.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-2xl">✅</span>
                        <div>
                          <p className="font-bold text-gray-800">{s}</p>
                          <p className="text-sm text-gray-600">Força natural do seu perfil {primaryProfile.letter}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-l-blue-600">
                  <h3 className="text-2xl font-bold text-blue-700 mb-4">🧠 Competências Psicológicas</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">✅</span>
                      <div>
                        <p className="font-bold text-gray-800">Tipo {mbtiType}</p>
                        <p className="text-sm text-gray-600">Você tem habilidades naturais para {mbtiDescriptions[mbtiType].toLowerCase()}</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-l-purple-600">
                  <h3 className="text-2xl font-bold text-purple-700 mb-4">🎨 Competências em Inteligências</h3>
                  <ul className="space-y-3">
                    {topIntelligences.map((intel, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-2xl">✅</span>
                        <div>
                          <p className="font-bold text-gray-800">{intel.name}</p>
                          <p className="text-sm text-gray-600">Score: {intel.score}/10 - Uma de suas principais forças</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">🌟 Resumo de Competências</h3>
                <p className="text-gray-700 leading-relaxed">
                  Você possui uma combinação única de competências que o torna especial. Suas forças naturais
                  em {topIntelligences[0].name.toLowerCase()} e {topIntelligences[1].name.toLowerCase()}, combinadas com seu perfil
                  {primaryProfile.letter} e tipo {mbtiType}, criam um perfil profissional diferenciado.
                </p>
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-red-900 mb-8">⚠️ Suas Deficiências e Limitações</h1>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-l-red-600">
                  <h3 className="text-2xl font-bold text-red-700 mb-4">📌 Áreas Frágeis DISC</h3>
                  <ul className="space-y-3">
                    {primaryProfile.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-2xl">⚠️</span>
                        <div>
                          <p className="font-bold text-gray-800">{w}</p>
                          <p className="text-sm text-gray-600">Desafio comum para o perfil {primaryProfile.letter}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-l-orange-600">
                  <h3 className="text-2xl font-bold text-orange-700 mb-4">🔍 Limitações Psicológicas</h3>
                  <p className="text-gray-700 mb-4">
                    Como tipo {mbtiType}, você pode enfrentar desafios em:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Adaptação a estilos diferentes dos seus</li>
                    <li>• Compreensão de perspectivas opostas às suas</li>
                    <li>• Flexibilidade em situações inesperadas</li>
                    <li>• Comunicação com tipos psicológicos diferentes</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-l-yellow-600">
                  <h3 className="text-2xl font-bold text-yellow-700 mb-4">🎯 Inteligências Menos Desenvolvidas</h3>
                  <p className="text-gray-700 mb-4">
                    Você pode ter menos facilidade em:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Atividades que requerem inteligências menos desenvolvidas</li>
                    <li>• Aprendizado através de métodos não alinhados com suas forças</li>
                    <li>• Profissões que demandam inteligências que você tem baixa pontuação</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-4">💡 Importante</h3>
                <p className="text-gray-700 leading-relaxed">
                  Deficiências não são fracassos - são oportunidades de crescimento. Todos têm áreas frágeis.
                  O importante é reconhecê-las, aceitá-las e trabalhar para melhorá-las gradualmente.
                </p>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-indigo-900 mb-8">📈 O Que Você Precisa Melhorar</h1>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-indigo-700 mb-6">🎯 Plano de Melhoria DISC</h3>
                  <div className="space-y-4">
                    {primaryProfile.improvements.map((improvement, idx) => (
                      <div key={idx} className="border-l-4 border-l-indigo-600 pl-4 py-2">
                        <p className="font-bold text-gray-800">{idx + 1}. {improvement}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Trabalhar nessa área melhorará sua efetividade profissional e relacionamentos.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-purple-700 mb-6">🧠 Desenvolvimento Psicológico</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-l-purple-600 pl-4 py-2">
                      <p className="font-bold text-gray-800">1. Desenvolver Flexibilidade</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Trabalhe em aceitar diferentes perspectivas e formas de fazer as coisas.
                      </p>
                    </div>
                    <div className="border-l-4 border-l-purple-600 pl-4 py-2">
                      <p className="font-bold text-gray-800">2. Melhorar Comunicação</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Pratique escuta ativa e empatia com pessoas diferentes de você.
                      </p>
                    </div>
                    <div className="border-l-4 border-l-purple-600 pl-4 py-2">
                      <p className="font-bold text-gray-800">3. Autoconhecimento</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Invista em reflexão pessoal e compreensão de seus padrões de comportamento.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-pink-700 mb-6">🎨 Desenvolvimento de Inteligências</h3>
                  <p className="text-gray-700 mb-4">
                    Você pode desenvolver inteligências menos naturais através de:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ Praticar atividades que usam essas inteligências</li>
                    <li>✓ Aprender através de métodos alinhados com essas inteligências</li>
                    <li>✓ Trabalhar com pessoas que têm essas inteligências fortes</li>
                    <li>✓ Fazer cursos e treinamentos específicos</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-indigo-900 mb-4">⏰ Cronograma de Melhoria</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Desenvolvimento é um processo contínuo. Recomenda-se:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Curto prazo (1-3 meses):</strong> Conscientização e aceitação das áreas a melhorar</li>
                  <li><strong>Médio prazo (3-6 meses):</strong> Praticar novas habilidades e comportamentos</li>
                  <li><strong>Longo prazo (6+ meses):</strong> Integração das melhorias em sua rotina</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 9:
        return (
          <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-teal-900 mb-8">💡 Sugestões de Melhoria Personalizadas</h1>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-t-teal-600">
                  <h3 className="text-2xl font-bold text-teal-700 mb-6">🚀 Desenvolvimento Profissional</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">1️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Busque Mentoria</p>
                        <p className="text-sm text-gray-600">Encontre um mentor que tenha forças nas suas áreas frágeis</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">2️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Treinamentos Específicos</p>
                        <p className="text-sm text-gray-600">Faça cursos em comunicação, liderança, inteligência emocional</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">3️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Feedback Regular</p>
                        <p className="text-sm text-gray-600">Peça feedback constante a colegas e superiores</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">4️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Coaching Executivo</p>
                        <p className="text-sm text-gray-600">Invista em coaching para desenvolvimento acelerado</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-t-cyan-600">
                  <h3 className="text-2xl font-bold text-cyan-700 mb-6">🧠 Desenvolvimento Pessoal</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">1️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Meditação e Mindfulness</p>
                        <p className="text-sm text-gray-600">Pratique 10-15 minutos diários para autoconhecimento</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">2️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Diário Reflexivo</p>
                        <p className="text-sm text-gray-600">Escreva sobre suas experiências e aprendizados</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">3️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Leitura e Aprendizado</p>
                        <p className="text-sm text-gray-600">Leia livros sobre desenvolvimento pessoal e psicologia</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">4️⃣</span>
                      <div>
                        <p className="font-bold text-gray-800">Terapia ou Aconselhamento</p>
                        <p className="text-sm text-gray-600">Considere trabalhar com um terapeuta para crescimento</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-t-green-600">
                  <h3 className="text-2xl font-bold text-green-700 mb-6">🎯 Desenvolvimento de Inteligências</h3>
                  <p className="text-gray-700 mb-4">
                    Para desenvolver suas inteligências menos fortes:
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">🎨</span>
                      <div>
                        <p className="font-bold text-gray-800">Atividades Práticas</p>
                        <p className="text-sm text-gray-600">Engaje-se em atividades que usam essas inteligências</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-2xl">👥</span>
                      <div>
                        <p className="font-bold text-gray-800">Colaboração</p>
                        <p className="text-sm text-gray-600">Trabalhe com pessoas que têm essas inteligências fortes</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-teal-900 mb-4">📊 Carreiras Recomendadas</h3>
                <p className="text-gray-700 mb-4">
                  Baseado em seu perfil {primaryProfile.letter}, tipo {mbtiType} e inteligências, as carreiras mais alinhadas são:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {primaryProfile.careers.map((career, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-lg border-l-4 border-l-teal-600">
                      <p className="font-bold text-gray-800">🎯 {career}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 10:
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-600 to-teal-600 p-8 text-white">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold mb-8">🎯 Seu Plano de Ação</h1>
              
              {!pdfGenerated && (
                <div className="bg-white bg-opacity-20 rounded-xl p-8 backdrop-blur mb-8 border-2 border-white border-opacity-30">
                  <h3 className="text-2xl font-bold mb-4">📥 Baixar Seu Relatório Completo</h3>
                  <p className="text-lg opacity-90 mb-6">
                    Clique no botão abaixo para baixar seu relatório DISC+ YOU completo em PDF (10 páginas).
                  </p>
                  <Button
                    onClick={async () => {
                      setIsGeneratingPDF(true);
                      try {
                        await generatePDF(results);
                        setPdfGenerated(true);
                      } catch (error) {
                        console.error('Erro ao gerar PDF:', error);
                      } finally {
                        setIsGeneratingPDF(false);
                      }
                    }}
                    disabled={isGeneratingPDF}
                    className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 rounded-lg text-lg"
                  >
                    {isGeneratingPDF ? '⏳ Gerando PDF...' : '📥 Baixar Relatório em PDF'}
                  </Button>
                </div>
              )}
              
              {pdfGenerated && (
                <div className="bg-green-400 bg-opacity-20 rounded-xl p-8 backdrop-blur mb-8 border-2 border-green-300">
                  <h3 className="text-2xl font-bold mb-2">✅ PDF Baixado com Sucesso!</h3>
                  <p className="text-lg opacity-90">
                    Seu relatório foi salvo. Agora você pode explorar as outras abas!
                  </p>
                </div>
              )}
              
              <div className="space-y-6 mb-8">
                <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur">
                  <h3 className="text-2xl font-bold mb-6">📋 Próximos Passos</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl font-bold min-w-fit">1.</div>
                      <div>
                        <p className="font-bold text-lg mb-1">Esta Semana</p>
                        <p className="opacity-90">Revise este relatório e reflita sobre seus pontos fortes e áreas de melhoria</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-3xl font-bold min-w-fit">2.</div>
                      <div>
                        <p className="font-bold text-lg mb-1">Próximas 2 Semanas</p>
                        <p className="opacity-90">Escolha 1-2 áreas para trabalhar e defina metas específicas</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-3xl font-bold min-w-fit">3.</div>
                      <div>
                        <p className="font-bold text-lg mb-1">Próximo Mês</p>
                        <p className="opacity-90">Comece a implementar as sugestões de melhoria</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-3xl font-bold min-w-fit">4.</div>
                      <div>
                        <p className="font-bold text-lg mb-1">Próximos 3 Meses</p>
                        <p className="opacity-90">Avalie seu progresso e ajuste seu plano conforme necessário</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-3xl font-bold min-w-fit">5.</div>
                      <div>
                        <p className="font-bold text-lg mb-1">Próximos 6 Meses</p>
                        <p className="opacity-90">Refaça o teste DISC+ YOU para medir seu progresso</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur">
                  <h3 className="text-2xl font-bold mb-4">💪 Sua Jornada de Desenvolvimento</h3>
                  <p className="opacity-90 leading-relaxed mb-4">
                    Você agora tem uma compreensão profunda de quem você é. Seu perfil DISC, tipo psicológico,
                    valores e inteligências múltiplas formam um retrato completo de sua personalidade e potencial.
                  </p>
                  <p className="opacity-90 leading-relaxed">
                    O desenvolvimento pessoal é uma jornada contínua. Use este relatório como um mapa para
                    guiar seu crescimento nos próximos meses e anos. Lembre-se: você tem o poder de evoluir
                    e se tornar a melhor versão de si mesmo.
                  </p>
                </div>
              </div>

              <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur text-center">
                <h3 className="text-2xl font-bold mb-4">🌟 Mensagem Final</h3>
                <p className="text-xl opacity-90 leading-relaxed">
                  "Seu potencial é ilimitado. Conhecer a si mesmo é o primeiro passo para alcançar
                  seus objetivos e viver uma vida mais autêntica e satisfatória."
                </p>
                <p className="text-lg opacity-75 mt-6">— DISC+ YOU</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}
      
      {/* Navegação */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="bg-gray-600 hover:bg-gray-700 text-white"
          >
            ← Anterior
          </Button>
          
          <div className="flex gap-2">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          
          <Button
            onClick={() => setCurrentPage(Math.min(10, currentPage + 1))}
            disabled={currentPage === 10 || (currentPage === 10 && !pdfGenerated)}
            className={`${
              currentPage === 10 && !pdfGenerated
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
            title={currentPage === 10 && !pdfGenerated ? 'Baixe o PDF primeiro para continuar' : ''}
          >
            {currentPage === 10 && !pdfGenerated ? '🔒 Baixe o PDF' : 'Próxima →'}
          </Button>
        </div>
      </div>

      {/* Padding para não sobrepor conteúdo */}
      <div className="h-24"></div>
    </div>
  );
}
