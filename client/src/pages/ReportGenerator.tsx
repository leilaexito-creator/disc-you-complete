import { useState, useEffect, useRef } from 'react';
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
    // Carregar resultados do localStorage
    const storedResults = localStorage.getItem('discResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }
  }, []);

  const startAnalysis = async () => {
    if (!results) return;

    setIsGenerating(true);
    setAiAnalysis('');

    try {
      const response = await fetch('https://5004-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer/api/analyze-disc-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: results.nome || 'Usuário DISC',
          d: results.d,
          i: results.i,
          s: results.s,
          c: results.c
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
    setIsDownloading(true);
    try {
      const response = await fetch('https://5003-il508maaffahf5aexz4fl-cc910a7d.manusvm.computer/api/generate-pdf-complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: results?.nome || 'Usuário DISC',
          d: results?.d || 0,
          i: results?.i || 0,
          s: results?.s || 0,
          c: results?.c || 0
        })
      });

      if (!response.ok) throw new Error('Erro ao gerar PDF');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `DISC-Report-${results?.nome || 'Relatorio'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao baixar PDF:', error);
      alert('Erro ao gerar PDF');
    } finally {
      setIsDownloading(false);
    }
  };

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-teal-900 mb-4">Nenhum resultado encontrado</h1>
          <p className="text-teal-700 mb-6">Faça o teste DISC primeiro para gerar seu relatório</p>
          <a href="/test" className="text-teal-600 hover:text-teal-700 underline">
            Fazer teste DISC
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-teal-900 mb-2">Seu Relatório DISC Personalizado</h1>
          <p className="text-teal-700">Análise inteligente gerada pela IA</p>
        </div>

        {/* Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Lado Esquerdo - Análise da IA */}
          <div className="bg-white rounded-lg border-2 border-teal-200 p-6 shadow-lg">
            <h2 className="text-xl font-bold text-teal-900 mb-4">📝 Análise da IA</h2>
            
            {!aiAnalysis && !isGenerating && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-6">Clique no botão abaixo para gerar sua análise personalizada</p>
                <Button
                  onClick={startAnalysis}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3"
                >
                  🤖 Gerar Análise com IA
                </Button>
              </div>
            )}

            {isGenerating && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin">
                  <div className="w-8 h-8 border-4 border-teal-200 border-t-teal-600 rounded-full"></div>
                </div>
                <span className="ml-3 text-teal-700 font-semibold">Gerando análise...</span>
              </div>
            )}

            {aiAnalysis && (
              <div
                ref={analysisRef}
                className="prose prose-sm max-w-none h-96 overflow-y-auto bg-gray-50 p-4 rounded border border-gray-200"
                style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}
              >
                {aiAnalysis}
              </div>
            )}

            {aiAnalysis && !isGenerating && (
              <Button
                onClick={downloadPDF}
                disabled={isDownloading}
                className="w-full mt-4 bg-amber-600 hover:bg-amber-700 text-white py-3"
              >
                {isDownloading ? '⏳ Gerando PDF...' : '📥 Baixar Relatório em PDF'}
              </Button>
            )}
          </div>

          {/* Lado Direito - Preview do PDF */}
          <div className="bg-white rounded-lg border-2 border-teal-200 p-6 shadow-lg">
            <h2 className="text-xl font-bold text-teal-900 mb-4">📄 Preview do Relatório</h2>
            
            <div className="bg-gray-100 p-6 rounded h-96 overflow-y-auto border border-gray-300">
              {/* Capa do Relatório */}
              <div className="text-center mb-8 pb-8 border-b-2 border-gray-300">
                <h3 className="text-3xl font-bold text-teal-600 mb-2">DISC+ YOU</h3>
                <p className="text-gray-600 mb-4">Resultado Personalizado do Teste DISC</p>
                <div className="text-sm text-gray-700">
                  <p><strong>Nome:</strong> {results.nome}</p>
                  <p><strong>Data:</strong> {new Date().toLocaleDateString('pt-BR')}</p>
                </div>
              </div>

              {/* Resultado Geral */}
              <div className="mb-6">
                <h4 className="font-bold text-teal-700 mb-3">Resultado Geral do Teste</h4>
                <table className="w-full text-xs border-collapse">
                  <tbody>
                    <tr className="border-b">
                      <td className="font-bold text-red-600 py-1">D - Dominância</td>
                      <td className="text-right">{results.d}/25</td>
                    </tr>
                    <tr className="border-b">
                      <td className="font-bold text-orange-600 py-1">I - Influência</td>
                      <td className="text-right">{results.i}/25</td>
                    </tr>
                    <tr className="border-b">
                      <td className="font-bold text-teal-600 py-1">S - Estabilidade</td>
                      <td className="text-right">{results.s}/25</td>
                    </tr>
                    <tr>
                      <td className="font-bold text-blue-600 py-1">C - Conformidade</td>
                      <td className="text-right">{results.c}/25</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Análise Preview */}
              {aiAnalysis && (
                <div className="text-xs text-gray-700 leading-relaxed">
                  <p className="mb-2">{aiAnalysis.substring(0, 300)}...</p>
                  <p className="text-gray-500 italic">... (continuação no PDF)</p>
                </div>
              )}
            </div>

            <p className="text-xs text-gray-600 mt-4 text-center">
              O PDF completo será gerado quando você clicar em "Baixar Relatório"
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 text-sm">
          <p>© 2025 DISC+ YOU - Plataforma de Avaliação de Personalidade e Orientação de Carreira</p>
        </div>
      </div>
    </div>
  );
}
