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

// Sistema de IA inteligente com respostas contextuais
class IntelligentAI {
  private conversationHistory: string[] = [];
  private context: { [key: string]: number } = {};

  addToHistory(message: string) {
    this.conversationHistory.push(message.toLowerCase());
  }

  generateResponse(userMessage: string): string {
    const message = userMessage.toLowerCase();
    this.addToHistory(message);

    // Análise de intenção e contexto
    const keywords = {
      carreira: ['carreira', 'profissão', 'trabalho', 'emprego', 'job', 'posição'],
      desenvolvimento: ['desenvolver', 'aprender', 'melhorar', 'crescer', 'habilidade', 'skill'],
      comunicação: ['comunicação', 'falar', 'apresentar', 'conversa', 'diálogo'],
      liderança: ['liderança', 'liderar', 'gerenciar', 'chefe', 'diretor'],
      pessoal: ['pessoal', 'vida', 'bem-estar', 'saúde', 'felicidade', 'equilíbrio'],
      valores: ['valores', 'princípios', 'ética', 'moral', 'propósito'],
      desafios: ['desafio', 'dificuldade', 'problema', 'obstáculo', 'bloqueio'],
      sucesso: ['sucesso', 'êxito', 'alcançar', 'objetivo', 'meta', 'resultado'],
      network: ['rede', 'conexão', 'relacionamento', 'contato', 'networking'],
      inovação: ['inovação', 'novo', 'criativo', 'ideia', 'startup']
    };

    // Contar palavras-chave
    for (const [topic, words] of Object.entries(keywords)) {
      this.context[topic] = words.filter(w => message.includes(w)).length;
    }

    // Respostas contextuais naturais
    const responses: { [key: string]: string[] } = {
      saudacao: [
        'Oi! Tudo bem? Estou aqui para conversar e ajudar no que precisar. Como posso te ajudar hoje?',
        'Olá! Que legal você estar aqui. Vamos conversar sobre o que está em sua mente?',
        'E aí! Tudo certo? Estou à disposição para qualquer coisa que você queira discutir.',
        'Bom dia! Que legal você estar aqui! Como posso ajudar você hoje?',
        'Boa tarde! Tudo bem com você? Estou aqui para conversar sobre qualquer coisa!',
        'Boa noite! Que legal você estar aqui. Vamos conversar?'
      ],
      carreira: [
        'Carreira é realmente importante! Muitas pessoas passam a vida inteira trabalhando, então é essencial encontrar algo que faça sentido. Qual é sua situação atual? Está satisfeito com o que faz?',
        'Entendo. A trajetória profissional é uma jornada. Às vezes precisamos explorar diferentes caminhos para encontrar o que realmente nos motiva. O que você está buscando nesse momento?',
        'Ótimo tema! Carreira não é apenas sobre dinheiro, é sobre propósito e crescimento. Qual é seu maior sonho profissional?'
      ],
      desenvolvimento: [
        'Que legal que você quer crescer! Desenvolvimento é um processo contínuo. Quais habilidades você gostaria de desenvolver primeiro?',
        'Adoro essa mentalidade! Pessoas que buscam melhorar sempre vão longe. Em qual área você sente que precisa crescer mais?',
        'Crescimento pessoal é fundamental. Às vezes é sobre aprender novas skills, às vezes é sobre mindset. O que você acha que seria mais impactante para você?'
      ],
      pessoal: [
        'Equilíbrio vida-trabalho é fundamental para a felicidade. Como está esse equilíbrio na sua vida agora?',
        'Bem-estar é essencial! Muitas pessoas negligenciam a saúde pessoal por causa do trabalho. Como você está cuidando de si mesmo?',
        'Sua vida pessoal é tão importante quanto a profissional. Qual é o maior desafio que você enfrenta nessa área?'
      ],
      desafios: [
        'Desafios são oportunidades disfarçadas! Eles nos fazem crescer. Qual é o maior obstáculo que você está enfrentando?',
        'Todo mundo enfrenta dificuldades. O importante é como a gente responde a elas. Qual é seu maior desafio agora?',
        'Problemas são normais na vida profissional. Às vezes precisamos de uma perspectiva diferente. Qual é o seu?'
      ],
      sucesso: [
        'Sucesso significa coisas diferentes para cada pessoa. Para você, o que é sucesso? Como você definiria?',
        'Que legal que você está pensando em sucesso! Mas lembre-se: sucesso verdadeiro é quando você se sente realizado. Como você quer se sentir?',
        'Sucesso é uma jornada, não um destino. Quais são os passos que você quer dar para chegar lá?'
      ],
      network: [
        'Networking é super importante! Relacionamentos abrem portas. Qual é sua estratégia para construir sua rede?',
        'Conexões são ouro! As melhores oportunidades geralmente vêm de pessoas que você conhece. Como está sua rede profissional?',
        'Relacionamentos são fundamentais. Você está investindo tempo em conhecer pessoas da sua área?'
      ],
      inovacao: [
        'Inovação é o futuro! Pessoas criativas sempre encontram soluções. Qual é sua ideia inovadora?',
        'Que legal pensar em inovação! Criatividade é uma habilidade que pode ser desenvolvida. Qual é seu projeto inovador?',
        'Inovação começa com uma ideia. Qual é a sua? Como você imagina implementá-la?'
      ],
      padrao: [
        'Entendi. Isso é interessante. Pode me contar mais sobre isso? Qual é o contexto?',
        'Faz sentido. Muitas pessoas enfrentam situações semelhantes. Como você está lidando com isso?',
        'Interessante perspectiva. Qual é o impacto disso na sua vida ou carreira?',
        'Entendo. Isso é importante para você. Qual é o próximo passo que você gostaria de dar?'
      ]
    };

    // Detectar tipo de mensagem
    let responseType = 'padrao';
    if (message.match(/oi|olá|opa|e aí|tudo bem|opa|hey|hi|bom dia|boa tarde|boa noite|boa noite|buenos días|buenos días|buenas tardes|buenos días|bonjour|bonsoir|guten morgen|guten tag|buongiorno|buonasera|おはよう|こんにちは|こんばんは/i)) responseType = 'saudacao';
    else if (this.context.carreira > 0) responseType = 'carreira';
    else if (this.context.desenvolvimento > 0) responseType = 'desenvolvimento';
    else if (this.context.pessoal > 0) responseType = 'pessoal';
    else if (this.context.desafios > 0) responseType = 'desafios';
    else if (this.context.sucesso > 0) responseType = 'sucesso';
    else if (this.context.network > 0) responseType = 'network';
    else if (this.context.inovacao > 0) responseType = 'inovacao';

    // Selecionar resposta aleatória do tipo detectado
    const responseList = responses[responseType] || responses.padrao;
    const randomIndex = Math.floor(Math.random() * responseList.length);
    
    return responseList[randomIndex];
  }
}

const aiEngine = new IntelligentAI();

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
        // Chat livre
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
    }, 800 + Math.random() * 400); // Delay realista entre 800-1200ms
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
        <p className="text-teal-700 mb-8">Chat Inteligente + 10 Sessões de Coaching Estruturadas</p>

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
                    : 'Chat com IA Inteligente'}
                </h2>
                <p className="text-sm text-teal-100">
                  {inCoachingMode
                    ? COACHING_SESSIONS[currentSession].objective
                    : 'Converse naturalmente - respostas inteligentes e humanizadas'}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && !inCoachingMode && (
                  <div className="text-center text-gray-500 py-8">
                    <p className="mb-4 text-lg">👋 Olá! Sou sua IA assistente.</p>
                    <p className="mb-4">Estou aqui para conversar sobre qualquer coisa - carreira, desenvolvimento pessoal, desafios, sonhos... Sou aqui para ouvir e ajudar!</p>
                    <p className="text-sm">Ou clique em "Iniciar Coaching" se quiser entrar nas 10 sessões estruturadas.</p>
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
