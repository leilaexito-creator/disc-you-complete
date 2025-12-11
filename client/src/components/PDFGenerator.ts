import { jsPDF } from 'jspdf';

interface ResultsData {
  formData: { name: string; email: string; age: string };
  scores: { D: number; I: number; S: number; C: number };
  psychologicalTypes: { EI: string; SN: string; TF: string; JP: string };
  values: { Realização: number; Relacionamentos: number; Criatividade: number; Segurança: number };
  intelligences: Record<string, number>;
}

export const generatePDF = async (results: ResultsData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;

  const { formData, scores, psychologicalTypes, values, intelligences } = results;

  // Dados DISC
  const discProfiles = [
    {
      letter: 'D',
      name: 'Dominância',
      score: scores.D,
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

  const topIntelligences = Object.entries(intelligences)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([name, score]) => ({ name, score }));

  const topValues = Object.entries(values)
    .sort(([, a], [, b]) => b - a)
    .map(([name, score]) => ({ name, score }));

  // Página 1: Capa
  doc.setFontSize(32);
  doc.setTextColor(25, 118, 210);
  doc.text('DISC+ YOU', pageWidth / 2, 60, { align: 'center' });
  
  doc.setFontSize(16);
  doc.setTextColor(100, 100, 100);
  doc.text('Relatório Completo de Avaliação Comportamental', pageWidth / 2, 80, { align: 'center' });
  
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(`Avaliação de ${formData.name}`, pageWidth / 2, 110, { align: 'center' });
  doc.text(`Idade: ${formData.age} anos`, pageWidth / 2, 125, { align: 'center' });
  doc.text(`Email: ${formData.email}`, pageWidth / 2, 140, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setTextColor(150, 150, 150);
  doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, pageWidth / 2, 170, { align: 'center' });

  // Página 2: Análise DISC
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Análise DISC Detalhada', margin, 20);
  
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(`${primaryProfile.letter} - ${primaryProfile.name}`, margin, 35);
  
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  const descLines = doc.splitTextToSize(primaryProfile.description, contentWidth);
  doc.text(descLines, margin, 45);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Competências Principais:', margin, 65);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  let yPos = 72;
  primaryProfile.strengths.forEach(strength => {
    doc.text(`• ${strength}`, margin + 5, yPos);
    yPos += 6;
  });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Áreas de Desenvolvimento:', margin, yPos + 3);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos += 10;
  primaryProfile.weaknesses.forEach(weakness => {
    doc.text(`• ${weakness}`, margin + 5, yPos);
    yPos += 6;
  });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Scores DISC:', margin, yPos + 3);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(`D: ${scores.D}/10 | I: ${scores.I}/10 | S: ${scores.S}/10 | C: ${scores.C}/10`, margin, yPos + 10);

  // Página 3: Tipos Psicológicos
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Seu Tipo Psicológico (MBTI)', margin, 20);
  
  doc.setFontSize(16);
  doc.setTextColor(100, 100, 100);
  doc.text(mbtiType, margin, 35);
  
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  const mbtiLines = doc.splitTextToSize(mbtiDescriptions[mbtiType], contentWidth);
  doc.text(mbtiLines, margin, 45);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Dimensões Psicológicas:', margin, 70);
  
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 78;
  doc.text(`E/I: ${psychologicalTypes.EI === 'E' ? 'Extrovertido' : 'Introvertido'}`, margin, yPos);
  yPos += 7;
  doc.text(`S/N: ${psychologicalTypes.SN === 'S' ? 'Sensitivo' : 'Intuitivo'}`, margin, yPos);
  yPos += 7;
  doc.text(`T/F: ${psychologicalTypes.TF === 'T' ? 'Pensamento' : 'Sentimento'}`, margin, yPos);
  yPos += 7;
  doc.text(`J/P: ${psychologicalTypes.JP === 'J' ? 'Julgamento' : 'Percepção'}`, margin, yPos);

  // Página 4: Valores Pessoais
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Seus Valores Pessoais', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Top 3 Valores:', margin, 35);
  
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 45;
  topValues.slice(0, 3).forEach((value, idx) => {
    doc.text(`${idx + 1}. ${value.name}: ${value.score}/10`, margin, yPos);
    yPos += 8;
  });
  
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  yPos += 5;
  const valuesText = 'Seus valores pessoais guiam suas decisões, comportamentos e satisfação na vida. Compreender seus valores principais ajuda você a tomar decisões mais alinhadas com quem você é.';
  const valuesLines = doc.splitTextToSize(valuesText, contentWidth);
  doc.text(valuesLines, margin, yPos);

  // Página 5: Inteligências Múltiplas
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Suas Inteligências Múltiplas', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Top 3 Inteligências:', margin, 35);
  
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 45;
  topIntelligences.forEach((intel, idx) => {
    doc.text(`${idx + 1}. ${intel.name}: ${intel.score}/10`, margin, yPos);
    yPos += 8;
  });
  
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  yPos += 5;
  const intelText = 'As inteligências múltiplas reconhecem que as pessoas têm diferentes formas de ser inteligentes. Você não tem apenas uma inteligência, mas várias que trabalham juntas.';
  const intelLines = doc.splitTextToSize(intelText, contentWidth);
  doc.text(intelLines, margin, yPos);

  // Página 6: Competências Principais
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Suas Competências Principais', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Competências DISC:', margin, 35);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 42;
  primaryProfile.strengths.forEach(strength => {
    doc.text(`✓ ${strength}`, margin + 5, yPos);
    yPos += 6;
  });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Competências Psicológicas:', margin, yPos + 3);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(`✓ Tipo ${mbtiType}: ${mbtiDescriptions[mbtiType]}`, margin + 5, yPos + 10);
  
  yPos += 20;
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Competências em Inteligências:', margin, yPos);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos += 7;
  topIntelligences.forEach(intel => {
    doc.text(`✓ ${intel.name}: ${intel.score}/10`, margin + 5, yPos);
    yPos += 6;
  });

  // Página 7: Deficiências
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Suas Deficiências e Limitações', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Áreas Frágeis DISC:', margin, 35);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 42;
  primaryProfile.weaknesses.forEach(weakness => {
    doc.text(`⚠ ${weakness}`, margin + 5, yPos);
    yPos += 6;
  });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Limitações Psicológicas:', margin, yPos + 3);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text('• Adaptação a estilos diferentes dos seus', margin + 5, yPos + 10);
  doc.text('• Compreensão de perspectivas opostas às suas', margin + 5, yPos + 16);
  doc.text('• Flexibilidade em situações inesperadas', margin + 5, yPos + 22);

  // Página 8: O Que Melhorar
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('O Que Você Precisa Melhorar', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Plano de Melhoria DISC:', margin, 35);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 42;
  primaryProfile.improvements.forEach((improvement, idx) => {
    doc.text(`${idx + 1}. ${improvement}`, margin + 5, yPos);
    yPos += 6;
  });
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Desenvolvimento Psicológico:', margin, yPos + 3);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos += 10;
  doc.text('1. Desenvolver Flexibilidade', margin + 5, yPos);
  doc.text('2. Melhorar Comunicação', margin + 5, yPos + 6);
  doc.text('3. Aumentar Autoconhecimento', margin + 5, yPos + 12);

  // Página 9: Sugestões Personalizadas
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Sugestões de Melhoria Personalizadas', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Desenvolvimento Profissional:', margin, 35);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text('• Busque Mentoria', margin + 5, 42);
  doc.text('• Faça Treinamentos Específicos', margin + 5, 48);
  doc.text('• Peça Feedback Regular', margin + 5, 54);
  doc.text('• Considere Coaching Executivo', margin + 5, 60);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Carreiras Recomendadas:', margin, 72);
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  yPos = 79;
  primaryProfile.careers.forEach(career => {
    doc.text(`• ${career}`, margin + 5, yPos);
    yPos += 6;
  });

  // Página 10: Plano de Ação
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(25, 118, 210);
  doc.text('Seu Plano de Ação', margin, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Próximos Passos:', margin, 35);
  
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  const steps = [
    'Esta Semana: Revise este relatório e reflita sobre seus pontos fortes',
    'Próximas 2 Semanas: Escolha 1-2 áreas para trabalhar e defina metas',
    'Próximo Mês: Comece a implementar as sugestões de melhoria',
    'Próximos 3 Meses: Avalie seu progresso e ajuste seu plano',
    'Próximos 6 Meses: Refaça o teste DISC+ YOU para medir seu progresso'
  ];
  
  yPos = 45;
  steps.forEach((step, idx) => {
    doc.text(`${idx + 1}. ${step}`, margin + 5, yPos);
    yPos += 8;
  });
  
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  yPos += 5;
  const finalText = 'Você agora tem uma compreensão profunda de quem você é. Use este relatório como um mapa para guiar seu crescimento nos próximos meses e anos.';
  const finalLines = doc.splitTextToSize(finalText, contentWidth);
  doc.text(finalLines, margin, yPos);

  // Salvar PDF
  doc.save(`DISC_YOU_Relatorio_${formData.name.replace(/\s+/g, '_')}.pdf`);
};
