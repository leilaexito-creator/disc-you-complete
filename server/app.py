from flask import Flask, request, jsonify
from flask_cors import CORS
from ai_coach import AICoach
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Inicializa o coach de IA
try:
    coach = AICoach(api_key=os.getenv('OPENAI_API_KEY'))
except ValueError as e:
    print(f"Aviso: {e}")
    coach = None

@app.route('/api/mentoria-individual', methods=['POST'])
def mentoria_individual():
    """Endpoint para mentoria individual com IA"""
    try:
        data = request.json
        mensagem = data.get('mensagem', '')
        sessao_atual = data.get('sessao_atual')
        
        if not mensagem:
            return jsonify({'erro': 'Mensagem vazia'}), 400
        
        if not coach:
            return jsonify({'erro': 'Coach de IA não inicializado. Configure OPENAI_API_KEY.'}), 500
        
        # Gera resposta usando OpenAI
        resposta = coach.generate_response(mensagem, session_id=sessao_atual)
        
        return jsonify({
            'resposta': resposta,
            'sessao': sessao_atual,
            'modelo': coach.model
        })
        
    except Exception as e:
        print(f"Erro: {e}")
        return jsonify({'erro': str(e)}), 500

@app.route('/api/reset-coaching', methods=['POST'])
def reset_coaching():
    """Reseta o histórico de coaching"""
    try:
        if coach:
            coach.reset_history()
        return jsonify({'status': 'sucesso'})
    except Exception as e:
        return jsonify({'erro': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Verifica saúde da API"""
    return jsonify({
        'status': 'ok',
        'coach_inicializado': coach is not None,
        'modelo': coach.model if coach else 'N/A'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
