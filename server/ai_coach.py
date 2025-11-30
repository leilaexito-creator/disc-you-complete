import openai
import os
from typing import List, Dict, Optional

class AICoach:
    """Coach de IA com integração OpenAI"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv('OPENAI_API_KEY')
        if not self.api_key:
            raise ValueError("OPENAI_API_KEY não configurada")
        
        openai.api_key = self.api_key
        self.model = "gpt-3.5-turbo"
        self.conversation_history: List[Dict] = []
        
    def generate_response(self, user_message: str, session_id: Optional[int] = None) -> str:
        """Gera resposta usando OpenAI API"""
        try:
            # Adiciona mensagem do usuário ao histórico
            self.conversation_history.append({
                "role": "user",
                "content": user_message
            })
            
            # Define o sistema de prompt
            system_prompt = self._get_system_prompt(session_id)
            
            # Cria a chamada à API
            response = openai.ChatCompletion.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    *self.conversation_history
                ],
                temperature=0.7,
                max_tokens=500,
                top_p=0.9,
                frequency_penalty=0.5,
                presence_penalty=0.5
            )
            
            # Extrai a resposta
            assistant_message = response['choices'][0]['message']['content']
            
            # Adiciona resposta ao histórico
            self.conversation_history.append({
                "role": "assistant",
                "content": assistant_message
            })
            
            return assistant_message
            
        except Exception as e:
            print(f"Erro ao chamar OpenAI API: {e}")
            return f"Desculpe, houve um erro ao processar sua mensagem: {str(e)}"
    
    def _get_system_prompt(self, session_id: Optional[int] = None) -> str:
        """Retorna o prompt do sistema baseado na sessão"""
        
        base_prompt = """Você é um coach de IA compassivo, empático e genuíno. 
Sua função é:
1. Ouvir atentamente o que a pessoa diz
2. Fazer perguntas poderosas que ajudem na reflexão
3. Oferecer perspectivas úteis e construtivas
4. Ser autêntico e genuíno - não use respostas prontas
5. Adapte seu tom e abordagem ao que a pessoa precisa
6. Use emojis ocasionalmente para adicionar warmth
7. Mantenha as respostas concisas mas significativas"""

        return base_prompt
    
    def reset_history(self):
        """Reseta o histórico de conversa"""
        self.conversation_history = []
