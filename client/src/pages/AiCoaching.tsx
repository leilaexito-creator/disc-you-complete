import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MessageCircle, Send, ThumbsUp, ThumbsDown } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  feedback?: 'useful' | 'not_useful' | null;
}

interface CoachingSession {
  id: number;
  title: string;
  description: string;
  objective: string;
  tools: string[];
}

const COACHING_SESSIONS: CoachingSession[] = [
  {
    id: 1,
    title: '🎯 Autoconhecimento',
    description: 'Entenda seus pontos fortes e áreas de desenvolvimento',
    objective: 'Explorar suas características comportamentais únicas',
    tools: ['Reflexão', 'Questionamento poderoso', 'Feedback']
  },
  {
    id: 2,
    title: '💼 Carreira & Propósito',
    description: 'Alinhe sua carreira com seus valores',
    objective: 'Definir objetivos de carreira alinhados com seu perfil',
    tools: ['Planejamento', 'Análise de oportunidades', 'Mentoria']
  },
  {
    id: 3,
    title: '🤝 Relacionamentos',
    description: 'Melhore suas relações interpessoais',
    objective: 'Desenvolver habilidades de comunicação e empatia',
    tools: ['Empatia', 'Comunicação assertiva', 'Resolução de conflitos']
  },
  {
    id: 4,
    title: '💪 Resiliência',
    description: 'Desenvolva força emocional',
    objective: 'Fortalecer sua capacidade de lidar com desafios',
    tools: ['Mindfulness', 'Reframing', 'Autocompaixão']
  },
  {
    id: 5,
    title: '🎓 Aprendizado Contínuo',
    description: 'Cultive hábitos de crescimento',
    objective: 'Criar plano de desenvolvimento pessoal',
    tools: ['Aprendizagem ativa', 'Reflexão', 'Prática deliberada']
  },
  {
    id: 6,
    title: '🌟 Liderança Pessoal',
    description: 'Desenvolva sua liderança interna',
    objective: 'Fortalecer sua influência e presença',
    tools: ['Visão', 'Autenticidade', 'Integridade']
  },
  {
    id: 7,
    title: '⚖️ Equilíbrio Vida-Trabalho',
    description: 'Harmonize suas prioridades',
    objective: 'Criar vida mais equilibrada e satisfatória',
    tools: ['Planejamento', 'Priorização', 'Bem-estar']
  },
  {
    id: 8,
    title: '🚀 Ação & Resultados',
    description: 'Transforme aprendizados em ação',
    objective: 'Criar plano de ação concreto',
    tools: ['Goal setting', 'Accountability', 'Acompanhamento']
  },
  {
    id: 9,
    title: '💡 Criatividade & Inovação',
    description: 'Desbloqueie seu potencial criativo',
    objective: 'Desenvolver pensamento inovador',
    tools: ['Brainstorming', 'Design thinking', 'Experimentação']
  },
  {
    id: 10,
    title: '🎁 Integração & Celebração',
    description: 'Consolide seus aprendizados',
    objective: 'Celebrar progresso e planejar futuro',
    tools: ['Reflexão', 'Celebração', 'Visão futura']
  }
];

export default function AiCoaching() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: '👋 Olá! Sou sua assistente de IA. Estou aqui para conversar com você sobre o que quiser - carreira, desenvolvimento pessoal, desafios, sonhos, vida... Pode me fazer perguntas, contar sobre você, ou explorar qualquer tema que esteja em sua mente. Qual é o seu nome?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [inCoaching, setInCoaching] = useState(false);
  const [currentSession, setCurrentSession] = useState<CoachingSession | null>(null);
  const [feedback, setFeedback] = useState<{ [key: string]: 'useful' | 'not_useful' | null }>({});
  const [qualityStats, setQualityStats] = useState({ useful: 0, total: 0, notUseful: 0 });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Chamar backend Python com OpenAI API
      const response = await fetch('/api/mentoria-individual', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mensagem: input,
          sessao_atual: currentSession?.id || null,
          historico: messages.map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Erro ao conectar com a IA');
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.resposta || 'Desculpe, houve um erro ao processar sua mensagem.'
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Erro:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Desculpe, houve um erro ao processar sua mensagem. Tente novamente.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = (messageId: string, type: 'useful' | 'not_useful') => {
    setFeedback(prev => ({
      ...prev,
      [messageId]: prev[messageId] === type ? null : type
    }));

    setQualityStats(prev => {
      const oldFeedback = feedback[messageId];
      let useful = prev.useful;
      let notUseful = prev.notUseful;
      let total = prev.total;

      if (oldFeedback === 'useful') useful--;
      if (oldFeedback === 'not_useful') notUseful--;

      if (type === 'useful') useful++;
      if (type === 'not_useful') notUseful++;

      total = useful + notUseful;

      return {
        useful,
        total,
        notUseful
      };
    });
  };

  const startCoaching = (session: CoachingSession) => {
    setInCoaching(true);
    setCurrentSession(session);
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: `🎯 **${session.title}**\n\n📌 Objetivo: ${session.objective}\n\n🛠️ Ferramentas: ${session.tools.join(', ')}\n\nVamos explorar isso juntos! Qual é seu maior desafio relacionado a este tema?`
      }
    ]);
  };

  const exitCoaching = () => {
    setInCoaching(false);
    setCurrentSession(null);
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: '👋 Voltamos ao chat livre! Pode continuar conversando comigo sobre qualquer coisa. O que você gostaria de explorar agora?'
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-teal-900 mb-2">🤖 Mentoria com IA</h1>
          <p className="text-gray-600">Chat Conversacional + 10 Sessões de Coaching Estruturadas</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Principal */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col border-2 border-teal-200">
              {/* Header */}
              <div className="bg-teal-600 text-white p-4 rounded-t-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-6 h-6" />
                    <div>
                      <h2 className="font-bold">Chat Conversacional</h2>
                      <p className="text-sm text-teal-100">Conversa natural e genuína - sem respostas prontas</p>
                    </div>
                  </div>
                  {inCoaching && (
                    <Button
                      onClick={exitCoaching}
                      size="sm"
                      variant="secondary"
                      className="bg-white text-teal-600 hover:bg-teal-50"
                    >
                      Sair do Coaching
                    </Button>
                  )}
                </div>
              </div>

              {/* Mensagens */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.role === 'user'
                            ? 'bg-teal-600 text-white rounded-br-none'
                            : 'bg-gray-200 text-gray-900 rounded-bl-none'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </div>

                    {/* Feedback Buttons */}
                    {message.role === 'assistant' && (
                      <div className="flex gap-2 px-4">
                        <Button
                          size="sm"
                          variant={feedback[message.id] === 'useful' ? 'default' : 'outline'}
                          onClick={() => handleFeedback(message.id, 'useful')}
                          className={feedback[message.id] === 'useful' ? 'bg-green-600 hover:bg-green-700' : ''}
                        >
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          Útil
                        </Button>
                        <Button
                          size="sm"
                          variant={feedback[message.id] === 'not_useful' ? 'default' : 'outline'}
                          onClick={() => handleFeedback(message.id, 'not_useful')}
                          className={feedback[message.id] === 'not_useful' ? 'bg-red-600 hover:bg-red-700' : ''}
                        >
                          <ThumbsDown className="w-4 h-4 mr-1" />
                          Não útil
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg rounded-bl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={sendMessage} className="border-t border-teal-200 p-4 flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  disabled={loading}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-teal-600 hover:bg-teal-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </Card>
          </div>

          {/* Sidebar - Sessões de Coaching */}
          <div className="space-y-4">
            {/* Qualidade da Conversa */}
            <Card className="p-4 border-2 border-teal-200">
              <h3 className="font-bold text-teal-900 mb-3 flex items-center gap-2">
                📊 Qualidade da Conversa
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Útil</span>
                  <span className="font-bold text-green-600">{qualityStats.useful}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total</span>
                  <span className="font-bold text-gray-900">{qualityStats.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Não útil</span>
                  <span className="font-bold text-red-600">{qualityStats.notUseful}</span>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-sm text-gray-600">Taxa de satisfação:</p>
                  <p className="text-2xl font-bold text-teal-600">
                    {qualityStats.total === 0 ? '0' : Math.round((qualityStats.useful / qualityStats.total) * 100)}%
                  </p>
                </div>
              </div>
            </Card>

            {/* Sessões de Coaching */}
            {!inCoaching ? (
              <div>
                <Button
                  onClick={() => setInCoaching(true)}
                  className="w-full bg-teal-600 hover:bg-teal-700 mb-4"
                >
                  🎯 Iniciar 10 Sessões de Coaching
                </Button>
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {COACHING_SESSIONS.map((session) => (
                    <Button
                      key={session.id}
                      onClick={() => startCoaching(session)}
                      variant="outline"
                      className="w-full justify-start text-left h-auto py-2 px-3 border-teal-200 hover:bg-teal-50"
                    >
                      <div className="text-sm">
                        <p className="font-semibold text-teal-900">{session.title}</p>
                        <p className="text-xs text-gray-600">{session.description}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <Card className="p-4 border-2 border-teal-200 bg-teal-50">
                <h3 className="font-bold text-teal-900 mb-2">{currentSession?.title}</h3>
                <p className="text-sm text-gray-700 mb-3">{currentSession?.objective}</p>
                <Button
                  onClick={exitCoaching}
                  variant="outline"
                  className="w-full border-teal-300 text-teal-700 hover:bg-white"
                >
                  Voltar ao Chat Livre
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
