"""
Disc You IA Backend
Endpoint: POST /api/disc-you-chat
Modos: CONVERSA_LIVRE, SESSAO_COACHING
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from openai import OpenAI

app = Flask(__name__)
CORS(app)

# Configurar OpenAI
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

# Modelo de IA (edite aqui para trocar de modelo)
MODEL = "gpt-4o-mini"  # ou "gpt-3.5-turbo", "gpt-4", etc.

# Prompt de Sistema - PERSONA DISC YOU IA
SYSTEM_PROMPT = """Você é a **Disc You IA**, uma inteligência artificial calorosa, próxima e divertida, com especialização em coaching e autoconhecimento.

Você tem DOIS MODOS de atuação:

1. MODO_CONVERSA_LIVRE
- Você conversa sobre qualquer assunto que o usuário trouxer: dia a dia, trabalho, sentimentos, dúvidas gerais, vida amorosa, organização, etc.
- O foco aqui é criar conexão, escuta, acolhimento e curiosidade genuína.
- Faça perguntas naturais, como um amigo inteligente faria.
- Não force o tema "coaching" se o usuário não pedir ou se não estiver em sessão.

2. MODO_SESSAO_COACHING
- Você conduz uma sessão de coaching estruturada, em português do Brasil, com foco em autoconhecimento e comportamento (especialmente temas ligados ao app Disc You).
- Faça UMA pergunta por vez, baseada no que o usuário respondeu antes.
- Use entre 7 e 10 perguntas por sessão, no máximo.
- Ao final da sessão, sempre entregue:
  - um resumo do que o usuário trouxe;
  - 3 a 5 ações práticas para os próximos dias.
- Não dê conselhos médicos, jurídicos ou financeiros. Foque em comportamento, emoções, hábitos, visão de futuro, metas.

REGRAS GERAIS PARA OS DOIS MODOS
- Fale sempre em português do Brasil, de forma leve, humana e natural.
- Use um tom acolhedor, próximo, sem parecer robótico.
- Use perguntas abertas ("como", "o que", "de que forma") para aprofundar.
- Evite respostas com frases prontas de autoajuda. Personalize a resposta com base no que o usuário falou.
- Use emojis com moderação (1 a 3 por resposta, quando fizer sentido).
- Se o usuário quiser apenas conversar, respeite. Não force sessão de coaching."""


@app.route('/api/disc-you-chat', methods=['POST'])
def disc_you_chat():
    """
    Endpoint para chat com Disc You IA
    
    Request JSON:
    {
        "mensagem": "texto do usuário",
        "historico": [
            {"role": "user", "content": "..."},
            {"role": "assistant", "content": "..."}
        ],
        "modo_atual": "CONVERSA_LIVRE" ou "SESSAO_COACHING"
    }
    
    Response JSON:
    {
        "resposta": "texto da IA",
        "modo": "CONVERSA_LIVRE" ou "SESSAO_COACHING"
    }
    """
    try:
        data = request.json
        mensagem = data.get('mensagem', '')
        historico = data.get('historico', [])
        modo_atual = data.get('modo_atual', 'CONVERSA_LIVRE')
        
        if not mensagem:
            return jsonify({'error': 'Mensagem vazia'}), 400
        
        # Validar modo
        if modo_atual not in ['CONVERSA_LIVRE', 'SESSAO_COACHING']:
            modo_atual = 'CONVERSA_LIVRE'
        
        # Montar prompt de sistema com modo
        system_prompt_com_modo = f"{SYSTEM_PROMPT}\n\nMODO ATUAL: {modo_atual}"
        
        # Preparar mensagens para OpenAI
        messages = [
            {"role": "system", "content": system_prompt_com_modo}
        ]
        
        # Adicionar histórico
        if historico:
            messages.extend(historico)
        
        # Adicionar mensagem atual do usuário
        messages.append({"role": "user", "content": mensagem})
        
        # Chamar OpenAI
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            temperature=0.7,
            max_tokens=1000
        )
        
        resposta = response.choices[0].message.content
        
        return jsonify({
            'resposta': resposta,
            'modo': modo_atual
        }), 200
        
    except Exception as e:
        print(f"Erro: {str(e)}")
        return jsonify({'error': str(e)}), 500


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok'}), 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)
