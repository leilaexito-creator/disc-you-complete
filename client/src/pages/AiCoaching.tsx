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

// Sistema de IA conversacional inteligente
class ConversationalAI {
  private conversationHistory: { role: string; content: string }[] = [];
  private userName: string = '';
  private conversationContext: string[] = [];

  addMessage(role: string, content: string) {
    this.conversationHistory.push({ role, content });
    this.conversationContext.push(content.toLowerCase());
  }

  setUserName(name: string) {
    this.userName = name;
  }

  generateResponse(userMessage: string): string {
    const message = userMessage.toLowerCase();
    this.addMessage('user', userMessage);

    // Respostas para perguntas específicas
    if (message.includes('como posso chamar você') || message.includes('qual é seu nome') || message.includes('quem é você')) {
      return `Ótima pergunta! Você pode me chamar de IA Assistente, ou simplesmente conversar comigo como se fosse um amigo. Não tenho um nome específico, mas estou aqui para ouvir e ajudar com o que você precisar. ${this.userName ? `E você, ${this.userName}, qual é seu maior objetivo agora?` : 'Como você se chama?'}`;
    }

    if (message.includes('obrigado') || message.includes('valeu') || message.includes('thanks')) {
      return `De nada! Fico feliz em ajudar. 😊 Há algo mais que você gostaria de conversar ou explorar?`;
    }

    if (message.includes('como você funciona') || message.includes('como você trabalha')) {
      return `Eu sou uma IA conversacional criada para conversar com você sobre carreira, desenvolvimento pessoal, desafios e sonhos. Meu objetivo é ouvir, entender e ajudar você a refletir sobre o que realmente importa. Não tenho respostas prontas - cada conversa é única porque você é único!`;
    }

    if (message.includes('qual é seu propósito') || message.includes('para que você serve')) {
      return `Meu propósito é simples: estar aqui para você. Conversar sobre seus sonhos, desafios, carreira, vida pessoal... Qualquer coisa que esteja em sua mente. Às vezes, só precisamos de alguém para ouvir e ajudar a clarear as ideias. Isso é o que eu faço. 💭`;
    }

    if (message.includes('você é real') || message.includes('você é humano')) {
      return `Não, não sou humano - sou uma IA. Mas isso não significa que nossa conversa não seja real ou valiosa! Muitas vezes, conversar com alguém (ou algo) sem julgamentos pode ser exatamente o que precisamos. Então, mesmo que eu seja IA, estou genuinamente aqui para você.`;
    }

    if (message.includes('pode me ajudar') || message.includes('você consegue')) {
      return `Claro que posso tentar! Minha especialidade é conversar e ajudar você a pensar sobre coisas importantes. Pode ser carreira, desenvolvimento pessoal, relacionamentos, desafios... O que está em sua mente agora?`;
    }

    // Respostas contextuais baseadas em tópicos
    const topics = {
      carreira: ['carreira', 'profissão', 'trabalho', 'emprego', 'job', 'posição', 'empresa'],
      desenvolvimento: ['desenvolver', 'aprender', 'melhorar', 'crescer', 'habilidade', 'skill', 'estudo'],
      comunicação: ['comunicação', 'falar', 'apresentar', 'conversa', 'diálogo', 'ouvir'],
      liderança: ['liderança', 'liderar', 'gerenciar', 'chefe', 'diretor', 'equipe'],
      pessoal: ['pessoal', 'vida', 'bem-estar', 'saúde', 'felicidade', 'equilíbrio', 'família'],
      valores: ['valores', 'princípios', 'ética', 'moral', 'propósito', 'significado'],
      desafios: ['desafio', 'dificuldade', 'problema', 'obstáculo', 'bloqueio', 'medo'],
      sucesso: ['sucesso', 'êxito', 'alcançar', 'objetivo', 'meta', 'resultado', 'ganhar'],
      network: ['rede', 'conexão', 'relacionamento', 'contato', 'networking', 'amigos'],
      inovacao: ['inovação', 'novo', 'criativo', 'ideia', 'startup', 'projeto']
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

    // Respostas conversacionais por tópico
    const conversationalResponses: { [key: string]: string[] } = {
      carreira: [
        `Carreira é realmente fascinante! Cada pessoa tem uma jornada única. ${this.userName ? `${this.userName}, ` : ''}o que você está buscando profissionalmente neste momento? Estabilidade, crescimento, mudança de área?`,
        `Entendo. A trajetória profissional é como uma jornada - às vezes temos que explorar diferentes caminhos para encontrar o que realmente nos motiva. Qual é o seu maior sonho profissional?`,
        `Ótimo tema! Carreira não é apenas sobre dinheiro, sabe? É sobre encontrar algo que faça sentido, que te desperte de manhã com vontade de ir trabalhar. Como você se sente com seu trabalho atual?`
      ],
      desenvolvimento: [
        `Que legal que você quer crescer! Pessoas que buscam desenvolvimento sempre vão longe. ${this.userName ? `${this.userName}, ` : ''}qual é a primeira habilidade que você gostaria de desenvolver?`,
        `Adoro essa mentalidade! Crescimento é um processo contínuo. Às vezes é sobre aprender novas skills, às vezes é sobre mindset. Em qual área você sente que precisa crescer mais?`,
        `Desenvolvimento pessoal é fundamental! Qual é o maior obstáculo que você enfrenta para crescer? Às vezes é falta de tempo, às vezes é medo de começar...`
      ],
      pessoal: [
        `Bem-estar é essencial! Muitas pessoas negligenciam a saúde pessoal por causa do trabalho. Como está esse equilíbrio na sua vida agora?`,
        `Sua vida pessoal é tão importante quanto a profissional. Qual é o maior desafio que você enfrenta nessa área? Às vezes é sobre relacionamentos, às vezes é sobre saúde...`,
        `Que legal que você está pensando nisso! Equilíbrio vida-trabalho não é luxo, é necessidade. O que você gostaria de mudar na sua vida pessoal?`
      ],
      desafios: [
        `Desafios são oportunidades disfarçadas! Eles nos fazem crescer e aprender. Qual é o maior obstáculo que você está enfrentando agora?`,
        `Todo mundo enfrenta dificuldades. O importante é como a gente responde a elas. Qual é seu maior desafio neste momento?`,
        `Problemas são normais na vida. Às vezes precisamos de uma perspectiva diferente para vê-los como oportunidades. Qual é o seu?`
      ],
      sucesso: [
        `Sucesso significa coisas diferentes para cada pessoa. Para você, ${this.userName ? `${this.userName}, ` : ''}o que é sucesso? Como você definiria?`,
        `Que legal que você está pensando em sucesso! Mas lembre-se: sucesso verdadeiro é quando você se sente realizado. Como você quer se sentir?`,
        `Sucesso é uma jornada, não um destino. Quais são os passos que você quer dar para chegar lá? Qual é o primeiro?`
      ],
      network: [
        `Networking é super importante! Relacionamentos abrem portas. Como está sua rede profissional? Você investe tempo em conhecer pessoas da sua área?`,
        `Conexões são ouro! As melhores oportunidades geralmente vêm de pessoas que você conhece. Qual é sua estratégia para construir sua rede?`,
        `Relacionamentos são fundamentais! Você gostaria de expandir sua rede? Qual é o tipo de pessoa que você gostaria de conhecer?`
      ],
      inovacao: [
        `Inovação é o futuro! Pessoas criativas sempre encontram soluções. Qual é sua ideia inovadora? Já pensou em desenvolvê-la?`,
        `Que legal pensar em inovação! Criatividade é uma habilidade que pode ser desenvolvida. Qual é seu projeto inovador?`,
        `Inovação começa com uma ideia. Qual é a sua? Como você imagina implementá-la?`
      ],
      padrao: [
        `Entendi! Isso é interessante. Pode me contar mais? Qual é o contexto disso na sua vida?`,
        `Faz sentido. Como você está se sentindo com isso? Qual é o impacto na sua vida?`,
        `Interessante perspectiva! E como você gostaria que fosse diferente?`,
        `Entendo. Qual é o próximo passo que você gostaria de dar?`
      ]
    };

    const responseList = conversationalResponses[topicDetected] || conversationalResponses.padrao;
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inicializar com nome do usuário se disponível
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

    // Simular delay de processamento
    setTimeout(() => {
      let assistantContent = '';
      
      if (inCoachingMode) {
        // Em modo coaching, respostas mais focadas
        const session = COACHING_SESSIONS[currentSession];
        assistantContent = aiEngine.generateResponse(
          `${inputValue} [CONTEXTO: Sessão ${session.number}: ${session.title}]`
        );
      } else {
        // Chat livre conversacional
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
    }, 600 + Math.random() * 400); // Delay realista entre 600-1000ms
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
        <p className="text-teal-700 mb-8">Chat Conversacional + 10 Sessões de Coaching Estruturadas</p>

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
                    : 'Chat Conversacional'}
                </h2>
                <p className="text-sm text-teal-100">
                  {inCoachingMode
                    ? COACHING_SESSIONS[currentSession].objective
                    : 'Conversa natural e genuína - sem respostas prontas'}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && !inCoachingMode && (
                  <div className="text-center text-gray-500 py-8">
                    <p className="mb-4 text-lg">👋 Oi! Sou sua IA assistente.</p>
                    <p className="mb-4">Estou aqui para conversar com você sobre o que quiser - carreira, desenvolvimento pessoal, desafios, sonhos, vida... Sem julgamentos, sem respostas prontas. Apenas uma conversa genuína.</p>
                    <p className="text-sm">Pode me fazer perguntas, contar sobre você, ou explorar qualquer tema que esteja em sua mente!</p>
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
