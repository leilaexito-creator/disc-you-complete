"""
Módulo para gerar análise personalizada do teste DISC usando Google Gemini IA
"""

import google.generativeai as genai
import os
import json

# Configurar Gemini
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
genai.configure(api_key=GEMINI_API_KEY)

def gerar_analise_disc(nome: str, d: int, i: int, s: int, c: int) -> dict:
    """
    Gera análise personalizada do teste DISC usando Gemini IA
    
    Args:
        nome: Nome da pessoa
        d: Pontuação D (Dominância)
        i: Pontuação I (Influência)
        s: Pontuação S (Estabilidade)
        c: Pontuação C (Conformidade)
    
    Returns:
        dict com análises geradas pela IA
    """
    
    # Determinar perfil primário
    scores = {'D': d, 'I': i, 'S': s, 'C': c}
    perfil_primario = max(scores, key=scores.get)
    
    # Criar prompt para Gemini
    prompt = f"""
Você é um especialista em análise DISC. Analise o resultado do teste DISC de {nome} e gere um relatório personalizado e detalhado.

Resultado do teste DISC:
- D (Dominância): {d}/25 ({int((d/25)*100)}%)
- I (Influência): {i}/25 ({int((i/25)*100)}%)
- S (Estabilidade): {s}/25 ({int((s/25)*100)}%)
- C (Conformidade): {c}/25 ({int((c/25)*100)}%)

Perfil Primário: {perfil_primario}

Por favor, gere um relatório em JSON com as seguintes seções (use o nome {nome} ao longo do texto):

1. "resumo_executivo": Um resumo de 2-3 frases sobre o perfil geral de {nome}
2. "perfil_natural": Descrição detalhada de como {nome} é naturalmente (2-3 parágrafos)
3. "perfil_adaptado": Como {nome} se comporta em situações de pressão (2-3 parágrafos)
4. "pontos_fortes": Lista de 5-6 pontos fortes de {nome}
5. "areas_desenvolvimento": Lista de 5-6 áreas onde {nome} pode desenvolver
6. "estilo_comunicacao": Como {nome} se comunica melhor (1-2 parágrafos)
7. "profissoes_recomendadas": Lista de 8-10 profissões ideais para {nome}
8. "dicas_relacionamentos": Como {nome} se relaciona com outros perfis DISC (1-2 parágrafos)
9. "plano_acao": 5-6 ações práticas que {nome} pode tomar para melhorar
10. "conclusao": Mensagem motivadora e inspiradora para {nome} (1-2 parágrafos)

Retorne APENAS o JSON válido, sem explicações adicionais.
"""
    
    try:
        model = genai.GenerativeModel('gemini-2.0-flash')
        response = model.generate_content(prompt)
        
        # Extrair JSON da resposta
        response_text = response.text
        
        # Tentar parsear JSON
        try:
            # Se a resposta começar com ```json, remover
            if response_text.startswith('```json'):
                response_text = response_text[7:]
            if response_text.startswith('```'):
                response_text = response_text[3:]
            if response_text.endswith('```'):
                response_text = response_text[:-3]
            
            analise = json.loads(response_text.strip())
        except json.JSONDecodeError:
            # Se não conseguir parsear, retornar resposta como texto
            analise = {
                "resumo_executivo": response_text[:200],
                "perfil_natural": response_text,
                "perfil_adaptado": "Análise em progresso",
                "pontos_fortes": [],
                "areas_desenvolvimento": [],
                "estilo_comunicacao": "",
                "profissoes_recomendadas": [],
                "dicas_relacionamentos": "",
                "plano_acao": [],
                "conclusao": ""
            }
        
        return analise
        
    except Exception as e:
        print(f"Erro ao gerar análise: {str(e)}")
        return {
            "resumo_executivo": f"Erro ao gerar análise: {str(e)}",
            "perfil_natural": "",
            "perfil_adaptado": "",
            "pontos_fortes": [],
            "areas_desenvolvimento": [],
            "estilo_comunicacao": "",
            "profissoes_recomendadas": [],
            "dicas_relacionamentos": "",
            "plano_acao": [],
            "conclusao": ""
        }

if __name__ == "__main__":
    # Teste
    resultado = gerar_analise_disc("João Silva", 22, 24, 18, 16)
    print(json.dumps(resultado, indent=2, ensure_ascii=False))
