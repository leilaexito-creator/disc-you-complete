/**
 * Serviço para integração com OpenAI API
 * Usa a chave da API diretamente no cliente (VITE_OPENAI_API_KEY)
 */

export interface CoachingMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface CoachingResponse {
  message: string;
  suggestions?: string[];
}

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Enviar mensagem para o coach IA
 */
export async function sendCoachingMessage(
  message: string,
  sessionNumber: number,
  conversationHistory: CoachingMessage[]
): Promise<CoachingResponse> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key não configurada');
  }

  try {
    const systemPrompt = `Você é um coach de carreira profissional especializado em análise DISC. 
Você está na sessão ${sessionNumber} de um programa de 10 sessões de mentoria.
Responda de forma empática, prática e motivadora.
Forneça conselhos acionáveis e personalizados.
Mantenha as respostas concisas (máximo 3 parágrafos).`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          ...conversationHistory,
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API Error:', errorData);
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content || 'Desculpe, não consegui processar sua mensagem.';

    return {
      message: assistantMessage,
      suggestions: []
    };
  } catch (error) {
    console.error('Erro ao enviar mensagem para coach:', error);
    throw error;
  }
}

/**
 * Gerar resposta inicial para uma sessão de coaching
 */
export async function generateSessionIntroduction(
  sessionNumber: number,
  userName: string,
  discProfile: string
): Promise<string> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key não configurada');
  }

  try {
    const sessionTitles: Record<number, string> = {
      1: 'Autoconhecimento e Mapeamento de Valores',
      2: 'Desenvolvimento de Habilidades Profissionais',
      3: 'Comunicação Efetiva e Liderança',
      4: 'Gestão de Carreira e Networking',
      5: 'Resolução de Conflitos e Inteligência Emocional',
      6: 'Empreendedorismo e Inovação',
      7: 'Equilíbrio Vida-Trabalho e Bem-estar',
      8: 'Preparação para Entrevistas e Negociação',
      9: 'Adaptação a Mudanças e Resiliência',
      10: 'Plano de Ação e Próximos Passos'
    };

    const prompt = `Você é um coach de carreira especializado em análise DISC.
Crie uma introdução calorosa e motivadora para a Sessão ${sessionNumber}: "${sessionTitles[sessionNumber] || 'Sessão de Coaching'}".
O participante é ${userName} e seu perfil DISC primário é ${discProfile}.
A introdução deve:
- Dar boas-vindas pessoalmente
- Explicar brevemente o objetivo da sessão
- Motivar o participante
- Fazer uma pergunta inicial para iniciar a conversa
Mantenha em 2-3 parágrafos.`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.8,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API Error:', errorData);
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || `Bem-vindo à Sessão ${sessionNumber}!`;
  } catch (error) {
    console.error('Erro ao gerar introdução:', error);
    throw error;
  }
}

/**
 * Gerar sugestões de ação baseadas no perfil DISC
 */
export async function generateActionSuggestions(
  discProfile: string,
  sessionNumber: number
): Promise<string[]> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key não configurada');
  }

  try {
    const prompt = `Você é um coach de carreira especializado em análise DISC.
Gere 5 sugestões de ação práticas para alguém com perfil DISC primário "${discProfile}" na sessão ${sessionNumber}.
Retorne apenas as sugestões, uma por linha, sem numeração.`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '';
    return text.split('\n').filter((line: string) => line.trim().length > 0);
  } catch (error) {
    console.error('Erro ao gerar sugestões:', error);
    throw error;
  }
}
