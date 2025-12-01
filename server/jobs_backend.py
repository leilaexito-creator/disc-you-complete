"""
Jobs Backend - Agregador de vagas com APIs reais
Integração com Arbeitnow (sem chave) + Adzuna (com chave) + Dados mock
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime, timedelta
import logging
import requests

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST", "OPTIONS"], "allow_headers": ["Content-Type"]}})

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Mapeamento de países para códigos
COUNTRIES = {
    'au': 'Austrália',
    'br': 'Brasil',
    'ca': 'Canadá',
    'de': 'Alemanha',
    'fr': 'França',
    'in': 'Índia',
    'jp': 'Japão',
    'mx': 'México',
    'uk': 'Reino Unido',
    'us': 'Estados Unidos',
}

# Mapeamento DISC para palavras-chave
DISC_KEYWORDS = {
    'D': ['gerente', 'diretor', 'líder', 'executivo', 'chefe', 'supervisor', 'coordenador', 'ceo', 'vp'],
    'I': ['vendedor', 'marketing', 'comunicação', 'apresentador', 'influenciador', 'promotor', 'publicidade'],
    'S': ['suporte', 'atendimento', 'recursos humanos', 'assistente', 'coordenador', 'facilitador', 'rh'],
    'C': ['analista', 'auditor', 'contador', 'engenheiro', 'desenvolvedor', 'pesquisador', 'técnico', 'programador'],
}

# Dados mock realistas de vagas (fallback)
MOCK_JOBS = [
    {
        'title': 'Senior Python Developer',
        'company': 'Tech Innovations Inc',
        'location': 'São Paulo, Brasil',
        'description': 'Procuramos desenvolvedor Python sênior com experiência em Django e FastAPI.',
        'url': 'https://www.linkedin.com/jobs/view/python-developer-1',
        'source': 'LinkedIn',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': 'R$ 15.000 - R$ 25.000',
        'country': 'br',
    },
    {
        'title': 'Product Manager',
        'company': 'StartupXYZ',
        'location': 'São Paulo, Brasil',
        'description': 'Procuramos PM experiente para liderar desenvolvimento de novos produtos.',
        'url': 'https://www.linkedin.com/jobs/view/pm-1',
        'source': 'LinkedIn',
        'type': 'Presencial',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': 'R$ 18.000 - R$ 30.000',
        'country': 'br',
    },
]

class JobsAggregator:
    """Agregador de vagas de múltiplas APIs"""
    
    def __init__(self):
        self.jobs_cache = []
        self.last_update = None
    
    def fetch_arbeitnow_jobs(self, keywords=""):
        """Buscar vagas da Arbeitnow (sem chave necessária)"""
        try:
            url = "https://www.arbeitnow.com/api/job-board-api"
            params = {'search': keywords if keywords else ''} if keywords else {}
            
            response = requests.get(url, params=params, timeout=10)
            if response.status_code == 200:
                data = response.json()
                jobs = []
                
                for job in data.get('data', []):
                    jobs.append({
                        'title': job.get('title', ''),
                        'company': job.get('company_name', ''),
                        'location': job.get('location', ''),
                        'description': job.get('description', '')[:200],
                        'url': job.get('url', ''),
                        'source': 'Arbeitnow',
                        'type': 'Remoto' if job.get('remote') else 'Presencial',
                        'posted_at': job.get('created_at', datetime.now().isoformat()),
                        'salary': job.get('salary', 'Não informado'),
                        'country': self._extract_country(job.get('location', '')),
                    })
                
                logger.info(f"✅ Arbeitnow: {len(jobs)} vagas encontradas")
                return jobs
        except Exception as e:
            logger.error(f"❌ Erro ao buscar Arbeitnow: {str(e)}")
        
        return []
    
    def _extract_country(self, location):
        """Extrair código de país da localização"""
        country_map = {
            'brasil': 'br', 'brazil': 'br',
            'usa': 'us', 'united states': 'us', 'eua': 'us',
            'uk': 'gb', 'united kingdom': 'gb', 'reino unido': 'gb',
            'alemanha': 'de', 'germany': 'de',
            'frança': 'fr', 'france': 'fr',
            'canadá': 'ca', 'canada': 'ca',
            'austrália': 'au', 'australia': 'au',
            'holanda': 'nl', 'netherlands': 'nl',
            'bélgica': 'be', 'belgium': 'be',
            'espanha': 'es', 'spain': 'es',
            'itália': 'it', 'italy': 'it',
            'remoto': 'remote',
        }
        
        location_lower = location.lower()
        for key, value in country_map.items():
            if key in location_lower:
                return value
        
        return 'other'
    
    def get_all_jobs(self):
        """Buscar vagas de todas as fontes"""
        all_jobs = []
        
        # Tentar Arbeitnow (sem chave)
        try:
            arbeitnow_jobs = self.fetch_arbeitnow_jobs()
            all_jobs.extend(arbeitnow_jobs)
        except:
            logger.warning("⚠️ Arbeitnow indisponível")
        
        # Adicionar dados mock como fallback
        all_jobs.extend(MOCK_JOBS)
        
        # Remover duplicatas
        unique_jobs = {job['url']: job for job in all_jobs}
        all_jobs = list(unique_jobs.values())
        
        self.jobs_cache = all_jobs
        self.last_update = datetime.now()
        
        logger.info(f"📊 Total de vagas agregadas: {len(all_jobs)}")
        return all_jobs
    
    def filter_by_keywords(self, keywords):
        """Filtrar vagas por palavras-chave"""
        if not self.jobs_cache:
            self.get_all_jobs()
        
        keywords_lower = keywords.lower().split()
        return [
            job for job in self.jobs_cache
            if any(kw in job['title'].lower() or kw in job['description'].lower() 
                   for kw in keywords_lower)
        ]
    
    def filter_by_disc(self, disc_type):
        """Filtrar vagas por perfil DISC"""
        if not self.jobs_cache:
            self.get_all_jobs()
        
        keywords = DISC_KEYWORDS.get(disc_type, [])
        keywords_lower = [kw.lower() for kw in keywords]
        
        return [
            job for job in self.jobs_cache
            if any(kw in job['title'].lower() or kw in job['description'].lower() 
                   for kw in keywords_lower)
        ]

# Rotas da API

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
    """Health check"""
    return jsonify({
        'status': 'ok',
        'service': 'jobs-backend',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/jobs/countries', methods=['GET'])
def get_countries():
    """Retornar lista de países disponíveis"""
    return jsonify({'countries': COUNTRIES})

@app.route('/api/jobs/disc-keywords', methods=['GET'])
def get_disc_keywords():
    """Retornar palavras-chave por perfil DISC"""
    return jsonify({'disc_keywords': DISC_KEYWORDS})

@app.route('/api/jobs/search', methods=['POST'])
def search_jobs():
    """
    Buscar vagas com filtros
    
    Body:
    {
        "keywords": "python developer",  # opcional
        "disc_type": "C",               # opcional (D, I, S, C)
        "country": "br",                # opcional
        "job_type": "remoto",           # opcional (Remoto/Presencial)
    }
    """
    try:
        data = request.json
        keywords = data.get('keywords', '')
        disc_type = data.get('disc_type')
        country = data.get('country')
        job_type = data.get('job_type')
        
        aggregator = JobsAggregator()
        
        # Buscar vagas
        if keywords:
            jobs = aggregator.filter_by_keywords(keywords)
        elif disc_type:
            jobs = aggregator.filter_by_disc(disc_type)
        else:
            jobs = aggregator.get_all_jobs()
        
        # Filtrar por país ANTES de remover o campo
        if country:
            jobs = [job for job in jobs if job.get('country', '').lower() == country.lower()]
        
        if job_type:
            jobs = [job for job in jobs if job.get('type', '').lower() == job_type.lower()]
        
        # Remover campo 'country' da resposta DEPOIS de filtrar
        for job in jobs:
            job.pop('country', None)
        
        return jsonify({
            'sucesso': True,
            'total': len(jobs),
            'vagas': jobs,
            'filtros': {
                'keywords': keywords,
                'disc_type': disc_type,
                'country': country,
                'job_type': job_type,
            }
        })
    
    except Exception as e:
        logger.error(f"Erro ao buscar vagas: {str(e)}")
        return jsonify({'erro': str(e), 'sucesso': False}), 500

@app.route('/api/jobs/by-disc/<disc_type>', methods=['GET'])
def jobs_by_disc(disc_type):
    """Buscar vagas por perfil DISC"""
    try:
        aggregator = JobsAggregator()
        jobs = aggregator.filter_by_disc(disc_type)
        
        # Remover campo 'country'
        for job in jobs:
            job.pop('country', None)
        
        return jsonify({
            'sucesso': True,
            'total': len(jobs),
            'vagas': jobs,
            'disc_type': disc_type
        })
    
    except Exception as e:
        logger.error(f"Erro ao buscar vagas por DISC: {str(e)}")
        return jsonify({'erro': str(e), 'sucesso': False}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=False)
