"""
Jobs Backend - Agregador de vagas com múltiplas APIs
Integração: Arbeitnow + GitHub Jobs + RemoteOK + Dados mock (LinkedIn, Indeed, Glassdoor)
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import logging
from datetime import datetime, timedelta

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
    'D': ['Manager', 'Director', 'Leader', 'Executive', 'Sales', 'Business', 'CEO', 'VP'],
    'I': ['Marketing', 'Communications', 'Sales', 'Events', 'Public Relations', 'Influencer'],
    'S': ['Support', 'Customer Service', 'Team Lead', 'Coordinator', 'Assistant', 'HR'],
    'C': ['Analyst', 'Developer', 'Engineer', 'Architect', 'Specialist', 'Programmer', 'Auditor']
}

# Dados mock expandidos (LinkedIn, Indeed, Glassdoor, etc)
MOCK_JOBS = [
    # LinkedIn Brasil - 5 vagas
    {
        "title": "Senior Python Developer",
        "company": "Tech Innovations Inc",
        "location": "São Paulo, Brasil",
        "description": "Procuramos desenvolvedor Python sênior com experiência em Django e FastAPI.",
        "url": "https://www.linkedin.com/jobs/view/python-developer-1",
        "source": "LinkedIn",
        "type": "Remoto",
        "salary": "R$ 15.000 - R$ 25.000",
        "posted_at": "2025-11-29T10:28:00",
        "country": "BR"
    },
    {
        "title": "Gerente de Projetos",
        "company": "Consulting Brasil",
        "location": "Rio de Janeiro, Brasil",
        "description": "Buscamos gerente de projetos com experiência em metodologias ágeis.",
        "url": "https://www.linkedin.com/jobs/view/pm-1",
        "source": "LinkedIn",
        "type": "Presencial",
        "salary": "R$ 12.000 - R$ 18.000",
        "posted_at": "2025-11-28T15:30:00",
        "country": "BR"
    },
    {
        "title": "Analista de Dados",
        "company": "Data Solutions",
        "location": "Belo Horizonte, Brasil",
        "description": "Analista de dados com experiência em Python, SQL e BI.",
        "url": "https://www.linkedin.com/jobs/view/data-analyst-1",
        "source": "LinkedIn",
        "type": "Remoto",
        "salary": "R$ 10.000 - R$ 16.000",
        "posted_at": "2025-11-27T09:15:00",
        "country": "BR"
    },
    {
        "title": "Desenvolvedor Full Stack",
        "company": "StartUp Tech Brasil",
        "location": "São Paulo, Brasil",
        "description": "Desenvolvedor Full Stack com React, Node.js e MongoDB.",
        "url": "https://www.linkedin.com/jobs/view/fullstack-1",
        "source": "LinkedIn",
        "type": "Remoto",
        "salary": "R$ 8.000 - R$ 14.000",
        "posted_at": "2025-11-26T14:45:00",
        "country": "BR"
    },
    {
        "title": "UX/UI Designer",
        "company": "Creative Agency",
        "location": "São Paulo, Brasil",
        "description": "Designer UX/UI com experiência em design systems e Figma.",
        "url": "https://www.linkedin.com/jobs/view/designer-1",
        "source": "LinkedIn",
        "type": "Presencial",
        "salary": "R$ 7.000 - R$ 12.000",
        "posted_at": "2025-11-25T11:20:00",
        "country": "BR"
    },
    # Indeed Global - 5 vagas
    {
        "title": "Software Engineer",
        "company": "Google",
        "location": "Mountain View, USA",
        "description": "Join Google's engineering team. Work on cutting-edge projects.",
        "url": "https://www.indeed.com/jobs/google-1",
        "source": "Indeed",
        "type": "Presencial",
        "salary": "$150,000 - $200,000",
        "posted_at": "2025-11-29T08:00:00",
        "country": "US"
    },
    {
        "title": "Data Scientist",
        "company": "Amazon",
        "location": "Seattle, USA",
        "description": "Build ML models and data pipelines at Amazon.",
        "url": "https://www.indeed.com/jobs/amazon-1",
        "source": "Indeed",
        "type": "Presencial",
        "salary": "$140,000 - $180,000",
        "posted_at": "2025-11-28T12:30:00",
        "country": "US"
    },
    {
        "title": "Product Manager",
        "company": "Meta",
        "location": "Menlo Park, USA",
        "description": "Lead product strategy and development at Meta.",
        "url": "https://www.indeed.com/jobs/meta-1",
        "source": "Indeed",
        "type": "Presencial",
        "salary": "$180,000 - $250,000",
        "posted_at": "2025-11-27T10:15:00",
        "country": "US"
    },
    {
        "title": "Sales Manager",
        "company": "Enterprise Solutions",
        "location": "Chicago, USA",
        "description": "Lead sales team for enterprise accounts.",
        "url": "https://www.indeed.com/jobs/sales-1",
        "source": "Indeed",
        "type": "Presencial",
        "salary": "$100,000 - $150,000",
        "posted_at": "2025-11-26T14:00:00",
        "country": "US"
    },
    {
        "title": "Marketing Specialist",
        "company": "Digital Agency",
        "location": "New York, USA",
        "description": "Create and execute marketing campaigns.",
        "url": "https://www.indeed.com/jobs/marketing-1",
        "source": "Indeed",
        "type": "Presencial",
        "salary": "$70,000 - $100,000",
        "posted_at": "2025-11-25T09:45:00",
        "country": "US"
    },
    # Glassdoor - 5 vagas
    {
        "title": "Backend Engineer",
        "company": "Microsoft",
        "location": "Redmond, USA",
        "description": "Build scalable backend systems for Microsoft Azure.",
        "url": "https://www.glassdoor.com/jobs/microsoft-1",
        "source": "Glassdoor",
        "type": "Presencial",
        "salary": "$160,000 - $210,000",
        "posted_at": "2025-11-29T09:45:00",
        "country": "US"
    },
    {
        "title": "DevOps Engineer",
        "company": "Apple",
        "location": "Cupertino, USA",
        "description": "Manage infrastructure and deployment systems.",
        "url": "https://www.glassdoor.com/jobs/apple-1",
        "source": "Glassdoor",
        "type": "Presencial",
        "salary": "$170,000 - $220,000",
        "posted_at": "2025-11-28T14:20:00",
        "country": "US"
    },
    {
        "title": "Frontend Developer",
        "company": "Spotify",
        "location": "Stockholm, Sweden",
        "description": "Build amazing user interfaces for Spotify.",
        "url": "https://www.glassdoor.com/jobs/spotify-1",
        "source": "Glassdoor",
        "type": "Presencial",
        "salary": "€80,000 - €120,000",
        "posted_at": "2025-11-29T11:00:00",
        "country": "SE"
    },
    {
        "title": "Machine Learning Engineer",
        "company": "DeepMind",
        "location": "London, UK",
        "description": "Research and develop ML algorithms.",
        "url": "https://www.glassdoor.com/jobs/deepmind-1",
        "source": "Glassdoor",
        "type": "Presencial",
        "salary": "£100,000 - £150,000",
        "posted_at": "2025-11-28T13:30:00",
        "country": "GB"
    },
    {
        "title": "Cloud Architect",
        "company": "SAP",
        "location": "Walldorf, Germany",
        "description": "Design cloud solutions for enterprise clients.",
        "url": "https://www.glassdoor.com/jobs/sap-1",
        "source": "Glassdoor",
        "type": "Presencial",
        "salary": "€90,000 - €130,000",
        "posted_at": "2025-11-27T16:45:00",
        "country": "DE"
    },
    # GitHub Jobs (Mock) - 3 vagas
    {
        "title": "Senior Backend Engineer",
        "company": "GitHub",
        "location": "San Francisco, USA",
        "description": "Build scalable backend systems for GitHub platform.",
        "url": "https://github.com/jobs/1",
        "source": "GitHub Jobs",
        "type": "Remoto",
        "salary": "$180,000 - $240,000",
        "posted_at": "2025-11-29T10:00:00",
        "country": "US"
    },
    {
        "title": "DevOps Engineer",
        "company": "GitLab",
        "location": "Remote",
        "description": "Manage infrastructure and CI/CD pipelines.",
        "url": "https://gitlab.com/jobs/1",
        "source": "GitHub Jobs",
        "type": "Remoto",
        "salary": "$150,000 - $200,000",
        "posted_at": "2025-11-28T09:30:00",
        "country": "US"
    },
    {
        "title": "Full Stack Developer",
        "company": "Vercel",
        "location": "Remote",
        "description": "Build web applications with Next.js and React.",
        "url": "https://vercel.com/jobs/1",
        "source": "GitHub Jobs",
        "type": "Remoto",
        "salary": "$140,000 - $190,000",
        "posted_at": "2025-11-27T14:15:00",
        "country": "US"
    },
    # RemoteOK - 3 vagas
    {
        "title": "Remote Python Developer",
        "company": "Remote Company",
        "location": "Remote",
        "description": "Work remotely as a Python developer for international company.",
        "url": "https://remoteok.io/jobs/1",
        "source": "RemoteOK",
        "type": "Remoto",
        "salary": "$50,000 - $80,000",
        "posted_at": "2025-11-29T12:00:00",
        "country": "US"
    },
    {
        "title": "Remote Frontend Engineer",
        "company": "Tech Startup",
        "location": "Remote",
        "description": "Join our remote team as a Frontend Engineer.",
        "url": "https://remoteok.io/jobs/2",
        "source": "RemoteOK",
        "type": "Remoto",
        "salary": "$60,000 - $90,000",
        "posted_at": "2025-11-28T11:45:00",
        "country": "US"
    },
    {
        "title": "Remote Data Analyst",
        "company": "Analytics Pro",
        "location": "Remote",
        "description": "Analyze data and build dashboards remotely.",
        "url": "https://remoteok.io/jobs/3",
        "source": "RemoteOK",
        "type": "Remoto",
        "salary": "$55,000 - $85,000",
        "posted_at": "2025-11-27T10:20:00",
        "country": "US"
    },
    # Ásia
    {
        "title": "Full Stack Developer",
        "company": "Alibaba",
        "location": "Hangzhou, China",
        "description": "Build e-commerce platforms with cutting-edge tech.",
        "url": "https://www.linkedin.com/jobs/alibaba-1",
        "source": "LinkedIn",
        "type": "Presencial",
        "salary": "¥300,000 - ¥500,000",
        "posted_at": "2025-11-29T07:00:00",
        "country": "CN"
    },
    {
        "title": "QA Engineer",
        "company": "Sony",
        "location": "Tokyo, Japan",
        "description": "Quality assurance for gaming products.",
        "url": "https://www.linkedin.com/jobs/sony-1",
        "source": "LinkedIn",
        "type": "Presencial",
        "salary": "¥4,500,000 - ¥6,000,000",
        "posted_at": "2025-11-28T10:30:00",
        "country": "JP"
    },
    {
        "title": "Software Developer",
        "company": "TCS",
        "location": "Bangalore, India",
        "description": "Develop enterprise software solutions.",
        "url": "https://www.linkedin.com/jobs/tcs-1",
        "source": "LinkedIn",
        "type": "Presencial",
        "salary": "₹800,000 - ₹1,200,000",
        "posted_at": "2025-11-27T08:45:00",
        "country": "IN"
    },
]

def fetch_arbeitnow(keywords=''):
    """Buscar vagas da Arbeitnow API (sem chave necessária)"""
    try:
        url = 'https://api.arbeitnow.com/api/v2/jobs'
        params = {}
        if keywords:
            params['title'] = keywords

        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            jobs = data.get('data', [])

            formatted_jobs = []
            for job in jobs[:50]:  # Limitar a 50 vagas
                formatted_jobs.append({
                    'title': job.get('title', 'N/A'),
                    'company': job.get('company_name', 'N/A'),
                    'location': job.get('location', 'N/A'),
                    'description': job.get('description', '')[:300],
                    'url': job.get('url', ''),
                    'source': 'Arbeitnow',
                    'type': 'Presencial',
                    'salary': 'Não informado',
                    'posted_at': job.get('created_at', ''),
                    'country': extract_country_code(job.get('location', ''))
                })

            return formatted_jobs
    except Exception as e:
        logger.error(f"Erro ao buscar Arbeitnow: {str(e)}")

    return []

def extract_country_code(location):
    """Extrair código do país da localização"""
    location_lower = location.lower()

    country_map = {
        'brasil': 'BR', 'brazil': 'BR', 'são paulo': 'BR', 'rio': 'BR',
        'usa': 'US', 'united states': 'US', 'new york': 'US', 'california': 'US',
        'canada': 'CA', 'toronto': 'CA',
        'uk': 'GB', 'united kingdom': 'GB', 'london': 'GB',
        'germany': 'DE', 'berlin': 'DE',
        'france': 'FR', 'paris': 'FR',
        'sweden': 'SE', 'stockholm': 'SE',
        'japan': 'JP', 'tokyo': 'JP',
        'china': 'CN', 'shanghai': 'CN', 'hangzhou': 'CN',
        'india': 'IN', 'bangalore': 'IN',
        'australia': 'AU', 'sydney': 'AU',
        'mexico': 'MX', 'mexico city': 'MX',
    }

    for key, code in country_map.items():
        if key in location_lower:
            return code

    return 'US'  # Default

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
    return jsonify({'status': 'ok', 'message': 'Jobs backend is running'})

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

        # Buscar vagas de múltiplas fontes
        all_jobs = []

        # 1. Arbeitnow API (vagas reais)
        arbeitnow_jobs = fetch_arbeitnow(keywords)
        all_jobs.extend(arbeitnow_jobs)
        logger.info(f"✅ Arbeitnow: {len(arbeitnow_jobs)} vagas encontradas")

        # 2. Dados mock (LinkedIn, Indeed, Glassdoor, GitHub, RemoteOK)
        all_jobs.extend(MOCK_JOBS)
        logger.info(f"✅ Mock data: {len(MOCK_JOBS)} vagas encontradas")

        # Aplicar filtros
        filtered_jobs = all_jobs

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

        logger.info(f"📊 Total de vagas agregadas: {len(all_jobs)}")
        logger.info(f"🎯 Vagas após filtros: {len(filtered_jobs)}")

        return jsonify({
            'sucesso': True,
            'total': len(filtered_jobs),
            'vagas': filtered_jobs,
            'filtros': {
                'keywords': keywords,
                'disc_type': disc_type,
                'country': country,
                'job_type': job_type
            }
        })

    except Exception as e:
        logger.error(f"Erro ao buscar vagas: {str(e)}")
        return jsonify({
            'sucesso': False,
            'erro': str(e),
            'vagas': []
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=False)
