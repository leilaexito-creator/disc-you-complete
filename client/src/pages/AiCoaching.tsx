import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface Feedback {
  messageId: string;
  useful: boolean;
}

const SESSIONS = [
  { numero: 1, titulo: '🎯 Autoconhecimento', objetivo: 'Entenda seus pontos fortes', ferramentas: ['Reflexão', 'Questionamento'] },
  { numero: 2, titulo: '💼 Carreira & Propósito', objetivo: 'Alinhe sua carreira', ferramentas: ['Visão', 'Planejamento'] },
  { numero: 3, titulo: '🤝 Relacionamentos', objetivo: 'Melhore suas relações', ferramentas: ['Empatia', 'Comunicação'] },
  { numero: 4, titulo: '💪 Resiliência', objetivo: 'Desenvolva força emocional', ferramentas: ['Recursos', 'Estratégias'] },
  { numero: 5, titulo: '🎓 Aprendizado Contínuo', objetivo: 'Cultive hábitos', ferramentas: ['Curiosidade', 'Experimentação'] },
  { numero: 6, titulo: '🌟 Liderança Pessoal', objetivo: 'Desenvolva liderança', ferramentas: ['Visão', 'Autenticidade'] },
  { numero: 7, titulo: '⚖️ Equilíbrio Vida-Trabalho', objetivo: 'Harmonize prioridades', ferramentas: ['Valores', 'Tempo'] },
  { numero: 8, titulo: '🚀 Ação & Resultados', objetivo: 'Transforme aprendizados', ferramentas: ['Planejamento', 'Metas'] },
  { numero: 9, titulo: '💡 Criatividade & Inovação', objetivo: 'Desbloqueie potencial', ferramentas: ['Pensamento', 'Prototipagem'] },
  { numero: 10, titulo: '🎁 Integração & Celebração', objetivo: 'Consolide aprendizados', ferramentas: ['Revisão', 'Celebração'] }
];

const DISC_PROFILES = {
  'D': { emoji: '🎯', estilo: 'direto e objetivo' },
  'I': { emoji: '✨', estilo: 'entusiasta e motivador' },
  'S': { emoji: '🤗', estilo: 'acolhedor e paciente' },
  'C': { emoji: '📊', estilo: 'analítico e estruturado' }
};

export default function AiCoaching() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '👋 Olá! Sou sua assistente de IA. Estou aqui para conversar com você sobre qualquer tema. Qual é o seu nome?'
    }
  ]);
  
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [inCoaching, setInCoaching] = useState(false);
  const [currentSession, setCurrentSession] = useState(1);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const detectIntention = (message: string): string => {
    const lower = message.toLowerCase();
    
    if (['obrigad', 'valeu', 'legal'].some(w => lower.includes(w))) return 'gratidao';
    if (['não sei', 'confuso', 'dúvida'].some(w => lower.includes(w))) return 'duvida';
    if (['sim', 'pronto', 'vamos', 'bora'].some(w => lower.includes(w))) return 'prontidao';
    if (['ajuda', 'preciso', 'quero'].some(w => lower.includes(w))) return 'ajuda';
    if (['oi', 'olá', 'opa', 'bom dia', 'boa tarde', 'boa noite'].some(w => lower.includes(w))) return 'saudacao';
    
    return 'reflexao';
  };

  const generateResponse = (intention: string): string => {
    const session = SESSIONS[currentSession - 1];
    const emoji = '✨';

    const responses = {
      gratidao: `${emoji} Por nada! Estou aqui para te apoiar.\n\nComo você está se sentindo?\n\nHá algo específico que você gostaria de explorar?`,
      duvida: `Entendo que isso pode parecer desafiador. ${emoji}\n\nÉ completamente normal. A transformação começa quando reconhecemos nossas incertezas.\n\nQual é a primeira coisa que vem à sua mente?`,
      prontidao: `${emoji} Excelente! Essa energia é fundamental!\n\nSessão: ${session.titulo}\n\nObjetivo: ${session.objetivo}\n\nVocê tem alguma expectativa?`,
      ajuda: `Claro! Estou aqui para isso. ${emoji}\n\n1. O que você está sentindo agora?\n2. O que você gostaria que fosse diferente?\n3. Se pudesse mudar uma coisa hoje, o que seria?`,
      saudacao: `${emoji} Opa! Que legal você estar aqui! Como posso ajudá-lo?`,
      reflexao: `Interessante você mencionar isso... ${emoji}\n\n1. O que isso significa para você?\n2. Como você gostaria que fosse?\n3. O que você pode fazer a respeito?`
    };

    return responses[intention as keyof typeof responses] || responses.reflexao;
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const intention = detectIntention(input);
      const response = generateResponse(intention);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response
      };

      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 500);
  };

  const handleStartCoaching = () => {
    setInCoaching(true);
    setCurrentSession(1);
    const session = SESSIONS[0];
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: `🎯 Bem-vindo à Sessão 1: ${session.titulo}\n\nObjetivo: ${session.objetivo}\n\nFerramentas: ${session.ferramentas.join(', ')}\n\nVamos começar?`
      }
    ]);
  };

  const handleExitCoaching = () => {
    setInCoaching(false);
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: '👋 Voltamos ao chat livre! Pode me fazer qualquer pergunta.'
      }
    ]);
  };

  const handleNextSession = () => {
    if (currentSession < SESSIONS.length) {
      const nextSession = SESSIONS[currentSession];
      setCurrentSession(currentSession + 1);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Avançamos para Sessão ${nextSession.numero}: ${nextSession.titulo}\n\nObjetivo: ${nextSession.objetivo}\n\nVamos explorar isso juntos?`
      }]);
    }
  };

  const handlePreviousSession = () => {
    if (currentSession > 1) {
      const prevSession = SESSIONS[currentSession - 2];
      setCurrentSession(currentSession - 1);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Voltamos para Sessão ${prevSession.numero}: ${prevSession.titulo}\n\nObjetivo: ${prevSession.objetivo}\n\nVamos retomar?`
      }]);
    }
  };

  const handleFeedback = (messageId: string, useful: boolean) => {
    setFeedback(prev => [...prev, { messageId, useful }]);
  };

  const usefulCount = feedback.filter(f => f.useful).length;
  const totalCount = feedback.length;
  const satisfactionRate = totalCount > 0 ? Math.round((usefulCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-tiffany-50 to-tiffany-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Chat */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col bg-white border-tiffany-200">
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-tiffany-500 text-white'
                        : 'bg-tiffany-100 text-tiffany-900'
                    }`}>
                      <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                      {msg.role === 'assistant' && (
                        <div className="flex gap-2 mt-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleFeedback(msg.id, true)}
                            className="text-xs h-6"
                          >
                            👍 Útil
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleFeedback(msg.id, false)}
                            className="text-xs h-6"
                          >
                            👎 Não útil
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-tiffany-100 px-4 py-2 rounded-lg flex items-center gap-2">
                      <span className="text-sm text-tiffany-700">✨ Digitando</span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-tiffany-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-tiffany-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-tiffany-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-tiffany-200 p-4 flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Digite sua mensagem..."
                  className="border-tiffany-200"
                />
                <Button onClick={handleSendMessage} disabled={loading} className="bg-tiffany-500 hover:bg-tiffany-600">
                  🎯
                </Button>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Qualidade */}
            <Card className="p-4 bg-white border-tiffany-200">
              <h3 className="font-bold text-tiffany-900 mb-3 text-sm">📊 Qualidade</h3>
              <div className="space-y-1 text-xs">
                <p>Útil: <span className="font-bold text-tiffany-600">{usefulCount}</span></p>
                <p>Total: <span className="font-bold text-tiffany-600">{totalCount}</span></p>
                <p>Taxa: <span className="font-bold text-tiffany-600">{satisfactionRate}%</span></p>
              </div>
            </Card>

            {/* Coaching */}
            {!inCoaching ? (
              <Button
                onClick={handleStartCoaching}
                className="w-full bg-tiffany-500 hover:bg-tiffany-600 text-white text-sm"
              >
                🎯 Iniciar Coaching
              </Button>
            ) : (
              <>
                <Card className="p-4 bg-tiffany-50 border-tiffany-200">
                  <h3 className="font-bold text-tiffany-900 mb-2 text-sm">Sessão {currentSession}/10</h3>
                  <p className="text-xs text-tiffany-700 mb-3">{SESSIONS[currentSession - 1].titulo}</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handlePreviousSession}
                      disabled={currentSession === 1}
                      variant="outline"
                      className="flex-1 text-xs h-8"
                    >
                      ← Anterior
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleNextSession}
                      disabled={currentSession === SESSIONS.length}
                      variant="outline"
                      className="flex-1 text-xs h-8"
                    >
                      Próxima →
                    </Button>
                  </div>
                </Card>

                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {SESSIONS.map((session) => (
                    <Button
                      key={session.numero}
                      onClick={() => setCurrentSession(session.numero)}
                      variant={currentSession === session.numero ? 'default' : 'outline'}
                      className={`w-full justify-start text-left h-auto py-1 text-xs ${
                        currentSession === session.numero
                          ? 'bg-tiffany-500 hover:bg-tiffany-600'
                          : 'border-tiffany-200'
                      }`}
                    >
                      {session.titulo}
                    </Button>
                  ))}
                </div>

                <Button
                  onClick={handleExitCoaching}
                  variant="outline"
                  className="w-full border-tiffany-200 text-tiffany-600 text-sm"
                >
                  ← Voltar ao Chat
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
