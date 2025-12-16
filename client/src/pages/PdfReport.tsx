import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTest } from '@/contexts/TestContext';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const DISC_DESCRIPTIONS = {
  D: {
    name: 'Dominância',
    color: '#DC2626',
    traits: ['Direto', 'Decidido', 'Ambicioso', 'Competitivo', 'Focado em resultados'],
    strengths: ['Liderança forte', 'Tomada de decisão rápida', 'Orientação para metas', 'Coragem para desafios'],
    challenges: ['Pode ser impaciente', 'Dificuldade em delegar', 'Falta de empatia', 'Agressividade'],
    professions: ['CEO', 'Gerente de Projeto', 'Vendedor', 'Empreendedor', 'Militar']
  },
  I: {
    name: 'Influência',
    color: '#0D9488',
    traits: ['Comunicativo', 'Entusiasmado', 'Criativo', 'Carismático', 'Focado em pessoas'],
    strengths: ['Comunicação excelente', 'Criatividade', 'Networking', 'Motivação de equipes'],
    challenges: ['Falta de foco', 'Impulsividade', 'Dificuldade com detalhes', 'Superficialidade'],
    professions: ['Vendedor', 'Apresentador', 'Marketer', 'Ator', 'Professor']
  },
  S: {
    name: 'Estabilidade',
    color: '#10B981',
    traits: ['Paciente', 'Confiável', 'Leal', 'Empático', 'Focado em harmonia'],
    strengths: ['Lealdade', 'Paciência', 'Empatia', 'Trabalho em equipe'],
    challenges: ['Falta de iniciativa', 'Dificuldade com mudanças', 'Passividade', 'Indecisão'],
    professions: ['Assistente Social', 'Enfermeiro', 'Professor', 'RH', 'Psicólogo']
  },
  C: {
    name: 'Conformidade',
    color: '#F59E0B',
    traits: ['Cuidadoso', 'Preciso', 'Analítico', 'Meticuloso', 'Focado em qualidade'],
    strengths: ['Atenção aos detalhes', 'Análise profunda', 'Qualidade', 'Confiabilidade'],
    challenges: ['Perfeccionismo', 'Lentidão', 'Rigidez', 'Falta de flexibilidade'],
    professions: ['Contador', 'Engenheiro', 'Programador', 'Pesquisador', 'Auditor']
  }
};

export default function PdfReport() {
  const { userData, blockScores, discScores } = useTest();
  const [isGenerating, setIsGenerating] = useState(false);

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-8 flex items-center justify-center">
        <Card className="p-8 border-2 border-teal-200 max-w-2xl">
          <h1 className="text-3xl font-bold text-teal-900 mb-4">Relatório não disponível</h1>
          <p className="text-teal-700 mb-6">
            Você precisa completar o teste DISC primeiro para gerar o relatório.
          </p>
          <Button
            onClick={() => window.location.href = '/test-form'}
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            Começar Teste
          </Button>
        </Card>
      </div>
    );
  }

  const primaryProfile = Object.entries(discScores || {}).sort(([, a], [, b]) => (b || 0) - (a || 0))[0]?.[0] as keyof typeof DISC_DESCRIPTIONS;
  const profileData = DISC_DESCRIPTIONS[primaryProfile];
  const totalScore = Object.values(discScores || {}).reduce((a, b) => (a || 0) + (b || 0), 0);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const element = document.getElementById('report-content');
      if (!element) throw new Error('Conteúdo do relatório não encontrado');

      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= 297;
      }

      pdf.save(`DISC-Report-${userData.name.replace(/\s+/g, '-')}.pdf`);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-teal-900 mb-2">📄 Seu Relatório DISC+ YOU</h1>
            <p className="text-lg text-teal-700">Análise Completa de Personalidade e Orientação de Carreira</p>
          </div>
          <Button
            onClick={generatePDF}
            disabled={isGenerating}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3"
          >
            {isGenerating ? '⏳ Gerando...' : '⬇️ Baixar PDF'}
          </Button>
        </div>

        {/* Report Content */}
        <div id="report-content" className="space-y-6">
          {/* Capa */}
          <Card className="p-12 border-2 border-teal-200 bg-gradient-to-br from-teal-600 to-teal-700 text-white text-center">
            <div className="mb-8">
              <div className="text-6xl font-bold mb-2">DISC+</div>
              <div className="text-4xl font-semibold">YOU</div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Mapeamento de Perfil Comportamental</h2>
            <p className="text-xl mb-8">INSIGHT COMPORTAMENTAL DE</p>
            <p className="text-2xl font-bold mb-8">{userData.name.toUpperCase()}</p>
            <p className="text-sm mb-2">SOLICITADO POR: DISC+ YOU</p>
            <p className="text-sm">REALIZADO EM: {new Date().toLocaleDateString('pt-BR')}</p>
          </Card>

          {/* Relatório Comportamental */}
          <Card className="p-8 border-2 border-teal-200">
            <h2 className="text-3xl font-bold text-teal-900 mb-6">Relatório Comportamental</h2>
            <p className="text-teal-800 mb-4 leading-relaxed">
              O Relatório DISC+ YOU foi desenvolvido para melhor compreender a personalidade e as potenciais competências dos indivíduos. Entender quais são os pontos fortes e as oportunidades de melhoria para, assim, promover tanto o desenvolvimento pessoal e profissional, como também para melhorar o nível de satisfação interna e externa.
            </p>
            <p className="text-teal-800 mb-4 leading-relaxed">
              Apresentaremos aqui descrições da sua visão sobre quem você é, indicado por seu estilo <strong>natural</strong>, descreveremos seu estilo <strong>adaptado</strong> através da sua percepção do quanto você é exigido pelas pessoas do seu convívio, traremos a possibilidade de entendimento da real <strong>percepção</strong> que o ambiente tem sobre o seu comportamento, assim como a oportunidade de compreensão da real <strong>exigência</strong> do meio para que você possa atender às demandas daqueles que fazem parte do seu dia a dia.
            </p>
            <p className="text-teal-800 leading-relaxed">
              Em nosso software medimos seis dimensões. São elas:
            </p>
            <ul className="text-teal-800 mt-4 space-y-2 ml-4">
              <li>1. Intensidade de Perfil Comportamental baseado na Teoria DISC de William M. Marston;</li>
              <li>2. Motivadores e melhor adequação à funções profissionais;</li>
              <li>3. Estilo de Liderança e Índices de Positividade, Flexibilidade, Estima e Energia;</li>
              <li>4. Atitude e Tipo Psicológico preferencial com base nos conceitos de Carl G. Jung;</li>
              <li>5. Mapeamento de potenciais competências;</li>
              <li>6. Espectro das inteligências e canal de aprendizagem predominante, por Howard Gardner.</li>
            </ul>
          </Card>

          {/* Intensidade do Perfil */}
          <Card className="p-8 border-2 border-teal-200">
            <h2 className="text-3xl font-bold text-teal-900 mb-6">Intensidade do Perfil</h2>
            <div className="grid grid-cols-4 gap-4 mb-8">
              {(['D', 'I', 'S', 'C'] as const).map(profile => (
                <div key={profile} className="text-center p-6 bg-teal-50 rounded-lg border-2 border-teal-200">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4"
                    style={{ backgroundColor: DISC_DESCRIPTIONS[profile].color }}
                  >
                    {profile}
                  </div>
                  <p className="text-2xl font-bold text-teal-900">{discScores?.[profile] || 0}</p>
                  <p className="text-sm text-teal-700 mt-2">{DISC_DESCRIPTIONS[profile].name}</p>
                  <p className="text-xs text-teal-600 mt-2">
                    {((discScores?.[profile] || 0) / (totalScore || 1) * 100).toFixed(0)}%
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-teal-50 rounded-lg border-2 border-teal-200">
              <h3 className="text-xl font-bold text-teal-900 mb-4">Seu Perfil Primário: {profileData.name}</h3>
              <p className="text-teal-800 mb-4">
                Seu perfil primário é <strong>{profileData.name}</strong>, o que significa que você tende a ser:
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-teal-900 mb-2">✅ Pontos Fortes</h4>
                  <ul className="text-sm text-teal-700 space-y-1">
                    {profileData.strengths.map((strength, i) => (
                      <li key={i}>• {strength}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-teal-900 mb-2">⚠️ Desafios</h4>
                  <ul className="text-sm text-teal-700 space-y-1">
                    {profileData.challenges.map((challenge, i) => (
                      <li key={i}>• {challenge}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          {/* Resultados por Bloco */}
          <Card className="p-8 border-2 border-teal-200">
            <h2 className="text-3xl font-bold text-teal-900 mb-6">Análise por Dimensão</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                <p className="text-sm font-semibold text-blue-900 mb-2">Natural (24 perguntas)</p>
                <p className="text-3xl font-bold text-blue-700">{blockScores?.natural || 0}</p>
                <p className="text-xs text-blue-600 mt-2">Como você é naturalmente</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <p className="text-sm font-semibold text-green-900 mb-2">Adaptado (24 perguntas)</p>
                <p className="text-3xl font-bold text-green-700">{blockScores?.adapted || 0}</p>
                <p className="text-xs text-green-600 mt-2">Como você age no trabalho</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                <p className="text-sm font-semibold text-purple-900 mb-2">Valores (18 perguntas)</p>
                <p className="text-3xl font-bold text-purple-700">{blockScores?.values || 0}</p>
                <p className="text-xs text-purple-600 mt-2">O que importa para você</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                <p className="text-sm font-semibold text-orange-900 mb-2">Psicológico (16 perguntas)</p>
                <p className="text-3xl font-bold text-orange-700">{blockScores?.psychological || 0}</p>
                <p className="text-xs text-orange-600 mt-2">Como você pensa</p>
              </div>
            </div>
          </Card>

          {/* Profissões Recomendadas */}
          <Card className="p-8 border-2 border-teal-200">
            <h2 className="text-3xl font-bold text-teal-900 mb-6">Profissões Recomendadas</h2>
            <p className="text-teal-800 mb-6">
              Com base em seu perfil <strong>{profileData.name}</strong>, as seguintes profissões são altamente alinhadas com suas características:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {profileData.professions.map((profession, i) => (
                <div key={i} className="p-4 bg-teal-50 rounded-lg border-2 border-teal-200">
                  <p className="font-semibold text-teal-900">✓ {profession}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Plano de Ação */}
          <Card className="p-8 border-2 border-teal-200">
            <h2 className="text-3xl font-bold text-teal-900 mb-6">Plano de Ação</h2>
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-lg border-l-4 border-amber-600">
                <h4 className="font-bold text-amber-900 mb-2">📌 Próximos 30 Dias</h4>
                <p className="text-amber-800">
                  Comece a explorar as profissões recomendadas e identifique 3 que mais combinam com você. Pesquise sobre cada uma e converse com profissionais da área.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
                <h4 className="font-bold text-green-900 mb-2">🎯 Próximos 3 Meses</h4>
                <p className="text-green-800">
                  Desenvolva as habilidades identificadas como importantes para sua carreira. Considere cursos, certificações ou mentoria.
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                <h4 className="font-bold text-blue-900 mb-2">🚀 Próximos 6-12 Meses</h4>
                <p className="text-blue-800">
                  Implemente mudanças em sua carreira. Busque oportunidades alinhadas com seu perfil DISC e seus objetivos pessoais.
                </p>
              </div>
            </div>
          </Card>

          {/* Rodapé */}
          <Card className="p-8 border-2 border-teal-200 bg-teal-50 text-center">
            <p className="text-sm text-teal-700 mb-2">
              © 2025 DISC+ YOU - Plataforma de Avaliação de Personalidade e Orientação de Carreira
            </p>
            <p className="text-xs text-teal-600">
              Desenvolvido com ❤️ para ajudar você a descobrir seu melhor potencial
            </p>
          </Card>
        </div>

        {/* Footer Button */}
        <div className="mt-8 text-center">
          <Button
            onClick={generatePDF}
            disabled={isGenerating}
            className="bg-teal-600 hover:bg-teal-700 text-white px-12 py-3 text-lg"
          >
            {isGenerating ? '⏳ Gerando PDF...' : '⬇️ Baixar Relatório Completo (PDF)'}
          </Button>
        </div>
      </div>
    </div>
  );
}
