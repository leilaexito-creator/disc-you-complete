/**
 * Serviço para integração com OpenAI API
 * Chamadas são feitas através do servidor para segurança
 */

export interface CoachingMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface CoachingResponse {
  message: string;
  suggestions?: string[];
}

/**
 * Enviar mensagem para o coach IA
 */
export async function sendCoachingMessage(
  message: string,
  sessionNumber: number,
  conversationHistory: CoachingMessage[]
): Promise<CoachingResponse> {
  try {
    const response = await fetch('/api/coaching', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        sessionNumber,
        conversationHistory
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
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
  try {
    const response = await fetch('/api/coaching/intro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sessionNumber,
        userName,
        discProfile
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.message;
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
  try {
    const response = await fetch('/api/coaching/suggestions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        discProfile,
        sessionNumber
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.suggestions;
  } catch (error) {
    console.error('Erro ao gerar sugestões:', error);
    throw error;
  }
}
