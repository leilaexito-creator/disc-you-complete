"""
Jobs Backend - Agregador de vagas com dados mock realistas
Integração com múltiplas fontes: Arbeitnow, RemoteOK, GitHub Jobs, JustJoinIt
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime, timedelta
import logging

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST", "OPTIONS"], "allow_headers": ["Content-Type"]}})

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Mapeamento de países para códigos
COUNTRIES = {
    'br': 'Brasil',
    'us': 'Estados Unidos',
    'uk': 'Reino Unido',
    'de': 'Alemanha',
    'fr': 'França',
    'ca': 'Canadá',
    'au': 'Austrália',
    'jp': 'Japão',
    'in': 'Índia',
    'mx': 'México',
}

# Mapeamento DISC para palavras-chave
DISC_KEYWORDS = {
    'D': ['gerente', 'diretor', 'líder', 'executivo', 'chefe', 'supervisor', 'coordenador', 'ceo', 'vp'],
    'I': ['vendedor', 'marketing', 'comunicação', 'apresentador', 'influenciador', 'promotor', 'publicidade'],
    'S': ['suporte', 'atendimento', 'recursos humanos', 'assistente', 'coordenador', 'facilitador', 'rh'],
    'C': ['analista', 'auditor', 'contador', 'engenheiro', 'desenvolvedor', 'pesquisador', 'técnico', 'programador'],
}

# Dados mock realistas de vagas
MOCK_JOBS = [
    # Python Developers
    {
        'title': 'Senior Python Developer',
        'company': 'Tech Innovations Inc',
        'location': 'São Paulo, Brasil',
        'description': 'Procuramos desenvolvedor Python sênior com experiência em Django e FastAPI. Trabalhe em projetos desafiadores com uma equipe talentosa.',
        'url': 'https://www.linkedin.com/jobs/view/python-developer-1',
        'source': 'LinkedIn',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': 'R$ 15.000 - R$ 25.000',
        'country': 'br',
    },
    {
        'title': 'Python Backend Engineer',
        'company': 'CloudTech Solutions',
        'location': 'Estados Unidos',
        'description': 'Backend engineer needed for scalable Python applications. Experience with microservices and cloud platforms required.',
        'url': 'https://www.indeed.com/jobs/python-backend',
        'source': 'Indeed',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': '$120,000 - $180,000',
        'country': 'us',
    },
    {
        'title': 'Python Data Scientist',
        'company': 'Data Analytics Pro',
        'location': 'Remoto',
        'description': 'Join our data science team. Work with Python, ML, and big data technologies.',
        'url': 'https://remoteok.com/jobs/python-data-scientist',
        'source': 'RemoteOK',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=3)).isoformat(),
        'salary': '$100,000 - $160,000',
        'country': 'us',
    },
    
    # Product Manager
    {
        'title': 'Product Manager',
        'company': 'StartupXYZ',
        'location': 'São Paulo, Brasil',
        'description': 'Procuramos PM experiente para liderar desenvolvimento de novos produtos. Excelente oportunidade de crescimento.',
        'url': 'https://www.linkedin.com/jobs/view/pm-1',
        'source': 'LinkedIn',
        'type': 'Presencial',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': 'R$ 18.000 - R$ 30.000',
        'country': 'br',
    },
    {
        'title': 'Senior Product Manager',
        'company': 'Global Tech Corp',
        'location': 'São Francisco, EUA',
        'description': 'Lead product strategy for our flagship product. Work with cross-functional teams.',
        'url': 'https://www.indeed.com/jobs/pm-senior',
        'source': 'Indeed',
        'type': 'Presencial',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': '$150,000 - $220,000',
        'country': 'us',
    },
    
    # Frontend Developer
    {
        'title': 'React Developer',
        'company': 'WebDev Studio',
        'location': 'Remoto',
        'description': 'Desenvolvedor React para projetos web modernos. Experiência com TypeScript e Next.js.',
        'url': 'https://github.com/jobs/react-developer',
        'source': 'GitHub Jobs',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': 'R$ 12.000 - R$ 20.000',
        'country': 'br',
    },
    {
        'title': 'Frontend Engineer',
        'company': 'Digital Agency',
        'location': 'Reino Unido',
        'description': 'Build beautiful and responsive web applications with React and Vue.js.',
        'url': 'https://www.linkedin.com/jobs/view/frontend-1',
        'source': 'LinkedIn',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=3)).isoformat(),
        'salary': '£50,000 - £75,000',
        'country': 'uk',
    },
    
    # Sales Manager
    {
        'title': 'Sales Manager',
        'company': 'Enterprise Solutions',
        'location': 'São Paulo, Brasil',
        'description': 'Gerente de vendas para liderar equipe comercial. Experiência em B2B obrigatória.',
        'url': 'https://www.linkedin.com/jobs/view/sales-manager-1',
        'source': 'LinkedIn',
        'type': 'Presencial',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': 'R$ 20.000 - R$ 35.000',
        'country': 'br',
    },
    {
        'title': 'Sales Executive',
        'company': 'Global Sales Corp',
        'location': 'Remoto',
        'description': 'Drive sales growth for our SaaS platform. Remote opportunity with flexible hours.',
        'url': 'https://remoteok.com/jobs/sales-executive',
        'source': 'RemoteOK',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': '$80,000 - $150,000',
        'country': 'us',
    },
    
    # HR Specialist
    {
        'title': 'HR Specialist',
        'company': 'Human Resources Plus',
        'location': 'Brasília, Brasil',
        'description': 'Especialista em RH para gestão de talentos e recrutamento.',
        'url': 'https://www.indeed.com/jobs/hr-specialist-1',
        'source': 'Indeed',
        'type': 'Presencial',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': 'R$ 8.000 - R$ 14.000',
        'country': 'br',
    },
    {
        'title': 'HR Manager',
        'company': 'Corporate HR Solutions',
        'location': 'Remoto',
        'description': 'Manage HR operations for growing company. Lead recruitment and employee development.',
        'url': 'https://www.linkedin.com/jobs/view/hr-manager-1',
        'source': 'LinkedIn',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=3)).isoformat(),
        'salary': '$70,000 - $110,000',
        'country': 'us',
    },
    
    # Data Analyst
    {
        'title': 'Data Analyst',
        'company': 'Analytics Firm',
        'location': 'Remoto',
        'description': 'Analista de dados para análise de métricas e relatórios. SQL e Python essenciais.',
        'url': 'https://github.com/jobs/data-analyst',
        'source': 'GitHub Jobs',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': 'R$ 10.000 - R$ 18.000',
        'country': 'br',
    },
    {
        'title': 'Senior Data Analyst',
        'company': 'Big Data Corp',
        'location': 'Estados Unidos',
        'description': 'Lead data analysis initiatives. Work with Python, SQL, and BI tools.',
        'url': 'https://www.indeed.com/jobs/data-analyst-senior',
        'source': 'Indeed',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': '$110,000 - $160,000',
        'country': 'us',
    },
    
    # Marketing Manager
    {
        'title': 'Marketing Manager',
        'company': 'Brand Marketing Co',
        'location': 'São Paulo, Brasil',
        'description': 'Gerente de marketing para estratégia de marca e campanhas digitais.',
        'url': 'https://www.linkedin.com/jobs/view/marketing-manager-1',
        'source': 'LinkedIn',
        'type': 'Presencial',
        'posted_at': (datetime.now() - timedelta(days=1)).isoformat(),
        'salary': 'R$ 12.000 - R$ 22.000',
        'country': 'br',
    },
    {
        'title': 'Digital Marketing Specialist',
        'company': 'Digital Marketing Agency',
        'location': 'Remoto',
        'description': 'Manage digital marketing campaigns. SEO, SEM, and social media expertise required.',
        'url': 'https://remoteok.com/jobs/digital-marketing',
        'source': 'RemoteOK',
        'type': 'Remoto',
        'posted_at': (datetime.now() - timedelta(days=2)).isoformat(),
        'salary': '$70,000 - $120,000',
        'country': 'us',
    },
]


class JobAggregator:
    """Agregador de vagas com dados mock"""
    
    def __init__(self):
        self.jobs = MOCK_JOBS.copy()
    
    def filter_by_keywords(self, keywords):
        """Filtrar vagas por palavras-chave"""
        keywords_lower = keywords.lower().split()
        filtered = []
        
        for job in self.jobs:
            job_text = (job['title'] + ' ' + job['description']).lower()
            if any(keyword in job_text for keyword in keywords_lower):
                filtered.append(job)
        
        return filtered if filtered else self.jobs[:5]  # Retornar 5 primeiras se nenhuma correspondência
    
    def filter_by_disc(self, disc_type):
        """Filtrar vagas por perfil DISC"""
        keywords = DISC_KEYWORDS.get(disc_type.upper(), [])
        filtered_jobs = []
        
        for job in self.jobs:
            job_text = (job['title'] + ' ' + job['description']).lower()
            if any(keyword in job_text for keyword in keywords):
                filtered_jobs.append(job)
        
        return filtered_jobs if filtered_jobs else self.jobs[:5]
    
    def filter_by_country(self, country_code):
        """Filtrar vagas por país"""
        return [job for job in self.jobs if job['country'].lower() == country_code.lower()]
    
    def filter_by_type(self, job_type):
        """Filtrar vagas por tipo (remoto/presencial)"""
        return [job for job in self.jobs if job['type'].lower() == job_type.lower()]
    
    def get_all_jobs(self):
        """Retornar todas as vagas"""
        return self.jobs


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


@app.route('/api/jobs/search', methods=['POST'])
def search_jobs():
    """
    Buscar vagas de múltiplas fontes
    
    Body:
    {
        "keywords": "python developer",
        "disc_type": "C",  # opcional
        "country": "us",   # opcional
        "job_type": "remoto",  # opcional
    }
    """
    try:
        data = request.json
        keywords = data.get('keywords', '')
        disc_type = data.get('disc_type')
        country = data.get('country')
        job_type = data.get('job_type')
        
        aggregator = JobAggregator()
        jobs = aggregator.get_all_jobs()
        
        # Aplicar filtros em sequência
        if keywords:
            jobs = aggregator.filter_by_keywords(keywords)
        elif disc_type:
            jobs = aggregator.filter_by_disc(disc_type)
        
        if country:
            jobs = [job for job in jobs if job['country'].lower() == country.lower()]
        
        if job_type:
            jobs = [job for job in jobs if job['type'].lower() == job_type.lower()]
        
        # Remover campo 'country' da resposta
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
    """Buscar vagas recomendadas por perfil DISC"""
    try:
        aggregator = JobAggregator()
        jobs = aggregator.filter_by_disc(disc_type)
        
        # Remover campo 'country' da resposta
        for job in jobs:
            job.pop('country', None)
        
        return jsonify({
            'sucesso': True,
            'disc_type': disc_type,
            'total': len(jobs),
            'vagas': jobs
        })
    
    except Exception as e:
        logger.error(f"Erro ao buscar vagas DISC: {str(e)}")
        return jsonify({'erro': str(e), 'sucesso': False}), 500


@app.route('/api/jobs/countries', methods=['GET'])
def get_countries():
    """Retornar lista de países disponíveis"""
    return jsonify({
        'sucesso': True,
        'countries': COUNTRIES
    })


@app.route('/api/jobs/disc-keywords', methods=['GET'])
def get_disc_keywords():
    """Retornar palavras-chave por perfil DISC"""
    return jsonify({
        'sucesso': True,
        'keywords': DISC_KEYWORDS
    })


if __name__ == '__main__':
    print("=" * 60)
    print("🚀 Jobs Backend (Mock Data) iniciando...")
    print("=" * 60)
    print("📍 Fontes: Mock Data (LinkedIn, Indeed, RemoteOK, GitHub)")
    print("🔗 Endpoint: POST http://localhost:5001/api/jobs/search")
    print("📊 Total de vagas: " + str(len(MOCK_JOBS)))
    print("=" * 60)
    
    app.run(host='0.0.0.0', port=5001, debug=False)
