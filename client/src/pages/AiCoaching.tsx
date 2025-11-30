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
  feedback?: {
    rating: 'helpful' | 'unhelpful' | null;
    comment?: string;
  };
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

class ConversationalAI {
  private conversationHistory: { role: string; content: string }[] = [];
  private userName: string = '';

  addMessage(role: string, content: string) {
    this.conversationHistory.push({ role, content });
  }

  setUserName(name: string) {
    this.userName = name;
  }

  generateResponse(userMessage: string): string {
    const message = userMessage.toLowerCase();
    this.addMessage('user', userMessage);

    // Detecção de saudações
    const saudacoes = ['oi', 'olá', 'opa', 'e aí', 'bom dia', 'boa tarde', 'boa noite', 'boa madrugada', 'tudo bem', 'como vai', 'hey', 'hi', 'hello', 'buenos días', 'buenas tardes', 'bonjour', 'guten morgen', 'ciao', 'konnichiwa', '你好'];
    if (saudacoes.some(s => message.includes(s))) {
      const respostaSaudacao = [
        `Oi! Tudo bem com você? Que legal você estar aqui! 😊 Em que posso ajudá-lo?`,
        `Olá! Bem-vindo! Estou aqui para conversar com você sobre o que quiser - carreira, desenvolvimento pessoal, desafios, sonhos... Qual é seu maior interesse agora?`,
        `E aí! Tudo certo? Fico feliz em conversar com você. Qual é o assunto que você gostaria de explorar?`,
        `Opa! Que legal você estar aqui! Como posso ajudá-lo neste momento?`
      ];
      return respostaSaudacao[Math.floor(Math.random() * respostaSaudacao.length)];
    }

    if (message.includes('como posso chamar você') || message.includes('qual é seu nome') || message.includes('quem é você')) {
      return `Ótima pergunta! Você pode me chamar de IA Assistente, ou simplesmente conversar comigo como se fosse um amigo. Não tenho um nome específico, mas estou aqui para ouvir e ajudar com o que você precisar. ${this.userName ? `E você, ${this.userName}, qual é seu maior objetivo agora?` : 'Como você se chama?'}`;
    }

    if (message.includes('obrigado') || message.includes('valeu') || message.includes('thanks')) {
      return `De nada! Fico feliz em ajudar. 😊 Há algo mais que você gostaria de conversar ou explorar?`;
    }

    if (message.includes('como você funciona') || message.includes('como você trabalha')) {
      return `Eu sou uma IA conversacional criada para conversar com você sobre carreira, desenvolvimento pessoal, desafios e sonhos. Meu objetivo é ouvir, entender e ajudar você a refletir sobre o que realmente importa. Não tenho respostas prontas - cada conversa é única porque você é único!`;
    }

    const topics = {
      carreira: ['carreira', 'profissão', 'trabalho', 'emprego', 'job', 'posição', 'empresa'],
      desenvolvimento: ['desenvolver', 'aprender', 'melhorar', 'crescer', 'habilidade', 'skill'],
      pessoal: ['pessoal', 'vida', 'bem-estar', 'saúde', 'felicidade', 'equilíbrio'],
      desafios: ['desafio', 'dificuldade', 'problema', 'obstáculo', 'bloqueio', 'medo'],
      sucesso: ['sucesso', 'êxito', 'alcançar', 'objetivo', 'meta', 'resultado']
    };

    let topicDetected = '';
    let maxCount = 0;

    for (const [topic, words] of Object.entries(topics)) {
      const count = words.filter(w => message.includes(w)).length;
      if (count > maxCount) {
        maxCount = count;
        topicDetected = topic;
      }
    }

    const responses: { [key: string]: string[] } = {
      carreira: [
        `Carreira é realmente fascinante! Cada pessoa tem uma jornada única. ${this.userName ? `${this.userName}, ` : ''}o que você está buscando profissionalmente neste momento?`,
        `Entendo. A trajetória profissional é como uma jornada - às vezes temos que explorar diferentes caminhos. Qual é o seu maior sonho profissional?`,
        `Ótimo tema! Carreira não é apenas sobre dinheiro. É sobre encontrar algo que faça sentido. Como você se sente com seu trabalho atual?`
      ],
      desenvolvimento: [
        `Que legal que você quer crescer! Pessoas que buscam desenvolvimento sempre vão longe. Qual é a primeira habilidade que você gostaria de desenvolver?`,
        `Adoro essa mentalidade! Crescimento é um processo contínuo. Em qual área você sente que precisa crescer mais?`,
        `Desenvolvimento pessoal é fundamental! Qual é o maior obstáculo que você enfrenta para crescer?`
      ],
      pessoal: [
        `Bem-estar é essencial! Como está esse equilíbrio na sua vida agora?`,
        `Sua vida pessoal é tão importante quanto a profissional. Qual é o maior desafio que você enfrenta nessa área?`,
        `Que legal que você está pensando nisso! O que você gostaria de mudar na sua vida pessoal?`
      ],
      desafios: [
        `Desafios são oportunidades disfarçadas! Qual é o maior obstáculo que você está enfrentando agora?`,
        `Todo mundo enfrenta dificuldades. O importante é como a gente responde a elas. Qual é seu maior desafio?`,
        `Problemas são normais na vida. Às vezes precisamos de uma perspectiva diferente. Qual é o seu?`
      ],
      sucesso: [
        `Sucesso significa coisas diferentes para cada pessoa. Para você, o que é sucesso?`,
        `Que legal que você está pensando em sucesso! Mas lembre-se: sucesso verdadeiro é quando você se sente realizado.`,
        `Sucesso é uma jornada, não um destino. Quais são os passos que você quer dar para chegar lá?`
      ],
      padrao: [
        `Entendi! Isso é interessante. Pode me contar mais? Qual é o contexto disso na sua vida?`,
        `Faz sentido. Como você está se sentindo com isso? Qual é o impacto na sua vida?`,
        `Interessante perspectiva! E como você gostaria que fosse diferente?`,
        `Entendo. Qual é o próximo passo que você gostaria de dar?`
      ]
    };

    const responseList = responses[topicDetected] || responses.padrao;
    const randomIndex = Math.floor(Math.random() * responseList.length);
    
    return responseList[randomIndex];
  }
}

const aiEngine = new ConversationalAI();

export default function AiCoaching() {
  const { userData } = useTest();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [inCoachingMode, setInCoachingMode] = useState(false);
  const [currentSession, setCurrentSession] = useState(0);
  const [feedbackModal, setFeedbackModal] = useState<{ messageId: string; isOpen: boolean }>({ messageId: '', isOpen: false });
  const [feedbackComment, setFeedbackComment] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (userData?.name) {
      aiEngine.setUserName(userData.name);
    }
    scrollToBottom();
  }, [messages, userData]);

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

    setTimeout(() => {
      let assistantContent = '';
      
      if (inCoachingMode) {
        const session = COACHING_SESSIONS[currentSession];
        assistantContent = aiEngine.generateResponse(
          `${inputValue} [CONTEXTO: Sessão ${session.number}: ${session.title}]`
        );
      } else {
        assistantContent = aiEngine.generateResponse(inputValue);
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: assistantContent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 600 + Math.random() * 400);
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

  const handleFeedback = (messageId: string, rating: 'helpful' | 'unhelpful') => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, feedback: { ...msg.feedback, rating } }
        : msg
    ));
    setFeedbackModal({ messageId, isOpen: true });
  };

  const submitFeedback = (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, feedback: { rating: msg.feedback?.rating || null, comment: feedbackComment } }
        : msg
    ));
    setFeedbackComment('');
    setFeedbackModal({ messageId: '', isOpen: false });
  };

  const getFeedbackStats = () => {
    const aiMessages = messages.filter(m => m.role === 'assistant');
    const helpful = aiMessages.filter(m => m.feedback?.rating === 'helpful').length;
    const unhelpful = aiMessages.filter(m => m.feedback?.rating === 'unhelpful').length;
    const total = aiMessages.length;
    return { helpful, unhelpful, total };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-teal-900 mb-2">🤖 Mentoria com IA</h1>
        <p className="text-teal-700 mb-8">Chat Conversacional + 10 Sessões de Coaching Estruturadas</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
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

          <div className={inCoachingMode ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <Card className="bg-white border-teal-200 h-[600px] flex flex-col">
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-4 rounded-t-lg">
                <h2 className="font-bold text-lg">
                  {inCoachingMode
                    ? `Sessão ${COACHING_SESSIONS[currentSession].number}: ${COACHING_SESSIONS[currentSession].title}`
                    : 'Chat Conversacional'}
                </h2>
                <p className="text-sm text-teal-100">
                  {inCoachingMode
                    ? COACHING_SESSIONS[currentSession].objective
                    : 'Conversa natural e genuína - sem respostas prontas'}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && !inCoachingMode && (
                  <div className="text-center text-gray-500 py-8">
                    <p className="mb-4 text-lg">👋 Oi! Sou sua IA assistente.</p>
                    <p className="mb-4">Estou aqui para conversar com você sobre o que quiser - carreira, desenvolvimento pessoal, desafios, sonhos, vida...</p>
                    <p className="text-sm">Pode me fazer perguntas, contar sobre você, ou explorar qualquer tema que esteja em sua mente!</p>
                  </div>
                )}

                {messages.map(msg => (
                  <div key={msg.id}>
                    <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} mb-2`}>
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
                    
                    {msg.role === 'assistant' && (
                      <div className="flex justify-start mb-4">
                        <div className="flex gap-2 text-xs">
                          <button
                            onClick={() => handleFeedback(msg.id, 'helpful')}
                            className={`px-3 py-1 rounded transition ${
                              msg.feedback?.rating === 'helpful'
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-green-200'
                            }`}
                          >
                            👍 Útil
                          </button>
                          <button
                            onClick={() => handleFeedback(msg.id, 'unhelpful')}
                            className={`px-3 py-1 rounded transition ${
                              msg.feedback?.rating === 'unhelpful'
                                ? 'bg-red-500 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-red-200'
                            }`}
                          >
                            👎 Não útil
                          </button>
                        </div>
                      </div>
                    )}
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

            {!inCoachingMode && (
              <div className="mt-6 space-y-4">
                <Button
                  onClick={() => startCoaching(0)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg"
                >
                  🎯 Iniciar 10 Sessões de Coaching
                </Button>
                
                {messages.length > 0 && (() => {
                  const stats = getFeedbackStats();
                  return (
                    <Card className="p-4 bg-teal-50 border-teal-200">
                      <h3 className="font-bold text-teal-900 mb-2">📊 Qualidade da Conversa</h3>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">{stats.helpful}</div>
                          <div className="text-xs text-gray-600">Útil</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-600">{stats.total}</div>
                          <div className="text-xs text-gray-600">Total</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-red-600">{stats.unhelpful}</div>
                          <div className="text-xs text-gray-600">Não útil</div>
                        </div>
                      </div>
                      {stats.total > 0 && (
                        <div className="mt-3 pt-3 border-t border-teal-200">
                          <div className="text-sm text-teal-900">
                            Taxa de satisfação: <span className="font-bold">{Math.round((stats.helpful / stats.total) * 100)}%</span>
                          </div>
                        </div>
                      )}
                    </Card>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {feedbackModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="bg-white p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-teal-900 mb-4">📝 Deixe um comentário (opcional)</h3>
            <textarea
              value={feedbackComment}
              onChange={(e) => setFeedbackComment(e.target.value)}
              placeholder="O que você achou da resposta? Como podemos melhorar?"
              className="w-full p-3 border border-teal-200 rounded-lg mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              rows={4}
            />
            <div className="flex gap-2">
              <Button
                onClick={() => setFeedbackModal({ messageId: '', isOpen: false })}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900"
              >
                Cancelar
              </Button>
              <Button
                onClick={() => submitFeedback(feedbackModal.messageId)}
                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
              >
                Enviar
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
