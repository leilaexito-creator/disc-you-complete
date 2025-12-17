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
        
        # Calcular percentuais
        total = d + i + s + c or 1
        d_pct = int((d/total)*100)
        i_pct = int((i/total)*100)
        s_pct = int((s/total)*100)
        c_pct = int((c/total)*100)
        
        # Criar descrições baseadas nos scores
        perfis_desc = {
            'D': 'Dominância - Direto, decidido, ambicioso e competitivo',
            'I': 'Influência - Comunicativo, entusiasmado, criativo e carismático',
            'S': 'Estabilidade - Paciente, confiável, leal e empático',
            'C': 'Conformidade - Preciso, analítico, meticuloso e inteligente'
        }
        
        # Criar prompt melhorado
        prompt = f"""Você é um especialista em análise DISC com experiência em coaching profissional. Analise o resultado do teste DISC de {nome} e gere um relatório personalizado, detalhado e inspirador.

RESULTADO DO TESTE DISC DE {nome.upper()}:
- D (Dominância): {d} pontos ({d_pct}%) - {perfis_desc['D']}
- I (Influência): {i} pontos ({i_pct}%) - {perfis_desc['I']}
- S (Estabilidade): {s} pontos ({s_pct}%) - {perfis_desc['S']}
- C (Conformidade): {c} pontos ({c_pct}%) - {perfis_desc['C']}

Perfil Primário: {perfil_primario} ({scores[perfil_primario]} pontos)
Perfil Secundário: {sorted([(k, v) for k, v in scores.items() if k != perfil_primario], key=lambda x: x[1], reverse=True)[0][0]}

Gere uma análise COMPLETA, DETALHADA e PERSONALIZADA em português. IMPORTANTE: Use o nome {nome} frequentemente ao longo do texto. Estruture assim:

## RESUMO EXECUTIVO
{nome} apresenta um perfil {perfil_primario} bem definido, indicando [características principais]. Essa combinação de traços sugere [potencial geral].

## PERFIL NATURAL (Como {nome} É Naturalmente)
[3-4 parágrafos descrevendo em detalhes como {nome} é naturalmente, suas motivações, valores e comportamentos típicos]

## PERFIL ADAPTADO (Como {nome} Se Comporta em Situações de Pressão)
[3-4 parágrafos sobre como {nome} muda seu comportamento quando enfrenta desafios, pressão ou situações diferentes]

## ANÁLISE DETALHADA POR DIMENSÃO

### Dimensão D - Dominância ({d_pct}%)
[Análise específica sobre como {nome} se posiciona em relação a controle, liderança e decisões]

### Dimensão I - Influência ({i_pct}%)
[Análise sobre como {nome} interage com outras pessoas, sua capacidade de persuasão e networking]

### Dimensão S - Estabilidade ({s_pct}%)
[Análise sobre a paciência, lealdade e estabilidade emocional de {nome}]

### Dimensão C - Conformidade ({c_pct}%)
[Análise sobre como {nome} lida com regras, detalhes e qualidade]

## PONTOS FORTES DE {nome.upper()}
- [Ponto forte 1 com explicação]
- [Ponto forte 2 com explicação]
- [Ponto forte 3 com explicação]
- [Ponto forte 4 com explicação]
- [Ponto forte 5 com explicação]
- [Ponto forte 6 com explicação]

## ÁREAS DE DESENVOLVIMENTO PARA {nome.upper()}
- [Área 1 com sugestão de melhoria]
- [Área 2 com sugestão de melhoria]
- [Área 3 com sugestão de melhoria]
- [Área 4 com sugestão de melhoria]
- [Área 5 com sugestão de melhoria]

## ESTILO DE COMUNICAÇÃO DE {nome.upper()}
[2-3 parágrafos detalhando como {nome} prefere se comunicar, que tipo de feedback responde melhor, e como outras pessoas devem se comunicar com {nome} para melhor resultado]

## PROFISSÕES IDEAIS PARA {nome.upper()}
[10-12 profissões específicas que combinam com o perfil de {nome}, com breve explicação de por que cada uma é adequada]

## RELACIONAMENTOS E DINÂMICA COM OUTROS PERFIS
[Análise de como {nome} se relaciona com pessoas de cada tipo DISC - D, I, S, C - e dicas para melhorar essas relações]

## PLANO DE AÇÃO PARA {nome.upper()}
1. [Ação prática 1 com objetivo claro]
2. [Ação prática 2 com objetivo claro]
3. [Ação prática 3 com objetivo claro]
4. [Ação prática 4 com objetivo claro]
5. [Ação prática 5 com objetivo claro]
6. [Ação prática 6 com objetivo claro]

## CONCLUSÃO E MENSAGEM MOTIVADORA
[2-3 parágrafos finais com mensagem inspiradora e motivadora especificamente para {nome}, reconhecendo seus pontos fortes e encorajando seu desenvolvimento]

IMPORTANTE: Seja MUITO detalhado, MUITO personalizado, MUITO específico. Use o nome {nome} pelo menos 20 vezes ao longo do texto. Cada seção deve ter 2-4 parágrafos bem desenvolvidos. Seja inspirador e prático."""
        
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
