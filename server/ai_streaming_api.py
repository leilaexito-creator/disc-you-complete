"""
API Flask para streaming de análise da IA em tempo real
"""

from flask import Flask, request, jsonify, stream_with_context, Response
from flask_cors import CORS
import google.generativeai as genai
import os
import json
import logging

app = Flask(__name__)
CORS(app)

# Configurar logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/tmp/ai_streaming_api.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

# Configurar Gemini
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
genai.configure(api_key=GEMINI_API_KEY)

@app.route('/api/health', methods=['GET'])
def health():
    """Health check"""
    return {'status': 'ok', 'service': 'AI Streaming API'}, 200

@app.route('/api/analyze-disc-stream', methods=['POST'])
def analyze_disc_stream():
    """Streaming de análise DISC da IA"""
    try:
        data = request.get_json()
        
        nome = data.get('nome', 'Usuário DISC')
        d = int(data.get('d', 0))
        i = int(data.get('i', 0))
        s = int(data.get('s', 0))
        c = int(data.get('c', 0))
        
        logger.info(f"Iniciando análise streaming para {nome}: D={d}, I={i}, S={s}, C={c}")
        
        # Determinar perfil primário
        scores = {'D': d, 'I': i, 'S': s, 'C': c}
        perfil_primario = max(scores, key=scores.get)
        
        # Criar prompt
        prompt = f"""Você é um especialista em análise DISC. Analise o resultado do teste DISC de {nome} e gere um relatório personalizado e detalhado.

Resultado do teste DISC:
- D (Dominância): {d}/25 ({int((d/25)*100)}%)
- I (Influência): {i}/25 ({int((i/25)*100)}%)
- S (Estabilidade): {s}/25 ({int((s/25)*100)}%)
- C (Conformidade): {c}/25 ({int((c/25)*100)}%)

Perfil Primário: {perfil_primario}

Gere uma análise completa e personalizada em português, usando o nome {nome} ao longo do texto. Estruture assim:

## RESUMO EXECUTIVO
[2-3 frases sobre o perfil geral]

## PERFIL NATURAL (Como {nome} é)
[2-3 parágrafos descrevendo como {nome} é naturalmente]

## PERFIL ADAPTADO (Como {nome} se comporta)
[2-3 parágrafos sobre comportamento em situações de pressão]

## PONTOS FORTES
[5-6 pontos fortes de {nome}]

## ÁREAS DE DESENVOLVIMENTO
[5-6 áreas para desenvolvimento]

## ESTILO DE COMUNICAÇÃO
[1-2 parágrafos sobre como {nome} se comunica]

## PROFISSÕES RECOMENDADAS
[8-10 profissões ideais]

## RELACIONAMENTOS
[1-2 parágrafos sobre relacionamentos com outros perfis]

## PLANO DE AÇÃO
[5-6 ações práticas]

## CONCLUSÃO
[Mensagem motivadora para {nome}]

Seja detalhado, personalizado e inspirador. Use o nome {nome} frequentemente."""
        
        def generate():
            """Generator para streaming"""
            try:
                model = genai.GenerativeModel('gemini-2.0-flash')
                
                # Usar streaming direto (sem context manager)
                response = model.generate_content(prompt, stream=True)
                
                for chunk in response:
                    if chunk.text:
                        # Enviar chunk como JSON
                        yield f"data: {json.dumps({'text': chunk.text})}\n\n"
                
                # Enviar sinal de conclusão
                yield f"data: {json.dumps({'complete': True})}\n\n"
                
            except Exception as e:
                logger.error(f"Erro no streaming: {str(e)}")
                yield f"data: {json.dumps({'error': str(e)})}\n\n"
        
        return Response(
            stream_with_context(generate()),
            mimetype='text/event-stream',
            headers={
                'Cache-Control': 'no-cache',
                'X-Accel-Buffering': 'no'
            }
        )
        
    except Exception as e:
        logger.error(f"Erro ao iniciar streaming: {str(e)}")
        return {'error': str(e)}, 500

if __name__ == '__main__':
    logger.info("Iniciando AI Streaming API na porta 5004")
    app.run(host='0.0.0.0', port=5004, debug=False)
