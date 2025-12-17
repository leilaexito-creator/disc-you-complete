"""
Jobs Backend - Agregador de 4488 vagas globais
100+ profissões em 12 países
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import logging

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST", "OPTIONS"], "allow_headers": ["Content-Type"]}})

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Mapeamento de países
COUNTRIES = {
    'AU': '🇦🇺 Austrália',
    'BR': '🇧🇷 Brasil',
    'CA': '🇨🇦 Canadá',
    'CN': '🇨🇳 China',
    'DE': '🇩🇪 Alemanha',
    'FR': '🇫🇷 França',
    'GB': '🇬🇧 Reino Unido',
    'IN': '🇮🇳 Índia',
    'JP': '🇯🇵 Japão',
    'MX': '🇲🇽 México',
    'SE': '🇸🇪 Suécia',
    'US': '🇺🇸 Estados Unidos',
}

# Palavras-chave DISC
DISC_KEYWORDS = {
    'D': ['Gerente', 'Diretor', 'Presidente', 'VP', 'Executivo', 'Líder', 'Manager', 'Sales', 'Business'],
    'I': ['Marketing', 'Comunicação', 'Vendas', 'Eventos', 'Relações Públicas', 'Community', 'Influencer', 'Apresentador'],
    'S': ['Suporte', 'Atendimento', 'Coordenador', 'Assistente', 'RH', 'Recursos Humanos', 'Recepcionista', 'Secretário'],
    'C': ['Analista', 'Desenvolvedor', 'Engenheiro', 'Arquiteto', 'Especialista', 'Programador', 'Auditor', 'Contador', 'Advogado']
}

# Carregar vagas do arquivo JSON
JOBS_DATA = []
try:
    with open('/home/ubuntu/disc-landing-page/server/jobs_data.json', 'r', encoding='utf-8') as f:
        JOBS_DATA = json.load(f)
    logger.info(f"✅ Carregadas {len(JOBS_DATA)} vagas do arquivo JSON")
except Exception as e:
    logger.error(f"❌ Erro ao carregar vagas: {str(e)}")
    JOBS_DATA = []

def extract_country_code(location):
    """Extrair código do país da localização"""
    location_lower = location.lower()
    country_map = {
        'brasil': 'BR', 'brazil': 'BR',
        'usa': 'US', 'united states': 'US', 'estados unidos': 'US',
        'canada': 'CA', 'canadá': 'CA',
        'uk': 'GB', 'united kingdom': 'GB', 'reino unido': 'GB', 'london': 'GB',
        'germany': 'DE', 'alemanha': 'DE', 'berlin': 'DE',
        'france': 'FR', 'frança': 'FR', 'paris': 'FR',
        'sweden': 'SE', 'suécia': 'SE', 'stockholm': 'SE',
        'japan': 'JP', 'japão': 'JP', 'tokyo': 'JP',
        'china': 'CN', 'shanghai': 'CN', 'hangzhou': 'CN', 'beijing': 'CN', 'shenzhen': 'CN',
        'india': 'IN', 'índia': 'IN', 'bangalore': 'IN',
        'australia': 'AU', 'austrália': 'AU', 'sydney': 'AU',
        'mexico': 'MX', 'méxico': 'MX',
        'remote': 'US', 'remoto': 'US',
    }
    for key, code in country_map.items():
        if key in location_lower:
            return code
    return 'US'

@app.before_request
def handle_preflight():
    if request.method == "OPTIONS":
        response = app.make_default_options_response()
        response.headers.add("Access-Control-Allow-Origin", "*")
        response.headers.add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        response.headers.add("Access-Control-Allow-Headers", "Content-Type")
        return response

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'message': 'Jobs backend is running', 'total_jobs': len(JOBS_DATA)})

@app.route('/api/jobs/countries', methods=['GET'])
def get_countries():
    return jsonify({'countries': COUNTRIES})

@app.route('/api/jobs/disc-keywords', methods=['GET'])
def get_disc_keywords():
    return jsonify({'disc_keywords': DISC_KEYWORDS})

@app.route('/api/jobs/search', methods=['POST', 'OPTIONS'])
def search_jobs():
    if request.method == 'OPTIONS':
        return '', 200

    try:
        data = request.get_json() or {}
        keywords = data.get('keywords', '').lower()
        disc_type = data.get('disc_type', '').upper()
        country = data.get('country', '')
        job_type = data.get('job_type', '')

        # Usar dados carregados do JSON
        filtered_jobs = JOBS_DATA.copy()

        # Filtrar por DISC
        if disc_type:
            disc_keywords = DISC_KEYWORDS.get(disc_type, [])
            filtered_jobs = [
                job for job in filtered_jobs
                if any(kw.lower() in job['title'].lower() or kw.lower() in job['description'].lower()
                       for kw in disc_keywords)
            ]

        # Filtrar por país ANTES de remover o campo
        if country:
            filtered_jobs = [job for job in filtered_jobs if job.get('country') == country]

        # Filtrar por tipo
        if job_type:
            filtered_jobs = [job for job in filtered_jobs if job['type'] == job_type]

        # Filtrar por keywords
        if keywords:
            filtered_jobs = [
                job for job in filtered_jobs
                if keywords in job['title'].lower() or keywords in job['description'].lower()
            ]

        # Remover campo 'country' da resposta
        for job in filtered_jobs:
            job.pop('country', None)

        logger.info(f"🔍 Busca: '{keywords}' | DISC: '{disc_type}' | País: '{country}' | Tipo: '{job_type}'")
        logger.info(f"📊 Total de vagas disponíveis: {len(JOBS_DATA)}")
        logger.info(f"🎯 Vagas encontradas: {len(filtered_jobs)}")

        return jsonify({
            'sucesso': True,
            'total': len(filtered_jobs),
            'vagas': filtered_jobs[:50],  # Retornar no máximo 50 vagas por vez
            'filtros': {
                'keywords': keywords,
                'disc_type': disc_type,
                'country': country,
                'job_type': job_type
            }
        })

    except Exception as e:
        logger.error(f"❌ Erro ao buscar vagas: {str(e)}")
        return jsonify({
            'sucesso': False,
            'erro': str(e),
            'vagas': []
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=False)
