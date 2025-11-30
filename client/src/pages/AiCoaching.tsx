import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AiCoaching() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '🎯 Olá! Sou sua assistente de IA. Estou aqui para conversar com você sobre qualquer tema. Qual é o seu nome?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [modoAtual, setModoAtual] = useState<'CONVERSA_LIVRE' | 'SESSAO_COACHING'>('CONVERSA_LIVRE');
  const [inCoaching, setInCoaching] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input
    };

    const userInput = input;
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Chamar backend com novo endpoint
      const response = await fetch('http://localhost:5000/api/disc-you-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mensagemDoUsuario: userInput,
          historico: messages,
          modoAtual: modoAtual
        })
      });

      if (!response.ok) {
        throw new Error(`Erro: ${response.statusText}`);
      }

      const data = await response.json();
      const respostaIa = data.respostaIa;
      const historicoAtualizado = data.historicoAtualizado;

      const assistantMessage: Message = {
        role: 'assistant',
        content: respostaIa
      };

      setMessages(historicoAtualizado);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: '❌ Desculpe, houve um erro ao processar sua mensagem. Tente novamente.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleStartCoaching = () => {
    setInCoaching(true);
    setModoAtual('SESSAO_COACHING');
    const coachingMessage: Message = {
      role: 'assistant',
      content: '🎯 Vamos iniciar uma sessão de coaching! Estou aqui para ajudá-lo a explorar seus objetivos e desafios. Por onde gostaria de começar?'
    };
    setMessages(prev => [...prev, coachingMessage]);
  };

  const handleExitCoaching = () => {
    setInCoaching(false);
    setModoAtual('CONVERSA_LIVRE');
    const exitMessage: Message = {
      role: 'assistant',
      content: '✨ Saímos do modo coaching. Podemos continuar conversando normalmente. O que você gostaria de conversar?'
    };
    setMessages(prev => [...prev, exitMessage]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Card className="h-screen max-h-screen flex flex-col bg-white shadow-lg">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-4 rounded-t-lg">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold">💬 Disc You IA</h1>
                <p className="text-sm text-teal-100">
                  Modo: {inCoaching ? '🎯 Coaching' : '💭 Conversa Livre'}
                </p>
              </div>
              {inCoaching && (
                <Button 
                  onClick={handleExitCoaching}
                  variant="outline"
                  className="bg-white text-teal-600 hover:bg-teal-50"
                >
                  ← Sair do Coaching
                </Button>
              )}
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-teal-500 text-white rounded-br-none'
                      : 'bg-gray-200 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg rounded-bl-none">
                  <p className="text-sm">✨ Digitando<span className="animate-bounce">...</span></p>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t p-4 space-y-3">
            {!inCoaching && (
              <Button 
                onClick={handleStartCoaching}
                className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white"
              >
                🎯 Iniciar 10 Sessões de Coaching
              </Button>
            )}
            
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                disabled={loading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={loading || !input.trim()}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                🎯
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
