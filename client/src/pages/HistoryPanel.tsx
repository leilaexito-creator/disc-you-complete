import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { historyManager, TestResult } from '@/lib/historyManager';
import TrendChart from '@/components/TrendChart';

export default function HistoryPanel() {
  const [, navigate] = useLocation();
  const [history, setHistory] = useState<TestResult[]>([]);
  const [selectedTests, setSelectedTests] = useState<[string | null, string | null]>([null, null]);
  const [viewMode, setViewMode] = useState<'list' | 'comparison' | 'trend'>('list');
  const [comparison, setComparison] = useState<any>(null);

  useEffect(() => {
    const hist = historyManager.getHistory();
    setHistory(hist);
  }, []);

  const handleSelectTest = (id: string, index: 0 | 1) => {
    const newSelected = [...selectedTests] as [string | null, string | null];
    newSelected[index] = id;
    setSelectedTests(newSelected);
  };

  const handleCompare = () => {
    if (selectedTests[0] && selectedTests[1]) {
      const comp = historyManager.compareTests(selectedTests[0], selectedTests[1]);
      setComparison(comp);
      setViewMode('comparison');
    }
  };

  const handleDeleteTest = (id: string) => {
    historyManager.deleteTest(id);
    const updated = historyManager.getHistory();
    setHistory(updated);
    setSelectedTests([null, null]);
  };

  const handleNewTest = () => {
    navigate('/test');
  };

  const getPrimaryProfile = (scores: { D: number; I: number; S: number; C: number }) => {
    const profiles = [
      { letter: 'D', score: scores.D, icon: '🦁', color: '#FF6B6B' },
      { letter: 'I', score: scores.I, icon: '🦜', color: '#FFA500' },
      { letter: 'S', score: scores.S, icon: '🐢', color: '#4ECDC4' },
      { letter: 'C', score: scores.C, icon: '🦉', color: '#45B7D1' }
    ];
    return profiles.reduce((prev, current) => (prev.score > current.score) ? prev : current);
  };

  // Vista: Lista de Testes
  if (viewMode === 'list') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-blue-900">📊 Histórico de Testes</h1>
            <Button
              onClick={handleNewTest}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg"
            >
              ➕ Fazer Novo Teste
            </Button>
          </div>

          {history.length === 0 ? (
            <Card className="p-12 text-center shadow-lg">
              <div className="text-6xl mb-4">📭</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Nenhum teste realizado ainda</h2>
              <p className="text-gray-600 mb-6">Comece fazendo seu primeiro teste DISC+ YOU para ver o histórico aqui!</p>
              <Button
                onClick={handleNewTest}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg"
              >
                🚀 Começar Primeiro Teste
              </Button>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Seção de Comparação */}
              {history.length > 1 && (
                <Card className="p-6 shadow-lg border-l-4 border-l-purple-600">
                  <h2 className="text-2xl font-bold text-purple-900 mb-4">🔄 Comparar Testes</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Teste 1</label>
                      <select
                        value={selectedTests[0] || ''}
                        onChange={(e) => handleSelectTest(e.target.value, 0)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Selecione um teste</option>
                        {history.map(test => {
                          const profile = getPrimaryProfile(test.scores);
                          return (
                            <option key={test.id} value={test.id}>
                              {profile.icon} {test.date} - {profile.letter}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Teste 2</label>
                      <select
                        value={selectedTests[1] || ''}
                        onChange={(e) => handleSelectTest(e.target.value, 1)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Selecione um teste</option>
                        {history.map(test => {
                          const profile = getPrimaryProfile(test.scores);
                          return (
                            <option key={test.id} value={test.id}>
                              {profile.icon} {test.date} - {profile.letter}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div className="flex items-end">
                      <Button
                        onClick={handleCompare}
                        disabled={!selectedTests[0] || !selectedTests[1]}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg disabled:bg-gray-400"
                      >
                        🔍 Comparar
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={() => setViewMode('trend')}
                    className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg"
                  >
                    📈 Ver Tendência Completa
                  </Button>
                </Card>
              )}

              {/* Lista de Testes */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-blue-900">📋 Todos os Testes</h2>
                {history.map((test, idx) => {
                  const profile = getPrimaryProfile(test.scores);
                  return (
                    <Card key={test.id} className="p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-4">
                          <div className="text-4xl">{profile.icon}</div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-800">
                              Teste #{history.length - idx} - {profile.letter} ({profile.letter === 'D' ? 'Dominância' : profile.letter === 'I' ? 'Influência' : profile.letter === 'S' ? 'Estabilidade' : 'Conformidade'})
                            </h3>
                            <p className="text-gray-600">{test.date} • {test.formData.name}</p>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleDeleteTest(test.id)}
                          className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded text-sm"
                        >
                          🗑️ Deletar
                        </Button>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-4">
                        {[
                          { letter: 'D', name: 'Dominância', color: '#FF6B6B' },
                          { letter: 'I', name: 'Influência', color: '#FFA500' },
                          { letter: 'S', name: 'Estabilidade', color: '#4ECDC4' },
                          { letter: 'C', name: 'Conformidade', color: '#45B7D1' }
                        ].map(p => (
                          <div key={p.letter} className="bg-gray-50 p-3 rounded-lg">
                            <div className="text-sm font-semibold text-gray-600">{p.letter}</div>
                            <div className="text-2xl font-bold" style={{ color: p.color }}>
                              {test.scores[p.letter as keyof typeof test.scores]}/10
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                              <div
                                style={{
                                  width: `${(test.scores[p.letter as keyof typeof test.scores] / 10) * 100}%`,
                                  backgroundColor: p.color
                                }}
                                className="h-full rounded-full"
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="bg-blue-50 p-3 rounded">
                          <p className="font-semibold text-blue-900">Tipo Psicológico</p>
                          <p className="text-blue-700">
                            {test.psychologicalTypes.EI}{test.psychologicalTypes.SN}{test.psychologicalTypes.TF}{test.psychologicalTypes.JP}
                          </p>
                        </div>
                        <div className="bg-green-50 p-3 rounded">
                          <p className="font-semibold text-green-900">Valores Principais</p>
                          <p className="text-green-700">
                            {Object.entries(test.values)
                              .sort(([, a], [, b]) => b - a)
                              .slice(0, 2)
                              .map(([name]) => name)
                              .join(', ')}
                          </p>
                        </div>
                      </div>

                      <Button
                        onClick={() => navigate(`/results?testId=${test.id}`)}
                        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg"
                      >
                        👁️ Ver Relatório Completo
                      </Button>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Vista: Comparação
  if (viewMode === 'comparison' && comparison) {
    const test1 = comparison.test1;
    const test2 = comparison.test2;
    const changes = comparison.scoreChanges;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-purple-900">🔄 Comparação de Testes</h1>
            <Button
              onClick={() => setViewMode('list')}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg"
            >
              ← Voltar
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Teste 1 */}
            <Card className="p-6 shadow-lg border-l-4 border-l-blue-600">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Teste 1</h2>
              <p className="text-gray-600 mb-4">{test1.date}</p>
              
              <div className="space-y-3 mb-6">
                {[
                  { letter: 'D', name: 'Dominância', color: '#FF6B6B' },
                  { letter: 'I', name: 'Influência', color: '#FFA500' },
                  { letter: 'S', name: 'Estabilidade', color: '#4ECDC4' },
                  { letter: 'C', name: 'Conformidade', color: '#45B7D1' }
                ].map(p => (
                  <div key={p.letter}>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-gray-700">{p.name}</span>
                      <span style={{ color: p.color }} className="font-bold">
                        {test1.scores[p.letter as keyof typeof test1.scores]}/10
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        style={{
                          width: `${(test1.scores[p.letter as keyof typeof test1.scores] / 10) * 100}%`,
                          backgroundColor: p.color
                        }}
                        className="h-full rounded-full"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="font-semibold text-blue-900">Tipo: {test1.psychologicalTypes.EI}{test1.psychologicalTypes.SN}{test1.psychologicalTypes.TF}{test1.psychologicalTypes.JP}</p>
              </div>
            </Card>

            {/* Teste 2 */}
            <Card className="p-6 shadow-lg border-l-4 border-l-green-600">
              <h2 className="text-2xl font-bold text-green-900 mb-4">Teste 2</h2>
              <p className="text-gray-600 mb-4">{test2.date}</p>
              
              <div className="space-y-3 mb-6">
                {[
                  { letter: 'D', name: 'Dominância', color: '#FF6B6B' },
                  { letter: 'I', name: 'Influência', color: '#FFA500' },
                  { letter: 'S', name: 'Estabilidade', color: '#4ECDC4' },
                  { letter: 'C', name: 'Conformidade', color: '#45B7D1' }
                ].map(p => (
                  <div key={p.letter}>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-gray-700">{p.name}</span>
                      <span style={{ color: p.color }} className="font-bold">
                        {test2.scores[p.letter as keyof typeof test2.scores]}/10
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        style={{
                          width: `${(test2.scores[p.letter as keyof typeof test2.scores] / 10) * 100}%`,
                          backgroundColor: p.color
                        }}
                        className="h-full rounded-full"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="font-semibold text-green-900">Tipo: {test2.psychologicalTypes.EI}{test2.psychologicalTypes.SN}{test2.psychologicalTypes.TF}{test2.psychologicalTypes.JP}</p>
              </div>
            </Card>
          </div>

          {/* Mudanças */}
          <Card className="p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">📊 Mudanças nos Scores</h2>
            <div className="grid grid-cols-4 gap-4">
              {[
                { letter: 'D', name: 'Dominância', color: '#FF6B6B' },
                { letter: 'I', name: 'Influência', color: '#FFA500' },
                { letter: 'S', name: 'Estabilidade', color: '#4ECDC4' },
                { letter: 'C', name: 'Conformidade', color: '#45B7D1' }
              ].map(p => {
                const change = changes[p.letter as keyof typeof changes];
                const isPositive = change > 0;
                const isNegative = change < 0;
                
                return (
                  <div key={p.letter} className={`p-4 rounded-lg text-center ${
                    isPositive ? 'bg-green-50 border-2 border-green-300' :
                    isNegative ? 'bg-red-50 border-2 border-red-300' :
                    'bg-gray-50 border-2 border-gray-300'
                  }`}>
                    <p className="font-semibold text-gray-700 mb-2">{p.name}</p>
                    <p className={`text-3xl font-bold mb-2 ${
                      isPositive ? 'text-green-600' :
                      isNegative ? 'text-red-600' :
                      'text-gray-600'
                    }`}>
                      {isPositive ? '+' : ''}{change}
                    </p>
                    <p className="text-sm text-gray-600">
                      {isPositive ? '📈 Aumentou' : isNegative ? '📉 Diminuiu' : '➡️ Sem mudança'}
                    </p>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Vista: Tendência
  if (viewMode === 'trend') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-indigo-900">📈 Tendência de Evolução</h1>
            <Button
              onClick={() => setViewMode('list')}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg"
            >
              ← Voltar
            </Button>
          </div>

          <Card className="p-8 shadow-lg mb-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-6">Evolução DISC ao Longo do Tempo</h2>
            <TrendChart />
          </Card>

          <Card className="p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-indigo-900 mb-6">📊 Análise de Tendências</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { letter: 'D', name: 'Dominância', color: '#FF6B6B', icon: '🦁' },
                { letter: 'I', name: 'Influência', color: '#FFA500', icon: '🦜' },
                { letter: 'S', name: 'Estabilidade', color: '#4ECDC4', icon: '🐢' },
                { letter: 'C', name: 'Conformidade', color: '#45B7D1', icon: '🦉' }
              ].map(p => {
                const trend = historyManager.calculateTrend(p.letter as 'D' | 'I' | 'S' | 'C');
                return (
                  <div key={p.letter} className="bg-white p-4 rounded-lg border-l-4" style={{ borderColor: p.color }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{p.icon}</span>
                      <p className="font-semibold text-gray-700">{p.name}</p>
                    </div>
                    <p className={`text-2xl font-bold mb-2 ${
                      trend.trend === 'up' ? 'text-green-600' :
                      trend.trend === 'down' ? 'text-red-600' :
                      'text-gray-600'
                    }`}>
                      {trend.trend === 'up' ? '📈' : trend.trend === 'down' ? '📉' : '➡️'} {trend.change > 0 ? '+' : ''}{trend.change}
                    </p>
                    <p className="text-sm text-gray-600">
                      {trend.trend === 'up' ? 'Aumentando' : trend.trend === 'down' ? 'Diminuindo' : 'Estável'}
                    </p>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return null;
}
