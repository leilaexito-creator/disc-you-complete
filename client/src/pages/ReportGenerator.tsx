import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

interface DiscResults {
  nome: string;
  d: number;
  i: number;
  s: number;
  c: number;
}

export default function ReportGenerator() {
  const [results, setResults] = useState<DiscResults | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const analysisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Carregar resultados do localStorage (novo formato)
    const storedResults = localStorage.getItem('discTestResults');
    if (storedResults) {
      const testResults = JSON.parse(storedResults);
      // Converter para o formato esperado
      setResults({
        nome: testResults.name || 'Usuário DISC',
        d: testResults.scores.D || 0,
        i: testResults.scores.I || 0,
        s: testResults.scores.S || 0,
        c: testResults.scores.C || 0
      });
    }
  }, []);

  const startAnalysis = async () => {
    if (!results) return;

    setIsGenerating(true);
    setAiAnalysis('');

    try {
      // Calcular percentuais
      const total = results.d + results.i + results.s + results.c || 1;
      const dPercent = Math.round((results.d / total) * 100);
      const iPercent = Math.round((results.i / total) * 100);
      const sPercent = Math.round((results.s / total) * 100);
      const cPercent = Math.round((results.c / total) * 100);

      const response = await fetch('https://5004-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer/api/analyze-disc-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: results.nome || 'Usuário DISC',
          d: results.d,
          i: results.i,
          s: results.s,
          c: results.c,
          d_percent: dPercent,
          i_percent: iPercent,
          s_percent: sPercent,
          c_percent: cPercent
        })
      });

      if (!response.ok) throw new Error('Erro ao gerar análise');

      const reader = response.body?.getReader();
      if (!reader) throw new Error('Sem resposta do servidor');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.text) {
                setAiAnalysis(prev => prev + data.text);
              }
              if (data.complete) {
                setIsGenerating(false);
              }
            } catch (e) {
              // Ignorar erros de parse
            }
          }
        }
      }
    } catch (error) {
      console.error('Erro:', error);
      setAiAnalysis('Erro ao gerar análise. Tente novamente.');
      setIsGenerating(false);
    }
  };

  const downloadPDF = async () => {
    if (!results) return;

    setIsDownloading(true);
    try {
      const total = results.d + results.i + results.s + results.c || 1;
      const response = await fetch('https://5003-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer/api/generate-pdf-complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: results.nome,
          d: results.d,
          i: results.i,
          s: results.s,
          c: results.c,
          d_percent: Math.round((results.d / total) * 100),
          i_percent: Math.round((results.i / total) * 100),
          s_percent: Math.round((results.s / total) * 100),
          c_percent: Math.round((results.c / total) * 100),
          analysis: aiAnalysis
        })
      });

      if (!response.ok) throw new Error('Erro ao gerar PDF');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DISC-Report-${Date.now()}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Erro ao baixar PDF:', error);
      alert('Erro ao baixar o relatório. Tente novamente.');
    } finally {
      setIsDownloading(false);
    }
  };

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-teal-900 mb-4">Nenhum teste realizado</h1>
          <p className="text-teal-700 mb-6">Faça o teste DISC primeiro para gerar seu relatório.</p>
          <Button onClick={() => window.location.href = '/test'} className="bg-teal-600 hover:bg-teal-700">
            Fazer Teste DISC
          </Button>
        </div>
      </div>
    );
  }

  const total = results.d + results.i + results.s + results.c || 1;
  const dPercent = Math.round((results.d / total) * 100);
  const iPercent = Math.round((results.i / total) * 100);
  const sPercent = Math.round((results.s / total) * 100);
  const cPercent = Math.round((results.c / total) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-teal-900 mb-2">Seu Relatório DISC Personalizado</h1>
        <p className="text-teal-700 mb-8">Análise inteligente gerada pela IA</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lado Esquerdo: Análise da IA */}
          <div className="bg-white rounded-lg border-2 border-teal-200 p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">🤖</span>
              <h2 className="text-2xl font-bold text-teal-900">Análise da IA</h2>
            </div>

            {!isGenerating && !aiAnalysis && (
              <Button
                onClick={startAnalysis}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold mb-6"
              >
                🤖 Gerar Análise com IA
              </Button>
            )}

            {isGenerating && (
              <div className="flex items-center justify-center gap-2 mb-6 text-teal-600">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-teal-600 border-t-transparent"></div>
                <span>Gerando análise...</span>
              </div>
            )}

            <div
              ref={analysisRef}
              className="prose prose-sm max-w-none text-teal-900 mb-6 max-h-96 overflow-y-auto"
              dangerouslySetInnerHTML={{
                __html: aiAnalysis
                  .replace(/\n/g, '<br/>')
                  .replace(/##\s+(.+?)(<br\/>|$)/g, '<h3 class="font-bold text-lg mt-4 mb-2">$1</h3>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
              }}
            />

            {aiAnalysis && (
              <Button
                onClick={downloadPDF}
                disabled={isDownloading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold"
              >
                {isDownloading ? '⏳ Gerando PDF...' : '📥 Baixar Relatório em PDF'}
              </Button>
            )}
          </div>

          {/* Lado Direito: Preview do Relatório */}
          <div className="bg-white rounded-lg border-2 border-teal-200 p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">📋</span>
              <h2 className="text-2xl font-bold text-teal-900">Preview do Relatório</h2>
            </div>

            <div className="space-y-6">
              {/* Cabeçalho */}
              <div className="text-center pb-6 border-b-2 border-teal-200">
                <h3 className="text-2xl font-bold text-teal-600 mb-2">DISC+ YOU</h3>
                <p className="text-sm text-teal-600">Resultado Personalizado do Teste DISC</p>
              </div>

              {/* Informações Pessoais */}
              <div className="bg-teal-50 p-4 rounded-lg">
                <p className="text-sm text-teal-600 font-semibold">Nome: {results.nome}</p>
                <p className="text-sm text-teal-600 font-semibold">Data: {new Date().toLocaleDateString('pt-BR')}</p>
              </div>

              {/* Resultado Geral */}
              <div>
                <h4 className="text-lg font-bold text-teal-900 mb-4">Resultado Geral do Teste</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-red-600">D - Dominância</span>
                    <span className="text-red-600 font-bold">{dPercent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${dPercent}%` }}></div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="font-semibold text-orange-500">I - Influência</span>
                    <span className="text-orange-500 font-bold">{iPercent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${iPercent}%` }}></div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="font-semibold text-teal-600">S - Estabilidade</span>
                    <span className="text-teal-600 font-bold">{sPercent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-teal-500 h-2 rounded-full" style={{ width: `${sPercent}%` }}></div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="font-semibold text-blue-600">C - Conformidade</span>
                    <span className="text-blue-600 font-bold">{cPercent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${cPercent}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Tabela de Resultados */}
              <div>
                <h4 className="text-lg font-bold text-teal-900 mb-4">Tabela de Resultados</h4>
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-teal-200">
                      <th className="text-left py-2 px-2 font-bold text-teal-900">Perfil</th>
                      <th className="text-center py-2 px-2 font-bold text-teal-900">Pontos</th>
                      <th className="text-center py-2 px-2 font-bold text-teal-900">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-teal-100">
                      <td className="py-2 px-2 text-red-600 font-semibold">D - Dominância</td>
                      <td className="text-center py-2 px-2">{results.d}</td>
                      <td className="text-center py-2 px-2 font-bold">{dPercent}%</td>
                    </tr>
                    <tr className="border-b border-teal-100">
                      <td className="py-2 px-2 text-orange-500 font-semibold">I - Influência</td>
                      <td className="text-center py-2 px-2">{results.i}</td>
                      <td className="text-center py-2 px-2 font-bold">{iPercent}%</td>
                    </tr>
                    <tr className="border-b border-teal-100">
                      <td className="py-2 px-2 text-teal-600 font-semibold">S - Estabilidade</td>
                      <td className="text-center py-2 px-2">{results.s}</td>
                      <td className="text-center py-2 px-2 font-bold">{sPercent}%</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2 text-blue-600 font-semibold">C - Conformidade</td>
                      <td className="text-center py-2 px-2">{results.c}</td>
                      <td className="text-center py-2 px-2 font-bold">{cPercent}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-teal-600 text-center">
                O PDF completo será gerado quando você clicar em "Baixar Relatório"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
