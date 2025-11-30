import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTest } from '@/contexts/TestContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const COACHING_SESSIONS = [
  {
    number: 1,
    title: 'Autoconhecimento e Mapeamento de Valores',
    objective: 'Entender seu perfil DISC profundamente e alinhar com seus valores',
    tools: ['Wheel of Life', 'Mapa de Valores', 'Análise SWOT'],
    homework: 'Escrever 3 objetivos de carreira para os próximos 5 anos',
    recommendations: ['Livro: "Mindset" - Carol Dweck', 'Filme: "A Rede Social"']
  },
  {
    number: 2,
    title: 'Desenvolvimento de Habilidades Profissionais',
    objective: 'Identificar gaps de habilidades e criar plano de desenvolvimento',
    tools: ['Skills Matrix', 'Gap Analysis', 'Learning Plan'],
    homework: 'Escolher 3 habilidades para desenvolver e criar timeline',
    recommendations: ['Livro: "Hábitos Atômicos" - James Clear', 'Curso: LinkedIn Learning']
  },
  {
    number: 3,
    title: 'Comunicação Efetiva e Liderança',
    objective: 'Melhorar habilidades de comunicação e liderança',
    tools: ['Communication Audit', 'Feedback 360', 'Leadership Assessment'],
    homework: 'Praticar apresentação e receber feedback',
    recommendations: ['Livro: "Comunicação Não-Violenta" - Marshall Rosenberg', 'TED Talk: Simon Sinek']
  },
  {
    number: 4,
    title: 'Gestão de Carreira e Networking',
    objective: 'Estratégia de carreira e construção de rede profissional',
    tools: ['Career Timeline', 'Networking Plan', 'Personal Branding'],
    homework: 'Conectar com 10 profissionais da sua área',
    recommendations: ['Livro: "Nunca Coma Sozinho" - Keith Ferrazzi', 'LinkedIn Profile Optimization']
  },
  {
    number: 5,
    title: 'Resolução de Conflitos e Inteligência Emocional',
    objective: 'Desenvolver inteligência emocional e habilidades de resolução de conflitos',
    tools: ['Emotional Intelligence Assessment', 'Conflict Resolution Framework'],
    homework: 'Aplicar técnicas de resolução em um conflito real',
    recommendations: ['Livro: "Inteligência Emocional" - Daniel Goleman', 'Meditação Mindfulness']
  },
  {
    number: 6,
    title: 'Empreendedorismo e Inovação',
    objective: 'Explorar oportunidades de empreendedorismo e inovação',
    tools: ['Business Model Canvas', 'Lean Startup', 'Innovation Workshop'],
    homework: 'Desenvolver ideia de negócio ou projeto inovador',
    recommendations: ['Livro: "A Startup Enxuta" - Eric Ries', 'Documentário: "The Founder"']
  },
  {
    number: 7,
    title: 'Equilíbrio Vida-Trabalho e Bem-estar',
    objective: 'Criar estratégia de equilíbrio e bem-estar pessoal',
    tools: ['Work-Life Balance Assessment', 'Wellness Plan', 'Time Management'],
    homework: 'Implementar 3 práticas de bem-estar por 2 semanas',
    recommendations: ['Livro: "O Poder do Hábito" - Charles Duhigg', 'App: Headspace']
  },
  {
    number: 8,
    title: 'Preparação para Entrevistas e Negociação',
    objective: 'Técnicas de entrevista e negociação salarial',
    tools: ['Interview Preparation', 'Salary Negotiation', 'Mock Interview'],
    homework: 'Fazer mock interview e praticar respostas',
    recommendations: ['Livro: "Nunca Divida a Diferença" - Chris Voss', 'YouTube: Interview Tips']
  },
  {
    number: 9,
    title: 'Adaptação a Mudanças e Resiliência',
    objective: 'Desenvolver resiliência e capacidade de adaptação',
    tools: ['Change Management', 'Resilience Building', 'Scenario Planning'],
    homework: 'Refletir sobre mudanças passadas e aprendizados',
    recommendations: ['Livro: "Antifragile" - Nassim Taleb', 'Podcast: TED Talks Daily']
  },
  {
    number: 10,
    title: 'Plano de Ação e Próximos Passos',
    objective: 'Consolidar aprendizados e criar plano de ação concreto',
    tools: ['Action Plan', 'Goal Setting', 'Accountability System'],
    homework: 'Implementar plano de ação e revisar mensalmente',
    recommendations: ['Livro: "Objetivos Radicais" - John Doerr', 'Mentoria Contínua']
  }
];

// Respostas inteligentes da IA
const generateAIResponse = (userMessage: string, inCoachingMode: boolean, sessionNumber?: number): string => {
  const msg = userMessage.toLowerCase();
  
  // Respostas contextuais
  const responses = [
    // Saudações
    ...(msg.includes('olá') || msg.includes('oi') || msg.includes('hey') ? [
      'Olá! 👋 Fico feliz em te conhecer! Como posso ajudá-lo com sua carreira ou desenvolvimento pessoal?',
      'Oi! Bem-vindo! 😊 Estou aqui para apoiar sua jornada profissional. O que você gostaria de explorar?'
    ] : []),
    
    // Carreira
    ...(msg.includes('carreira') || msg.includes('profissional') || msg.includes('trabalho') ? [
      'Ótima pergunta! 🎯 Sua carreira é uma jornada contínua de aprendizado e crescimento. Posso ajudá-lo a:\n\n✓ Identificar seus pontos fortes\n✓ Alinhar com seus valores\n✓ Encontrar oportunidades alinhadas\n✓ Desenvolver habilidades essenciais\n\nPor onde você gostaria de começar?',
      'A carreira é muito mais que um emprego - é sobre impacto e propósito! 💼 Vamos explorar:\n\n1. Seus valores e objetivos\n2. Seus pontos fortes (perfil DISC)\n3. Oportunidades de mercado\n4. Plano de desenvolvimento\n\nO que mais te interessa agora?'
    ] : []),
    
    // Habilidades
    ...(msg.includes('habilidade') || msg.includes('skill') || msg.includes('competência') ? [
      'Excelente foco! 🚀 As habilidades são o que te diferencia no mercado. Vamos trabalhar em:\n\n📚 Hard Skills (técnicas)\n🤝 Soft Skills (comportamentais)\n💡 Habilidades de liderança\n🎯 Habilidades estratégicas\n\nQual área você quer desenvolver?',
      'As habilidades certas abrem portas! 🔑 Posso ajudá-lo a:\n\n✓ Identificar gaps\n✓ Criar plano de desenvolvimento\n✓ Encontrar recursos de aprendizado\n✓ Acompanhar progresso\n\nVamos começar?'
    ] : []),
    
    // Liderança
    ...(msg.includes('liderança') || msg.includes('líder') || msg.includes('gerenciar') ? [
      'Liderança é uma jornada de autoconhecimento! 🌟 Vamos explorar:\n\n👥 Seu estilo de liderança\n💪 Seus pontos fortes como líder\n🎯 Áreas para desenvolvimento\n🚀 Estratégias de influência\n\nComo você se vê como líder?',
      'Ser líder é servir! 💼 Podemos trabalhar em:\n\n✓ Comunicação efetiva\n✓ Tomada de decisão\n✓ Gestão de conflitos\n✓ Inspiração de equipes\n\nO que mais te desafia?'
    ] : []),
    
    // Valores
    ...(msg.includes('valor') || msg.includes('propósito') || msg.includes('significado') ? [
      'Que pergunta profunda! 🎭 Seus valores são a bússola da sua carreira. Vamos explorar:\n\n💎 O que realmente importa para você?\n🎯 Como alinhar trabalho com valores?\n🌟 Encontrar propósito profissional\n✨ Criar impacto significativo\n\nQual valor é mais importante para você?',
      'Viver alinhado com seus valores é fundamental! 🌈 Podemos descobrir:\n\n✓ Seus valores centrais\n✓ Como eles se refletem na carreira\n✓ Oportunidades alinhadas\n✓ Plano de vida significativa\n\nVamos conversar sobre isso?'
    ] : []),
    
    // Coaching
    ...(inCoachingMode ? [
      'Ótimo! Estamos na Sessão ' + (sessionNumber || 1) + '. 🎯 Vamos explorar isso juntos através de perguntas poderosas:\n\n1. O que você está sentindo agora?\n2. O que você gostaria que fosse diferente?\n3. Que ações você pode tomar?\n\nCome a responder a primeira pergunta?',
      'Excelente observação! 💡 Como coach, minha função é ajudá-lo a encontrar suas próprias respostas. Vamos aprofundar:\n\n→ Por que isso é importante para você?\n→ Como isso afeta sua carreira?\n→ Que passos você pode dar?\n\nO que você acha?'
    ] : []),
    
    // Dúvidas
    ...(msg.includes('não sei') || msg.includes('confuso') || msg.includes('dúvida') || msg.includes('incerto') ? [
      'É completamente normal sentir-se assim! 🤝 A incerteza é o primeiro passo para a descoberta. Vamos:\n\n1. Explorar o que você já sabe\n2. Identificar as dúvidas específicas\n3. Criar um plano claro\n\nQual é sua maior dúvida agora?',
      'Dúvidas são oportunidades de aprendizado! 🌱 Vamos esclarecer:\n\n✓ Qual é exatamente a dúvida?\n✓ O que você já tentou?\n✓ Qual seria o resultado ideal?\n\nMe conta mais!'
    ] : []),
    
    // Sucesso/Vitória
    ...(msg.includes('consegui') || msg.includes('sucesso') || msg.includes('vitória') || msg.includes('legal') ? [
      'Parabéns! 🎉 Isso é incrível! Celebrar pequenas vitórias é essencial. Agora:\n\n→ Como você se sente?\n→ O que você aprendeu?\n→ Como replicar esse sucesso?\n\nVamos consolidar esse aprendizado?',
      'Que legal! 🌟 Você está no caminho certo! Vamos:\n\n✓ Reconhecer o progresso\n✓ Entender o que funcionou\n✓ Aplicar em outras áreas\n\nComo você está se sentindo?'
    ] : []),
    
    // Padrão
    'Ótima pergunta! 🤔 Vou ajudá-lo a explorar isso. Para entender melhor:\n\n1. O que especificamente você quer saber?\n2. Como isso afeta você agora?\n3. Qual seria o resultado ideal?\n\nMe conta mais detalhes!'
  ];
  
  // Retornar resposta aleatória do array
  const validResponses = responses.filter(r => r && r.length > 0);
  return validResponses.length > 0 
    ? validResponses[Math.floor(Math.random() * validResponses.length)]
    : 'Entendi! 💭 Essa é uma perspectiva interessante. Como você gostaria de explorar isso? Posso ajudá-lo a:\n\n✓ Entender melhor\n✓ Encontrar soluções\n✓ Criar um plano de ação\n\nVamos começar?';
};

export default function AiCoaching() {
  const { userData } = useTest();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [inCoachingMode, setInCoachingMode] = useState(false);
  const [currentSession, setCurrentSession] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    // Simular delay de resposta
    setTimeout(() => {
      const aiResponse = generateAIResponse(
        inputValue,
        inCoachingMode,
        inCoachingMode ? COACHING_SESSIONS[currentSession].number : undefined
      );

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 800);
  };

  const startCoaching = (sessionIndex: number) => {
    setInCoachingMode(true);
    setCurrentSession(sessionIndex);
    setMessages([{
      id: Date.now().toString(),
      role: 'assistant',
      content: `🎯 Bem-vindo à Sessão ${COACHING_SESSIONS[sessionIndex].number}: ${COACHING_SESSIONS[sessionIndex].title}!\n\n📌 Objetivo: ${COACHING_SESSIONS[sessionIndex].objective}\n\n🛠️ Ferramentas: ${COACHING_SESSIONS[sessionIndex].tools.join(', ')}\n\nComo posso ajudá-lo nesta sessão?`,
      timestamp: new Date()
    }]);
  };

  const exitCoaching = () => {
    setInCoachingMode(false);
    setMessages([]);
    setCurrentSession(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-teal-900 mb-2">🤖 Mentoria com IA</h1>
        <p className="text-teal-700 mb-8">Chat com IA + 10 Sessões de Coaching Estruturadas</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar com Sessões (apenas em modo coaching) */}
          {inCoachingMode && (
            <div className="lg:col-span-1">
              <Card className="p-4 bg-white border-teal-200">
                <h3 className="font-bold text-teal-900 mb-4">Sessões de Coaching</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {COACHING_SESSIONS.map((session, idx) => (
                    <button
                      key={idx}
                      onClick={() => startCoaching(idx)}
                      className={`w-full text-left p-2 rounded transition ${
                        currentSession === idx
                          ? 'bg-teal-500 text-white'
                          : 'bg-teal-50 text-teal-900 hover:bg-teal-100'
                      }`}
                    >
                      <div className="text-sm font-semibold">Sessão {session.number}</div>
                      <div className="text-xs truncate">{session.title}</div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={exitCoaching}
                  className="w-full mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                >
                  ← Sair do Coaching
                </button>
              </Card>
            </div>
          )}

          {/* Chat Principal */}
          <div className={inCoachingMode ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <Card className="bg-white border-teal-200 h-[600px] flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-4 rounded-t-lg">
                <h2 className="font-bold text-lg">
                  {inCoachingMode
                    ? `Sessão ${COACHING_SESSIONS[currentSession].number}: ${COACHING_SESSIONS[currentSession].title}`
                    : 'Chat com IA'}
                </h2>
                <p className="text-sm text-teal-100">
                  {inCoachingMode
                    ? COACHING_SESSIONS[currentSession].objective
                    : 'Converse livremente com nossa IA'}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && !inCoachingMode && (
                  <div className="text-center text-gray-500 py-8">
                    <p className="mb-4 text-lg">👋 Olá! Sou sua IA assistente.</p>
                    <p className="mb-4">Você pode conversar comigo sobre qualquer coisa relacionada à sua carreira!</p>
                    <p className="text-sm">Ou clique em "Iniciar Coaching" para entrar nas 10 sessões estruturadas.</p>
                  </div>
                )}

                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-teal-500 text-white rounded-br-none'
                          : 'bg-gray-100 text-gray-900 rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg rounded-bl-none">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-teal-200 p-4 bg-gray-50 rounded-b-lg">
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Digite sua mensagem..."
                    disabled={loading}
                    className="flex-1 border-teal-200"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={loading || !inputValue.trim()}
                    className="bg-teal-500 hover:bg-teal-600 text-white"
                  >
                    Enviar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Botão para iniciar coaching (fora do chat) */}
            {!inCoachingMode && (
              <div className="mt-6">
                <Button
                  onClick={() => startCoaching(0)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg"
                >
                  🎯 Iniciar 10 Sessões de Coaching
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
