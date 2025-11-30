"""
Disc You IA Backend
Endpoint: POST /api/disc-you-chat
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
from config import CONFIG
import traceback
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# Configurar CORS
CORS(app, resources={r"/api/*": {"origins": CONFIG.CORS_ORIGINS}})

# Inicializar OpenAI
client = OpenAI(api_key=CONFIG.OPENAI_API_KEY)


@app.route('/api/disc-you-chat', methods=['POST'])
def disc_you_chat():
    """
    Endpoint para chat com Disc You IA
    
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
        "respostaIa": "texto da IA",
        "historicoAtualizado": [
            {"role": "user", "content": "..."},
            {"role": "assistant", "content": "..."}
        ],
        "modoAtual": "CONVERSA_LIVRE" ou "SESSAO_COACHING"
    }
    """
    try:
        data = request.json
        mensagem_do_usuario = data.get('mensagemDoUsuario', '')
        historico = data.get('historico', [])
        modo_atual = data.get('modoAtual', 'CONVERSA_LIVRE')
        
        # Validações
        if not mensagem_do_usuario or not mensagem_do_usuario.strip():
            return jsonify({'error': 'mensagemDoUsuario não pode estar vazia'}), 400
        
        if modo_atual not in ['CONVERSA_LIVRE', 'SESSAO_COACHING']:
            modo_atual = 'CONVERSA_LIVRE'
        
        # Montar system prompt com modo atual
        system_prompt_com_modo = f"{CONFIG.SYSTEM_PROMPT_DISC_YOU}\n\n**MODO ATUAL: {modo_atual}**"
        
        # Preparar mensagens para OpenAI
        messages = [
            {"role": "system", "content": system_prompt_com_modo}
        ]
        
        # Adicionar histórico (se houver)
        if historico and isinstance(historico, list):
            messages.extend(historico)
        
        # Adicionar mensagem atual do usuário
        messages.append({"role": "user", "content": mensagem_do_usuario})
        
        # Chamar OpenAI API
        response = client.chat.completions.create(
            model=CONFIG.OPENAI_MODEL,
            messages=messages,
            temperature=CONFIG.TEMPERATURE,
            max_tokens=CONFIG.MAX_TOKENS
        )
        
        # Extrair resposta
        resposta_ia = response.choices[0].message.content
        
        # Atualizar histórico
        historico_atualizado = historico.copy() if historico else []
        historico_atualizado.append({"role": "user", "content": mensagem_do_usuario})
        historico_atualizado.append({"role": "assistant", "content": resposta_ia})
        
        return jsonify({
            'respostaIa': resposta_ia,
            'historicoAtualizado': historico_atualizado,
            'modoAtual': modo_atual
        }), 200
        
    except Exception as e:
        print(f"Erro: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': str(e),
            'message': 'Erro ao processar sua mensagem'
        }), 500


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'model': CONFIG.OPENAI_MODEL}), 200


if __name__ == '__main__':
    if not CONFIG.OPENAI_API_KEY:
        print("❌ ERRO: OPENAI_API_KEY não está configurada!")
        print("Configure a variável de ambiente OPENAI_API_KEY")
        exit(1)
    
    print(f"🚀 Disc You IA Backend iniciando...")
    print(f"📍 Modelo: {CONFIG.OPENAI_MODEL}")
    print(f"🌡️  Temperatura: {CONFIG.TEMPERATURE}")
    print(f"📊 Max Tokens: {CONFIG.MAX_TOKENS}")
    print(f"🔗 CORS Origins: {CONFIG.CORS_ORIGINS}")
    print(f"🌐 Rodando em http://{CONFIG.HOST}:{CONFIG.PORT}")
    
    app.run(debug=CONFIG.DEBUG, host=CONFIG.HOST, port=CONFIG.PORT)
