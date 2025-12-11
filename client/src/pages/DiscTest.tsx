import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import questions from '@/data/questions.json';

interface FormData {
  name: string;
  email: string;
  age: string;
}

interface Answer {
  questionId: number;
  section: 'disc' | 'psychological' | 'values' | 'intelligences';
  answer: string;
}

interface DiscScores {
  D: number;
  I: number;
  S: number;
  C: number;
}

interface PsychologicalTypes {
  EI: string;
  SN: string;
  TF: string;
  JP: string;
}

interface ValueScores {
  Realização: number;
  Relacionamentos: number;
  Criatividade: number;
  Segurança: number;
}

interface IntelligenceScores {
  'Lógica-Matemática': number;
  'Linguística': number;
  'Espacial': number;
  'Corporal-Cinestésica': number;
  'Musical': number;
  'Interpessoal': number;
  'Intrapessoal': number;
  'Naturalista': number;
}

export default function DiscTest() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<'form' | 'test' | 'completion'>('form');
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', age: '' });
  const [currentSection, setCurrentSection] = useState<'disc' | 'psychological' | 'values' | 'intelligences'>('disc');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const discQuestions = questions.disc;
  const psychQuestions = questions.psychological_types;
  const valueQuestions = questions.values;
  const intelligenceQuestions = questions.multiple_intelligences;
  const totalQuestions = discQuestions.length + psychQuestions.length + valueQuestions.length + intelligenceQuestions.length;

  const getCurrentQuestion = () => {
    if (currentSection === 'disc') {
      return discQuestions[currentQuestionIndex];
    } else if (currentSection === 'psychological') {
      return psychQuestions[currentQuestionIndex];
    } else if (currentSection === 'values') {
      return valueQuestions[currentQuestionIndex];
    } else {
      return intelligenceQuestions[currentQuestionIndex];
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.age) {
      setStep('test');
    }
  };

  const calculateDiscScores = (answers: Answer[]): DiscScores => {
    const scores: DiscScores = { D: 0, I: 0, S: 0, C: 0 };
    
    answers
      .filter(a => a.section === 'disc')
      .forEach(answer => {
        const letter = answer.answer as keyof DiscScores;
        scores[letter]++;
      });
    
    return scores;
  };

  const calculatePsychologicalTypes = (answers: Answer[]): PsychologicalTypes => {
    const psychAnswers = answers.filter(a => a.section === 'psychological');
    
    const ei = { E: 0, I: 0 };
    const sn = { S: 0, N: 0 };
    const tf = { T: 0, F: 0 };
    const jp = { J: 0, P: 0 };
    
    psychAnswers.forEach(answer => {
      const question = psychQuestions.find(q => q.id === answer.questionId);
      if (!question) return;
      
      const letter = answer.answer as string;
      
      if (question.dimensao === 'E/I') {
        ei[letter as 'E' | 'I']++;
      } else if (question.dimensao === 'S/N') {
        sn[letter as 'S' | 'N']++;
      } else if (question.dimensao === 'T/F') {
        tf[letter as 'T' | 'F']++;
      } else if (question.dimensao === 'J/P') {
        jp[letter as 'J' | 'P']++;
      }
    });
    
    return {
      EI: ei.E >= ei.I ? 'E' : 'I',
      SN: sn.S >= sn.N ? 'S' : 'N',
      TF: tf.T >= tf.F ? 'T' : 'F',
      JP: jp.J >= jp.P ? 'J' : 'P'
    };
  };

  const calculateValueScores = (answers: Answer[]): ValueScores => {
    const scores: ValueScores = {
      Realização: 0,
      Relacionamentos: 0,
      Criatividade: 0,
      Segurança: 0
    };

    answers
      .filter(a => a.section === 'values')
      .forEach(answer => {
        const question = valueQuestions.find(q => q.id === answer.questionId);
        if (!question) return;
        
        const option = question.opcoes.find(o => o.valor === answer.answer);
        if (option) {
          const valor = option.valor as keyof ValueScores;
          scores[valor]++;
        }
      });

    return scores;
  };

  const calculateIntelligenceScores = (answers: Answer[]): IntelligenceScores => {
    const scores: IntelligenceScores = {
      'Lógica-Matemática': 0,
      'Linguística': 0,
      'Espacial': 0,
      'Corporal-Cinestésica': 0,
      'Musical': 0,
      'Interpessoal': 0,
      'Intrapessoal': 0,
      'Naturalista': 0
    };

    answers
      .filter(a => a.section === 'intelligences')
      .forEach(answer => {
        const question = intelligenceQuestions.find(q => q.id === answer.questionId);
        if (!question) return;
        
        const option = question.opcoes.find(o => o.inteligencia === answer.answer);
        if (option) {
          const intel = option.inteligencia as keyof IntelligenceScores;
          scores[intel]++;
        }
      });

    return scores;
  };

  const handleAnswer = (answer: string) => {
    const newAnswer: Answer = {
      questionId: getCurrentQuestion().id,
      section: currentSection,
      answer
    };
    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    // Lógica de navegação entre seções
    if (currentSection === 'disc' && currentQuestionIndex < discQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (currentSection === 'disc' && currentQuestionIndex === discQuestions.length - 1) {
      setCurrentSection('psychological');
      setCurrentQuestionIndex(0);
    } else if (currentSection === 'psychological' && currentQuestionIndex < psychQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (currentSection === 'psychological' && currentQuestionIndex === psychQuestions.length - 1) {
      setCurrentSection('values');
      setCurrentQuestionIndex(0);
    } else if (currentSection === 'values' && currentQuestionIndex < valueQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (currentSection === 'values' && currentQuestionIndex === valueQuestions.length - 1) {
      setCurrentSection('intelligences');
      setCurrentQuestionIndex(0);
    } else if (currentSection === 'intelligences' && currentQuestionIndex < intelligenceQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Teste completo
      saveResults(newAnswers);
      setStep('completion');
    }
  };

  const saveResults = (allAnswers: Answer[]) => {
    const discScores = calculateDiscScores(allAnswers);
    const psychTypes = calculatePsychologicalTypes(allAnswers);
    const valueScores = calculateValueScores(allAnswers);
    const intelligenceScores = calculateIntelligenceScores(allAnswers);
    
    const results = {
      formData,
      answers: allAnswers,
      scores: discScores,
      psychologicalTypes: psychTypes,
      values: valueScores,
      intelligences: intelligenceScores,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('discTestResults', JSON.stringify(results));
  };

  const getProgressPercentage = () => {
    let currentTotal = 0;
    if (currentSection === 'disc') {
      currentTotal = currentQuestionIndex + 1;
    } else if (currentSection === 'psychological') {
      currentTotal = discQuestions.length + currentQuestionIndex + 1;
    } else if (currentSection === 'values') {
      currentTotal = discQuestions.length + psychQuestions.length + currentQuestionIndex + 1;
    } else {
      currentTotal = discQuestions.length + psychQuestions.length + valueQuestions.length + currentQuestionIndex + 1;
    }
    return Math.round((currentTotal / totalQuestions) * 100);
  };

  const currentQuestion = getCurrentQuestion();
  const progress = getProgressPercentage();

  // Formulário Inicial
  if (step === 'form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 shadow-lg border-l-4 border-l-blue-600">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">DISC+ YOU</h1>
          <p className="text-gray-600 mb-6">Descubra seu perfil comportamental completo</p>
          
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Seu nome completo"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="seu.email@exemplo.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Idade</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleFormChange}
                placeholder="Sua idade"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
            >
              Começar Teste (40 perguntas)
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  // Teste
  if (step === 'test' && currentQuestion) {
    const sectionIcons: Record<string, string> = {
      disc: '📊',
      psychological: '🧠',
      values: '💎',
      intelligences: '🎨'
    };
    
    const sectionLabels: Record<string, string> = {
      disc: 'Teoria DISC',
      psychological: 'Tipos Psicológicos',
      values: 'Valores Pessoais',
      intelligences: 'Inteligências Múltiplas'
    };
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-blue-900">
                {sectionIcons[currentSection]} {sectionLabels[currentSection]}
              </h2>
              <span className="text-sm font-semibold text-gray-600">
                Pergunta {answers.length + 1} de {totalQuestions}
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-300 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">{progress}% completo</p>
          </div>

          {/* Pergunta */}
          <Card className="p-8 shadow-lg border-l-4 border-l-blue-600">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              {currentQuestion.pergunta}
            </h3>

            {/* Opções */}
            <div className="space-y-3">
              {currentQuestion.opcoes.map((opcao: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(opcao.letra || opcao.valor || opcao.inteligencia)}
                  className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 flex items-start gap-3"
                >
                  <span className="text-2xl font-bold text-blue-600 min-w-fit">
                    {opcao.letra || '•'}
                  </span>
                  <span className="text-gray-700 font-medium">
                    {opcao.texto}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Conclusão
  if (step === 'completion') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 shadow-lg border-l-4 border-l-green-600 text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-green-900 mb-2">Parabéns!</h1>
          <p className="text-gray-600 mb-6">
            Seu teste foi concluído com sucesso. Estamos analisando seus resultados...
          </p>
          
          <Button
            onClick={() => navigate('/results')}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg"
          >
            Ver Resultado Completo
          </Button>
        </Card>
      </div>
    );
  }

  return null;
}
