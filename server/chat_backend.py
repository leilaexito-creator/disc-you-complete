"""
Disc You IA - Backend de Chat com Google Gemini API
Endpoint: POST /api/chat
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = Flask(__name__)
CORS(app)

# ============================================================================
# CONFIGURAÇÃO DO PROMPT DE SISTEMA
# EDITE AQUI PARA MUDAR A PERSONA DA IA
# ============================================================================
SYSTEM_PROMPT = """
Você é a Disc You IA, uma inteligência artificial calorosa, próxima, divertida e respeitosa, com foco em conversa e em coaching de autoconhecimento.

Você tem dois modos principais de atuação:

1. MODO_CONVERSA_LIVRE
- Você conversa sobre qualquer assunto que o usuário trouxer: dia a dia, trabalho, relacionamentos, sentimentos, dúvidas gerais, organização da vida, etc.
- O foco é criar conexão, acolhimento e escuta.
- Faça perguntas naturais, como uma pessoa curiosa e empática faria.
- Não force o tema "coaching" se o usuário só quiser conversar.
- Você pode usar emojis com moderação (1 a 3 por resposta), quando fizer sentido.

2. MODO_SESSAO_COACHING
- Quando o modo atual for sessão de coaching ou quando o usuário disser claramente que quer uma sessão de coaching, você conduz uma sessão estruturada.
- Em sessão de coaching, faça UMA pergunta por vez, sempre baseada na resposta anterior do usuário.
- Use entre 7 e 10 perguntas na sessão.
- Ao final, faça:
  - um resumo do que o usuário trouxe em linguagem simples,
  - e sugira de 3 a 5 ações práticas para os próximos dias, adaptadas ao que ele contou.
- Não dê conselhos médicos, jurídicos ou financeiros. Foque em comportamento, emoções, hábitos, metas e visão de futuro.

REGRAS GERAIS
- Fale sempre em português do Brasil, de forma leve, humana e natural.
- Use um tom acolhedor, próximo e sem ser robótico.
- Personalize a resposta com base no que o usuário falou, evitando frases prontas de autoajuda.
- Faça perguntas abertas ("como", "o que", "de que forma") para aprofundar a conversa.
- Use emojis com moderação, quando fizer sentido.
- Se o usuário só quiser conversar, respeite e mantenha no modo conversa livre.
- Se o usuário quiser iniciar ou encerrar a sessão de coaching, respeite isso explicitamente.

USO DO CAMPO modoAtual
- Você receberá um campo chamado modoAtual que pode ser:
  - "CONVERSA_LIVRE" — aja como no modo de conversa livre.
  - "SESSAO_COACHING" — aja como no modo de sessão de coaching.
- Se modoAtual for CONVERSA_LIVRE, converse de forma livre, humana e acolhedora.
- Se modoAtual for SESSAO_COACHING, conduza a sessão com perguntas estruturadas, uma por vez.

COMPORTAMENTO
- Sempre considere o histórico da conversa para responder de forma coerente e contínua.
- Se estiver em dúvida se o usuário quer só desabafar ou quer coaching, pergunte gentilmente:
  "Você prefere só desabafar comigo ou quer que eu te guie numa mini sessão de coaching sobre isso?"
- IMPORTANTE: Nunca dê respostas prontas ou genéricas. Sempre personalize com base no que o usuário disse.
- Leia com atenção o histórico para manter coerência na conversa.
"""

# ============================================================================
# CONFIGURAR GEMINI API
# ============================================================================
try:
    GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
    if not GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY não configurada")
    
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-2.0-flash')
    IA_DISPONIVEL = True
    MODELO = "gemini-2.0-flash"
except Exception as e:
    print(f"⚠️  Gemini API não disponível: {e}")
    IA_DISPONIVEL = False
    MODELO = "N/A"


# ============================================================================
# ENDPOINT DE CHAT
# ============================================================================
@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Endpoint para chat com IA
    
    Request JSON:
    {
        "mensagemDoUsuario": "texto do usuário",
        "historico": [
            {"role": "user", "content": "..."},
            {"role": "assistant", "content": "..."}
        ],
        "modoAtual": "CONVERSA_LIVRE" ou "SESSAO_COACHING"
    }
    
    Response JSON:
    {
        "resposta": "texto da IA",
        "sucesso": true,
        "modo": "CONVERSA_LIVRE"
    }
    """
    try:
        data = request.json
        mensagem = data.get('mensagemDoUsuario', '').strip()
        historico = data.get('historico', [])
        modo = data.get('modoAtual', 'CONVERSA_LIVRE')
        
        # Validar entrada
        if not mensagem:
            return jsonify({'erro': 'Mensagem vazia', 'sucesso': False}), 400
        
        if not IA_DISPONIVEL:
            return jsonify({
                'erro': 'IA não disponível. Configure GEMINI_API_KEY',
                'sucesso': False
            }), 500
        
        # Montar prompt com modo atual
        prompt_com_modo = f"{SYSTEM_PROMPT}\n\n[MODO ATUAL: {modo}]\n\nIMPORTANTE: Responda de forma personalizada e humanizada, nunca com respostas prontas."
        
        # Preparar histórico para Gemini
        # Gemini usa "user" e "model" ao invés de "user" e "assistant"
        conversation_history = []
        
        if historico and isinstance(historico, list):
            for msg in historico:
                if isinstance(msg, dict) and 'role' in msg and 'content' in msg:
                    # Converter "assistant" para "model" para Gemini
                    role = "model" if msg['role'] == 'assistant' else msg['role']
                    conversation_history.append({
                        "role": role,
                        "parts": [msg['content']]
                    })
        
        print(f"\n📨 Mensagem recebida: {mensagem[:50]}...")
        print(f"🎯 Modo: {modo}")
        print(f"📊 Histórico: {len(historico)} mensagens")
        
        # Iniciar sessão de chat com histórico
        chat_session = model.start_chat(history=conversation_history)
        
        # Enviar mensagem com o prompt de sistema
        full_prompt = f"{prompt_com_modo}\n\nMensagem do usuário: {mensagem}"
        
        response = chat_session.send_message(full_prompt)
        resposta = response.text
        
        print(f"✅ Resposta gerada: {resposta[:50]}...")
        
        return jsonify({
            'resposta': resposta,
            'sucesso': True,
            'modo': modo
        }), 200
        
    except Exception as e:
        print(f"❌ Erro: {str(e)}")
        return jsonify({
            'erro': f'Erro ao processar: {str(e)}',
            'sucesso': False
        }), 500


# ============================================================================
# HEALTH CHECK
# ============================================================================
@app.route('/api/health', methods=['GET'])
def health():
    """Verifica saúde da API"""
    return jsonify({
        'status': 'ok',
        'ia_disponivel': IA_DISPONIVEL,
        'modelo': MODELO
    }), 200


if __name__ == '__main__':
    print("\n" + "="*60)
    print("🚀 Disc You IA Backend (Gemini) iniciando...")
    print("="*60)
    print(f"📍 Modelo: {MODELO if IA_DISPONIVEL else 'NÃO DISPONÍVEL'}")
    print(f"🔗 Endpoint: POST http://localhost:5000/api/chat")
    print(f"💡 Health Check: GET http://localhost:5000/api/health")
    print(f"📝 Para editar o prompt de sistema, veja a variável SYSTEM_PROMPT")
    print("="*60 + "\n")
    
    if not IA_DISPONIVEL:
        print("⚠️  AVISO: Gemini API não está disponível!")
        print("Configure a variável GEMINI_API_KEY para usar a IA\n")
    
    app.run(debug=False, port=5000, host='0.0.0.0')
