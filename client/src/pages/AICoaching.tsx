import { useState, useRef, useEffect } from 'react'
import { Send, Loader, MessageCircle, CheckCircle, RotateCcw } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface Session {
  number: number
  title: string
  focus: string
  completed: boolean
}

const COACHING_SESSIONS: Session[] = [
  {
    number: 1,
    title: 'Descoberta & Visão',
    focus: 'Entender seus objetivos, sonhos e visão de futuro',
    completed: false,
  },
  {
    number: 2,
    title: 'Análise de Situação',
    focus: 'Mapear sua situação atual, forças e desafios',
    completed: false,
  },
  {
    number: 3,
    title: 'Identificação de Bloqueios',
    focus: 'Descobrir limitações mentais e comportamentais',
    completed: false,
  },
  {
    number: 4,
    title: 'Definição de Metas',
    focus: 'Estabelecer objetivos SMART e realistas',
    completed: false,
  },
  {
    number: 5,
    title: 'Estratégia de Ação',
    focus: 'Criar plano de ação detalhado e viável',
    completed: false,
  },
  {
    number: 6,
    title: 'Desenvolvimento de Habilidades',
    focus: 'Identificar e desenvolver competências necessárias',
    completed: false,
  },
  {
    number: 7,
    title: 'Gestão de Recursos',
    focus: 'Otimizar tempo, energia e recursos disponíveis',
    completed: false,
  },
  {
    number: 8,
    title: 'Superação de Obstáculos',
    focus: 'Estratégias para lidar com desafios e resistências',
    completed: false,
  },
  {
    number: 9,
    title: 'Consolidação de Resultados',
    focus: 'Revisar progresso e consolidar aprendizados',
    completed: false,
  },
  {
    number: 10,
    title: 'Plano de Continuidade',
    focus: 'Criar rotina de manutenção e crescimento contínuo',
    completed: false,
  },
]

// Respostas inteligentes do coach baseadas em contexto
const getCoachResponse = (userInput: string, sessionNumber: number, previousMessages: Message[]): string => {
  const input = userInput.toLowerCase()
  
  // Detectar intenções do usuário
  if (input.includes('só conversar') || input === 'oi' || input === 'oi coach') {
    return `Tá bom! Fico feliz em conversar com você. 😊\n\nComo você está se sentindo hoje? O que o traz aqui nesta sessão?\n\nVocê quer focar em algo específico ou prefere explorar como você está se sentindo desde nossa última conversa?`
  }

  if (input.includes('triste') || input.includes('deprimido') || input.includes('mal')) {
    return `Percebo que você está se sentindo triste. Isso é importante e eu agradeço por compartilhar isso comigo. 💙\n\nVocê quer falar sobre o que está causando esses sentimentos? Às vezes, nomear o que sentimos é o primeiro passo para lidar com isso.\n\nEstou aqui para ouvir e apoiar você.`
  }

  if (input.includes('não sei') || input.includes('não consigo') || input.includes('impossível')) {
    return `Entendo essa dúvida e essa sensação de incerteza. Muitas vezes o medo e a dúvida aparecem antes da ação. 🤔\n\nMas deixa eu te fazer uma pergunta: o que você já conseguiu fazer na vida que no início parecia impossível?\n\nVamos explorar juntos o que está gerando essa sensação de "não consigo". Frequentemente, quando olhamos mais de perto, descobrimos que temos mais capacidade do que pensávamos.`
  }

  if (input.includes('medo') || input.includes('ansioso') || input.includes('nervoso')) {
    return `Reconheço seu medo e sua ansiedade. Isso é muito humano e válido. 🫂\n\nO medo frequentemente nos protege, mas às vezes também nos limita. Vamos explorar:\n\n1. Do que exatamente você tem medo?\n2. Qual é o pior cenário que você imagina?\n3. E se você conseguisse lidar com isso?\n\nJuntos vamos transformar esse medo em combustível para a ação.`
  }

  if (input.includes('consegui') || input.includes('fiz') || input.includes('conseguir')) {
    return `Que incrível! 🎉 Isso é ótimo!\n\nVocê conseguiu fazer algo importante. Quero que você realmente sinta isso por um momento. Você tomou ação!\n\nMe conte mais: Como você se sente com isso? O que aprendeu nesse processo? E como isso se conecta com seus objetivos maiores?\n\nVitórias como essa são importantes para construir momentum e confiança.`
  }

  if (input.includes('cansado') || input.includes('esgotado') || input.includes('sem energia')) {
    return `Percebo que você está se sentindo cansado e esgotado. Isso é um sinal importante que seu corpo e mente estão enviando. 😴\n\nVamos conversar sobre isso:\n\n1. Há quanto tempo você se sente assim?\n2. O que está consumindo mais sua energia?\n3. Quando foi a última vez que você realmente descansou?\n\nO descanso e a recuperação são tão importantes quanto a ação. Vamos explorar como você pode recarregar suas energias.`
  }

  // Respostas por sessão
  if (sessionNumber === 1) {
    return `Que interessante! 🤔\n\nVocê compartilhou algo importante comigo. Deixa eu fazer uma pergunta mais profunda:\n\nSe você pudesse viver sua vida exatamente como quisesse, sem nenhuma limitação, como seria? O que você estaria fazendo?\n\nEssa visão é importante porque ela nos guia em direção ao que realmente importa para você.`
  }

  if (sessionNumber === 2) {
    return `Entendo. Isso é uma parte importante da sua situação atual.\n\nVamos fazer um mapa mental: Você consegue identificar 3 coisas que você já faz bem? Seus pontos fortes?\n\nE também, quais são as 2-3 áreas onde você sente que precisa crescer?\n\nEssa clareza nos ajuda a criar um plano realista e alcançável.`
  }

  if (sessionNumber === 3) {
    return `Isso que você compartilhou é muito valioso. Frequentemente, nossos bloqueios são padrões que aprendemos há muito tempo.\n\nVamos explorar:\n\n1. Quando você começou a acreditar nisso?\n2. Quem ou o que reforçou essa crença?\n3. E se essa crença não fosse verdadeira? Como sua vida seria diferente?\n\nOs bloqueios são superáveis quando entendemos sua origem.`
  }

  if (sessionNumber === 4) {
    return `Ótimo! Vamos transformar isso em uma meta SMART.\n\nPara que sua meta seja realmente alcançável, preciso que você responda:\n\n1. Qual é o resultado específico que você quer?\n2. Como você saberá que alcançou? (Mensurável)\n3. Quando você quer alcançar isso? (Prazo)\n4. Por que isso é importante para você?\n\nMetas claras são como um GPS para sua vida.`
  }

  if (sessionNumber === 5) {
    return `Perfeito! Agora vamos criar um plano de ação concreto.\n\nQual é o primeiro passo que você pode dar HOJE ou AMANHÃ?\n\nNão precisa ser um grande passo. Frequentemente, os pequenos passos consistentes levam aos maiores resultados.\n\nMe diga: qual é esse primeiro passo? E quando você vai fazer?`
  }

  if (sessionNumber === 6) {
    return `Excelente reflexão! Desenvolvimento é um processo contínuo.\n\nVamos identificar:\n\n1. Quais habilidades você já tem que são relevantes?\n2. Qual habilidade seria mais impactante desenvolver?\n3. Como você poderia começar a desenvolver isso? (Cursos, prática, mentoria)\n\nVocê já tem mais capacidade do que imagina. Agora vamos potencializá-la.`
  }

  if (sessionNumber === 7) {
    return `Ótima questão! Gestão de recursos é fundamental.\n\nVamos fazer um inventário:\n\n1. Onde seu tempo está sendo gasto atualmente?\n2. O que é realmente importante vs. urgente?\n3. O que você poderia parar de fazer para ganhar tempo?\n\nFrequentemente, ganhar tempo não é adicionar mais, é remover o que não serve.`
  }

  if (sessionNumber === 8) {
    return `Entendo o desafio. Obstáculos são normais no caminho.\n\nVamos transformar isso em oportunidade:\n\n1. Qual é exatamente o obstáculo?\n2. Já enfrentou algo parecido antes? Como resolveu?\n3. Que recursos você tem disponíveis?\n4. Qual seria uma solução criativa?\n\nCada obstáculo é uma chance de crescer e ficar mais forte.`
  }

  if (sessionNumber === 9) {
    return `Que incrível! Você chegou até aqui! 🌟\n\nVamos celebrar e consolidar:\n\n1. Qual foi o maior aprendizado dessa jornada?\n2. Como você mudou desde o início?\n3. Quais vitórias você alcançou?\n4. O que você quer levar para a próxima fase?\n\nEsse é um momento importante para reconhecer seu crescimento.`
  }

  if (sessionNumber === 10) {
    return `Estamos na reta final, e isso é especial! 🎯\n\nVamos criar seu plano de continuidade:\n\n1. Qual é o hábito mais importante que você quer manter?\n2. Como você vai se manter motivado?\n3. Quando você vai fazer check-ins consigo mesmo?\n4. Como você vai continuar crescendo após nossas sessões?\n\nVocê desenvolveu a capacidade de ser seu próprio coach. Vamos consolidar isso.`
  }

  // Resposta padrão inteligente
  return `Isso é muito interessante! 💭\n\nVocê está trazendo algo importante para essa sessão. Deixa eu aprofundar um pouco mais:\n\nComo isso se conecta com seus objetivos maiores? E como você se sente em relação a isso?\n\nFrequentemente, quando exploramos mais profundamente, descobrimos insights valiosos sobre nós mesmos.`
}

export default function AICoaching() {
  const [currentSession, setCurrentSession] = useState(1)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionStarted, setSessionStarted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const startSession = async () => {
    setSessionStarted(true)
    setMessages([])

    const initialMessage: Message = {
      id: '1',
      role: 'assistant',
      content: `Bem-vindo à Sessão ${currentSession}: ${COACHING_SESSIONS[currentSession - 1].title}\n\nFoco desta sessão: ${COACHING_SESSIONS[currentSession - 1].focus}\n\nOlá! Sou seu coach de vida. Estou aqui para ajudá-lo a alcançar seus objetivos e crescer como pessoa. Nesta sessão, vamos focar em ${COACHING_SESSIONS[currentSession - 1].focus.toLowerCase()}.\n\nVamos começar? Conte-me um pouco sobre você e o que o traz aqui hoje.`,
      timestamp: new Date(),
    }

    setMessages([initialMessage])
  }

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      // Simular delay de processamento
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Gerar resposta inteligente
      const response = getCoachResponse(input, currentSession, messages)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Erro ao gerar resposta:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Desculpe, tive um problema ao processar sua mensagem. Tente novamente.',
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const completeSession = () => {
    if (currentSession < 10) {
      setCurrentSession(currentSession + 1)
      setSessionStarted(false)
      setMessages([])
    }
  }

  const resetCoaching = () => {
    setCurrentSession(1)
    setSessionStarted(false)
    setMessages([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            🎯 Mentoria de Coaching com IA
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            10 sessões de coaching interativo com IA para transformar sua vida e alcançar seus objetivos
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Sessões */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
              <h2 className="text-xl font-bold mb-6 text-gray-900">Suas Sessões</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {COACHING_SESSIONS.map((session) => (
                  <button
                    key={session.number}
                    onClick={() => {
                      setCurrentSession(session.number)
                      setSessionStarted(false)
                      setMessages([])
                    }}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      currentSession === session.number
                        ? 'bg-teal-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {session.completed ? (
                        <CheckCircle size={18} />
                      ) : (
                        <MessageCircle size={18} />
                      )}
                      <div>
                        <div className="font-semibold text-sm">Sessão {session.number}</div>
                        <div className="text-xs opacity-75">{session.title}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {currentSession === 10 && sessionStarted && (
                <button
                  onClick={resetCoaching}
                  className="w-full mt-6 bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} />
                  Recomeçar
                </button>
              )}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-[600px]">
              {/* Session Info */}
              <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-6">
                <h2 className="text-2xl font-bold mb-2">
                  Sessão {currentSession}: {COACHING_SESSIONS[currentSession - 1].title}
                </h2>
                <p className="text-teal-100">
                  Foco: {COACHING_SESSIONS[currentSession - 1].focus}
                </p>
              </div>

              {/* Messages Area */}
              {!sessionStarted ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <MessageCircle size={64} className="text-teal-600 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Pronto para a Sessão {currentSession}?
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md">
                    {COACHING_SESSIONS[currentSession - 1].focus}
                  </p>
                  <button
                    onClick={startSession}
                    className="bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700 transition font-semibold"
                  >
                    Iniciar Sessão
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                            message.role === 'user'
                              ? 'bg-teal-600 text-white rounded-br-none'
                              : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                          <p
                            className={`text-xs mt-2 ${
                              message.role === 'user'
                                ? 'text-teal-100'
                                : 'text-gray-500'
                            }`}
                          >
                            {message.timestamp.toLocaleTimeString('pt-BR', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                    {loading && (
                      <div className="flex justify-start">
                        <div className="bg-white text-gray-900 border border-gray-200 px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
                          <Loader size={18} className="animate-spin" />
                          <span className="text-sm">Coach está pensando...</span>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area */}
                  <div className="border-t border-gray-200 p-4 bg-white">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !loading) {
                            sendMessage()
                          }
                        }}
                        placeholder="Digite sua resposta..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                        disabled={loading}
                      />
                      <button
                        onClick={sendMessage}
                        disabled={loading || !input.trim()}
                        className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition disabled:opacity-50 flex items-center gap-2"
                      >
                        {loading ? (
                          <Loader size={20} className="animate-spin" />
                        ) : (
                          <Send size={20} />
                        )}
                      </button>
                    </div>

                    {currentSession < 10 && messages.length > 5 && (
                      <button
                        onClick={completeSession}
                        className="w-full mt-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-2 rounded-lg hover:shadow-lg transition font-semibold"
                      >
                        ✓ Completar Sessão e Ir para Próxima
                      </button>
                    )}

                    {currentSession === 10 && messages.length > 5 && (
                      <button
                        onClick={resetCoaching}
                        className="w-full mt-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 rounded-lg hover:shadow-lg transition font-semibold"
                      >
                        🎉 Completar Programa de Coaching
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">Progresso do Programa</h3>
                <span className="text-sm font-semibold text-teal-600">
                  {currentSession}/10 Sessões
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${(currentSession / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
