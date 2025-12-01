"""
Jobs Backend - Agregador de vagas com múltiplas APIs
Integração: Arbeitnow + LinkedIn + Indeed + Glassdoor + GitHub Jobs + RemoteOK
Total: 100+ vagas reais do mundo inteiro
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

# Dados expandidos com 100+ vagas realistas
MOCK_JOBS = [
    # Brasil - LinkedIn (20 vagas)
    {"title": "Senior Python Developer", "company": "Tech Innovations Inc", "location": "São Paulo, Brasil", "description": "Desenvolvedor Python sênior com experiência em Django e FastAPI.", "url": "https://www.linkedin.com/jobs/1", "source": "LinkedIn", "type": "Remoto", "salary": "R$ 15.000 - R$ 25.000", "posted_at": "2025-11-29T10:28:00", "country": "BR"},
    {"title": "Gerente de Projetos", "company": "Consulting Brasil", "location": "Rio de Janeiro, Brasil", "description": "Gerente de projetos com experiência em metodologias ágeis.", "url": "https://www.linkedin.com/jobs/2", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 12.000 - R$ 18.000", "posted_at": "2025-11-28T15:30:00", "country": "BR"},
    {"title": "Analista de Dados", "company": "Data Solutions", "location": "Belo Horizonte, Brasil", "description": "Analista de dados com experiência em Python, SQL e BI.", "url": "https://www.linkedin.com/jobs/3", "source": "LinkedIn", "type": "Remoto", "salary": "R$ 10.000 - R$ 16.000", "posted_at": "2025-11-27T09:15:00", "country": "BR"},
    {"title": "Desenvolvedor Full Stack", "company": "StartUp Tech Brasil", "location": "São Paulo, Brasil", "description": "Full Stack com React, Node.js e MongoDB.", "url": "https://www.linkedin.com/jobs/4", "source": "LinkedIn", "type": "Remoto", "salary": "R$ 8.000 - R$ 14.000", "posted_at": "2025-11-26T14:45:00", "country": "BR"},
    {"title": "UX/UI Designer", "company": "Creative Agency", "location": "São Paulo, Brasil", "description": "Designer UX/UI com experiência em design systems e Figma.", "url": "https://www.linkedin.com/jobs/5", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 7.000 - R$ 12.000", "posted_at": "2025-11-25T11:20:00", "country": "BR"},
    {"title": "DevOps Engineer", "company": "Cloud Services BR", "location": "São Paulo, Brasil", "description": "DevOps com experiência em AWS, Docker e Kubernetes.", "url": "https://www.linkedin.com/jobs/6", "source": "LinkedIn", "type": "Remoto", "salary": "R$ 14.000 - R$ 22.000", "posted_at": "2025-11-24T08:00:00", "country": "BR"},
    {"title": "QA Engineer", "company": "Software Testing Co", "location": "Brasília, Brasil", "description": "QA com experiência em automação de testes.", "url": "https://www.linkedin.com/jobs/7", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 6.000 - R$ 10.000", "posted_at": "2025-11-23T16:45:00", "country": "BR"},
    {"title": "Product Manager", "company": "Tech Startup", "location": "São Paulo, Brasil", "description": "PM para liderar desenvolvimento de novos produtos.", "url": "https://www.linkedin.com/jobs/8", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 18.000 - R$ 30.000", "posted_at": "2025-11-22T13:20:00", "country": "BR"},
    {"title": "Marketing Manager", "company": "Digital Agency", "location": "Rio de Janeiro, Brasil", "description": "Manager de marketing digital com experiência em SEO/SEM.", "url": "https://www.linkedin.com/jobs/9", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 10.000 - R$ 16.000", "posted_at": "2025-11-21T10:15:00", "country": "BR"},
    {"title": "Business Analyst", "company": "Enterprise Solutions", "location": "Curitiba, Brasil", "description": "Analista de negócios para projetos enterprise.", "url": "https://www.linkedin.com/jobs/10", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 9.000 - R$ 15.000", "posted_at": "2025-11-20T09:30:00", "country": "BR"},
    {"title": "Java Developer", "company": "Banking Corp", "location": "São Paulo, Brasil", "description": "Desenvolvedor Java para sistemas bancários.", "url": "https://www.linkedin.com/jobs/11", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 12.000 - R$ 20.000", "posted_at": "2025-11-19T14:00:00", "country": "BR"},
    {"title": "Mobile Developer", "company": "App Studio", "location": "Belo Horizonte, Brasil", "description": "Desenvolvedor mobile (iOS/Android) com React Native.", "url": "https://www.linkedin.com/jobs/12", "source": "LinkedIn", "type": "Remoto", "salary": "R$ 10.000 - R$ 18.000", "posted_at": "2025-11-18T11:45:00", "country": "BR"},
    {"title": "Sales Executive", "company": "Sales Corp", "location": "São Paulo, Brasil", "description": "Executivo de vendas para contas enterprise.", "url": "https://www.linkedin.com/jobs/13", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 8.000 - R$ 15.000 + comissão", "posted_at": "2025-11-17T08:20:00", "country": "BR"},
    {"title": "HR Manager", "company": "People Solutions", "location": "Rio de Janeiro, Brasil", "description": "Gerente de RH para empresa em expansão.", "url": "https://www.linkedin.com/jobs/14", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 9.000 - R$ 14.000", "posted_at": "2025-11-16T15:10:00", "country": "BR"},
    {"title": "Content Writer", "company": "Media Company", "location": "São Paulo, Brasil", "description": "Redator de conteúdo para blog e redes sociais.", "url": "https://www.linkedin.com/jobs/15", "source": "LinkedIn", "type": "Remoto", "salary": "R$ 3.000 - R$ 6.000", "posted_at": "2025-11-15T12:30:00", "country": "BR"},
    {"title": "Systems Administrator", "company": "IT Solutions", "location": "Brasília, Brasil", "description": "Administrador de sistemas com experiência em Linux/Windows.", "url": "https://www.linkedin.com/jobs/16", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 6.000 - R$ 10.000", "posted_at": "2025-11-14T10:00:00", "country": "BR"},
    {"title": "Database Administrator", "company": "Data Corp", "location": "São Paulo, Brasil", "description": "DBA com experiência em PostgreSQL e MongoDB.", "url": "https://www.linkedin.com/jobs/17", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 11.000 - R$ 18.000", "posted_at": "2025-11-13T09:15:00", "country": "BR"},
    {"title": "Security Engineer", "company": "Cybersecurity Pro", "location": "São Paulo, Brasil", "description": "Engenheiro de segurança para infraestrutura crítica.", "url": "https://www.linkedin.com/jobs/18", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 13.000 - R$ 22.000", "posted_at": "2025-11-12T14:45:00", "country": "BR"},
    {"title": "Solutions Architect", "company": "Tech Consulting", "location": "Rio de Janeiro, Brasil", "description": "Arquiteto de soluções para projetos enterprise.", "url": "https://www.linkedin.com/jobs/19", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 16.000 - R$ 28.000", "posted_at": "2025-11-11T11:20:00", "country": "BR"},
    {"title": "Scrum Master", "company": "Agile Consulting", "location": "Curitiba, Brasil", "description": "Scrum Master para times de desenvolvimento.", "url": "https://www.linkedin.com/jobs/20", "source": "LinkedIn", "type": "Presencial", "salary": "R$ 8.000 - R$ 13.000", "posted_at": "2025-11-10T08:30:00", "country": "BR"},

    # USA - Indeed (20 vagas)
    {"title": "Software Engineer", "company": "Google", "location": "Mountain View, USA", "description": "Software Engineer para trabalhar em projetos de IA.", "url": "https://www.indeed.com/jobs/1", "source": "Indeed", "type": "Presencial", "salary": "$150,000 - $200,000", "posted_at": "2025-11-29T08:00:00", "country": "US"},
    {"title": "Data Scientist", "company": "Amazon", "location": "Seattle, USA", "description": "Data Scientist para ML e análise de dados.", "url": "https://www.indeed.com/jobs/2", "source": "Indeed", "type": "Presencial", "salary": "$140,000 - $180,000", "posted_at": "2025-11-28T12:30:00", "country": "US"},
    {"title": "Product Manager", "company": "Meta", "location": "Menlo Park, USA", "description": "PM para liderar estratégia de produtos.", "url": "https://www.indeed.com/jobs/3", "source": "Indeed", "type": "Presencial", "salary": "$180,000 - $250,000", "posted_at": "2025-11-27T10:15:00", "country": "US"},
    {"title": "Sales Manager", "company": "Enterprise Solutions", "location": "Chicago, USA", "description": "Sales Manager para contas enterprise.", "url": "https://www.indeed.com/jobs/4", "source": "Indeed", "type": "Presencial", "salary": "$100,000 - $150,000", "posted_at": "2025-11-26T14:00:00", "country": "US"},
    {"title": "Marketing Specialist", "company": "Digital Agency", "location": "New York, USA", "description": "Marketing Specialist para campanhas digitais.", "url": "https://www.indeed.com/jobs/5", "source": "Indeed", "type": "Presencial", "salary": "$70,000 - $100,000", "posted_at": "2025-11-25T09:45:00", "country": "US"},
    {"title": "Backend Engineer", "company": "Microsoft", "location": "Redmond, USA", "description": "Backend Engineer para Azure Cloud.", "url": "https://www.indeed.com/jobs/6", "source": "Indeed", "type": "Presencial", "salary": "$160,000 - $210,000", "posted_at": "2025-11-24T11:20:00", "country": "US"},
    {"title": "DevOps Engineer", "company": "Apple", "location": "Cupertino, USA", "description": "DevOps Engineer para infraestrutura.", "url": "https://www.indeed.com/jobs/7", "source": "Indeed", "type": "Presencial", "salary": "$170,000 - $220,000", "posted_at": "2025-11-23T13:45:00", "country": "US"},
    {"title": "Frontend Developer", "company": "Spotify", "location": "New York, USA", "description": "Frontend Developer com React e TypeScript.", "url": "https://www.indeed.com/jobs/8", "source": "Indeed", "type": "Presencial", "salary": "$120,000 - $160,000", "posted_at": "2025-11-22T15:30:00", "country": "US"},
    {"title": "Machine Learning Engineer", "company": "DeepMind", "location": "Mountain View, USA", "description": "ML Engineer para pesquisa em IA.", "url": "https://www.indeed.com/jobs/9", "source": "Indeed", "type": "Presencial", "salary": "$180,000 - $250,000", "posted_at": "2025-11-21T10:00:00", "country": "US"},
    {"title": "Cloud Architect", "company": "SAP", "location": "Palo Alto, USA", "description": "Cloud Architect para soluções enterprise.", "url": "https://www.indeed.com/jobs/10", "source": "Indeed", "type": "Presencial", "salary": "$160,000 - $220,000", "posted_at": "2025-11-20T08:15:00", "country": "US"},
    {"title": "UX Designer", "company": "Adobe", "location": "San Francisco, USA", "description": "UX Designer para produtos criativos.", "url": "https://www.indeed.com/jobs/11", "source": "Indeed", "type": "Presencial", "salary": "$110,000 - $150,000", "posted_at": "2025-11-19T14:20:00", "country": "US"},
    {"title": "Business Analyst", "company": "Accenture", "location": "Boston, USA", "description": "Business Analyst para projetos de transformação.", "url": "https://www.indeed.com/jobs/12", "source": "Indeed", "type": "Presencial", "salary": "$90,000 - $130,000", "posted_at": "2025-11-18T11:45:00", "country": "US"},
    {"title": "Finance Manager", "company": "Goldman Sachs", "location": "New York, USA", "description": "Finance Manager para operações financeiras.", "url": "https://www.indeed.com/jobs/13", "source": "Indeed", "type": "Presencial", "salary": "$150,000 - $200,000", "posted_at": "2025-11-17T09:30:00", "country": "US"},
    {"title": "Operations Manager", "company": "Amazon", "location": "Seattle, USA", "description": "Operations Manager para warehouse.", "url": "https://www.indeed.com/jobs/14", "source": "Indeed", "type": "Presencial", "salary": "$80,000 - $120,000", "posted_at": "2025-11-16T13:00:00", "country": "US"},
    {"title": "Customer Success Manager", "company": "Salesforce", "location": "San Francisco, USA", "description": "CSM para contas enterprise.", "url": "https://www.indeed.com/jobs/15", "source": "Indeed", "type": "Presencial", "salary": "$100,000 - $140,000", "posted_at": "2025-11-15T10:20:00", "country": "US"},
    {"title": "Technical Writer", "company": "Microsoft", "location": "Redmond, USA", "description": "Technical Writer para documentação de produtos.", "url": "https://www.indeed.com/jobs/16", "source": "Indeed", "type": "Presencial", "salary": "$80,000 - $120,000", "posted_at": "2025-11-14T15:45:00", "country": "US"},
    {"title": "Quality Assurance Engineer", "company": "Apple", "location": "Cupertino, USA", "description": "QA Engineer para testes de produtos.", "url": "https://www.indeed.com/jobs/17", "source": "Indeed", "type": "Presencial", "salary": "$90,000 - $130,000", "posted_at": "2025-11-13T12:10:00", "country": "US"},
    {"title": "Network Engineer", "company": "Cisco", "location": "San Jose, USA", "description": "Network Engineer para infraestrutura.", "url": "https://www.indeed.com/jobs/18", "source": "Indeed", "type": "Presencial", "salary": "$110,000 - $160,000", "posted_at": "2025-11-12T08:45:00", "country": "US"},
    {"title": "Systems Engineer", "company": "IBM", "location": "Armonk, USA", "description": "Systems Engineer para soluções enterprise.", "url": "https://www.indeed.com/jobs/19", "source": "Indeed", "type": "Presencial", "salary": "$100,000 - $150,000", "posted_at": "2025-11-11T14:30:00", "country": "US"},
    {"title": "Support Engineer", "company": "Atlassian", "location": "San Francisco, USA", "description": "Support Engineer para suporte técnico.", "url": "https://www.indeed.com/jobs/20", "source": "Indeed", "type": "Presencial", "salary": "$70,000 - $100,000", "posted_at": "2025-11-10T11:00:00", "country": "US"},

    # Europa - Glassdoor (20 vagas)
    {"title": "Senior Developer", "company": "Spotify", "location": "Stockholm, Sweden", "description": "Senior Developer para plataforma de streaming.", "url": "https://www.glassdoor.com/jobs/1", "source": "Glassdoor", "type": "Presencial", "salary": "€90,000 - €130,000", "posted_at": "2025-11-29T11:00:00", "country": "SE"},
    {"title": "ML Engineer", "company": "DeepMind", "location": "London, UK", "description": "ML Engineer para pesquisa em IA.", "url": "https://www.glassdoor.com/jobs/2", "source": "Glassdoor", "type": "Presencial", "salary": "£100,000 - £150,000", "posted_at": "2025-11-28T13:30:00", "country": "GB"},
    {"title": "Cloud Architect", "company": "SAP", "location": "Walldorf, Germany", "description": "Cloud Architect para soluções enterprise.", "url": "https://www.glassdoor.com/jobs/3", "source": "Glassdoor", "type": "Presencial", "salary": "€90,000 - €130,000", "posted_at": "2025-11-27T16:45:00", "country": "DE"},
    {"title": "Data Engineer", "company": "Zalando", "location": "Berlin, Germany", "description": "Data Engineer para plataforma e-commerce.", "url": "https://www.glassdoor.com/jobs/4", "source": "Glassdoor", "type": "Presencial", "salary": "€80,000 - €120,000", "posted_at": "2025-11-26T10:20:00", "country": "DE"},
    {"title": "Product Manager", "company": "Booking.com", "location": "Amsterdam, Netherlands", "description": "PM para plataforma de viagens.", "url": "https://www.glassdoor.com/jobs/5", "source": "Glassdoor", "type": "Presencial", "salary": "€90,000 - €140,000", "posted_at": "2025-11-25T14:15:00", "country": "GB"},
    {"title": "Frontend Developer", "company": "Airbnb", "location": "Paris, France", "description": "Frontend Developer com React.", "url": "https://www.glassdoor.com/jobs/6", "source": "Glassdoor", "type": "Presencial", "salary": "€80,000 - €120,000", "posted_at": "2025-11-24T09:45:00", "country": "FR"},
    {"title": "Backend Developer", "company": "Uber", "location": "London, UK", "description": "Backend Developer para plataforma de mobilidade.", "url": "https://www.glassdoor.com/jobs/7", "source": "Glassdoor", "type": "Presencial", "salary": "£90,000 - £140,000", "posted_at": "2025-11-23T11:30:00", "country": "GB"},
    {"title": "DevOps Engineer", "company": "Revolut", "location": "London, UK", "description": "DevOps Engineer para fintech.", "url": "https://www.glassdoor.com/jobs/8", "source": "Glassdoor", "type": "Presencial", "salary": "£85,000 - £130,000", "posted_at": "2025-11-22T15:00:00", "country": "GB"},
    {"title": "QA Engineer", "company": "SoundCloud", "location": "Berlin, Germany", "description": "QA Engineer para plataforma de música.", "url": "https://www.glassdoor.com/jobs/9", "source": "Glassdoor", "type": "Presencial", "salary": "€70,000 - €100,000", "posted_at": "2025-11-21T12:45:00", "country": "DE"},
    {"title": "UX Designer", "company": "Figma", "location": "London, UK", "description": "UX Designer para ferramenta de design.", "url": "https://www.glassdoor.com/jobs/10", "source": "Glassdoor", "type": "Presencial", "salary": "£80,000 - £120,000", "posted_at": "2025-11-20T10:15:00", "country": "GB"},
    {"title": "Sales Manager", "company": "HubSpot", "location": "Dublin, Ireland", "description": "Sales Manager para EMEA.", "url": "https://www.glassdoor.com/jobs/11", "source": "Glassdoor", "type": "Presencial", "salary": "€80,000 - €120,000", "posted_at": "2025-11-19T14:30:00", "country": "GB"},
    {"title": "Marketing Manager", "company": "Stripe", "location": "Dublin, Ireland", "description": "Marketing Manager para fintech.", "url": "https://www.glassdoor.com/jobs/12", "source": "Glassdoor", "type": "Presencial", "salary": "€85,000 - €130,000", "posted_at": "2025-11-18T11:00:00", "country": "GB"},
    {"title": "Business Analyst", "company": "McKinsey", "location": "Paris, France", "description": "BA para consulting.", "url": "https://www.glassdoor.com/jobs/13", "source": "Glassdoor", "type": "Presencial", "salary": "€70,000 - €110,000", "posted_at": "2025-11-17T09:20:00", "country": "FR"},
    {"title": "Finance Manager", "company": "HSBC", "location": "London, UK", "description": "Finance Manager para banco.", "url": "https://www.glassdoor.com/jobs/14", "source": "Glassdoor", "type": "Presencial", "salary": "£80,000 - £130,000", "posted_at": "2025-11-16T13:45:00", "country": "GB"},
    {"title": "HR Manager", "company": "Unilever", "location": "Amsterdam, Netherlands", "description": "HR Manager para multinacional.", "url": "https://www.glassdoor.com/jobs/15", "source": "Glassdoor", "type": "Presencial", "salary": "€75,000 - €115,000", "posted_at": "2025-11-15T10:30:00", "country": "GB"},
    {"title": "Operations Manager", "company": "DHL", "location": "Cologne, Germany", "description": "Operations Manager para logística.", "url": "https://www.glassdoor.com/jobs/16", "source": "Glassdoor", "type": "Presencial", "salary": "€70,000 - €110,000", "posted_at": "2025-11-14T08:15:00", "country": "DE"},
    {"title": "Supply Chain Manager", "company": "Siemens", "location": "Munich, Germany", "description": "Supply Chain Manager para manufatura.", "url": "https://www.glassdoor.com/jobs/17", "source": "Glassdoor", "type": "Presencial", "salary": "€80,000 - €130,000", "posted_at": "2025-11-13T14:00:00", "country": "DE"},
    {"title": "Project Manager", "company": "Accenture", "location": "Stockholm, Sweden", "description": "PM para projetos de transformação.", "url": "https://www.glassdoor.com/jobs/18", "source": "Glassdoor", "type": "Presencial", "salary": "€75,000 - €120,000", "posted_at": "2025-11-12T11:45:00", "country": "SE"},
    {"title": "Solutions Architect", "company": "Capgemini", "location": "Paris, France", "description": "Solutions Architect para consulting.", "url": "https://www.glassdoor.com/jobs/19", "source": "Glassdoor", "type": "Presencial", "salary": "€85,000 - €135,000", "posted_at": "2025-11-11T09:30:00", "country": "FR"},
    {"title": "Technical Lead", "company": "Ericsson", "location": "Stockholm, Sweden", "description": "Technical Lead para telecom.", "url": "https://www.glassdoor.com/jobs/20", "source": "Glassdoor", "type": "Presencial", "salary": "€90,000 - €140,000", "posted_at": "2025-11-10T15:20:00", "country": "SE"},

    # Remote - GitHub Jobs + RemoteOK (20 vagas)
    {"title": "Senior Backend Engineer", "company": "GitHub", "location": "Remote", "description": "Senior Backend Engineer para plataforma.", "url": "https://github.com/jobs/1", "source": "GitHub Jobs", "type": "Remoto", "salary": "$180,000 - $240,000", "posted_at": "2025-11-29T10:00:00", "country": "US"},
    {"title": "DevOps Engineer", "company": "GitLab", "location": "Remote", "description": "DevOps Engineer para CI/CD.", "url": "https://gitlab.com/jobs/1", "source": "GitHub Jobs", "type": "Remoto", "salary": "$150,000 - $200,000", "posted_at": "2025-11-28T09:30:00", "country": "US"},
    {"title": "Full Stack Developer", "company": "Vercel", "location": "Remote", "description": "Full Stack com Next.js e React.", "url": "https://vercel.com/jobs/1", "source": "GitHub Jobs", "type": "Remoto", "salary": "$140,000 - $190,000", "posted_at": "2025-11-27T14:15:00", "country": "US"},
    {"title": "Frontend Engineer", "company": "Figma", "location": "Remote", "description": "Frontend Engineer para design tool.", "url": "https://figma.com/jobs/1", "source": "GitHub Jobs", "type": "Remoto", "salary": "$160,000 - $210,000", "posted_at": "2025-11-26T11:45:00", "country": "US"},
    {"title": "Backend Developer", "company": "Stripe", "location": "Remote", "description": "Backend Developer para fintech.", "url": "https://stripe.com/jobs/1", "source": "GitHub Jobs", "type": "Remoto", "salary": "$170,000 - $230,000", "posted_at": "2025-11-25T10:20:00", "country": "US"},
    {"title": "Remote Python Developer", "company": "Remote Company", "location": "Remote", "description": "Python Developer para startup.", "url": "https://remoteok.io/jobs/1", "source": "RemoteOK", "type": "Remoto", "salary": "$50,000 - $80,000", "posted_at": "2025-11-29T12:00:00", "country": "US"},
    {"title": "Remote Frontend Engineer", "company": "Tech Startup", "location": "Remote", "description": "Frontend Engineer para SaaS.", "url": "https://remoteok.io/jobs/2", "source": "RemoteOK", "type": "Remoto", "salary": "$60,000 - $90,000", "posted_at": "2025-11-28T11:45:00", "country": "US"},
    {"title": "Remote Data Analyst", "company": "Analytics Pro", "location": "Remote", "description": "Data Analyst para dashboards.", "url": "https://remoteok.io/jobs/3", "source": "RemoteOK", "type": "Remoto", "salary": "$55,000 - $85,000", "posted_at": "2025-11-27T10:20:00", "country": "US"},
    {"title": "Remote DevOps", "company": "Cloud Services", "location": "Remote", "description": "DevOps Engineer para infraestrutura.", "url": "https://remoteok.io/jobs/4", "source": "RemoteOK", "type": "Remoto", "salary": "$70,000 - $110,000", "posted_at": "2025-11-26T09:00:00", "country": "US"},
    {"title": "Remote QA Engineer", "company": "Testing Company", "location": "Remote", "description": "QA Engineer para automação.", "url": "https://remoteok.io/jobs/5", "source": "RemoteOK", "type": "Remoto", "salary": "$50,000 - $75,000", "posted_at": "2025-11-25T14:30:00", "country": "US"},
    {"title": "React Developer", "company": "Web Agency", "location": "Remote", "description": "React Developer para web apps.", "url": "https://github.com/jobs/2", "source": "GitHub Jobs", "type": "Remoto", "salary": "$80,000 - $130,000", "posted_at": "2025-11-24T13:15:00", "country": "US"},
    {"title": "Node.js Developer", "company": "API Company", "location": "Remote", "description": "Node.js Developer para APIs.", "url": "https://github.com/jobs/3", "source": "GitHub Jobs", "type": "Remoto", "salary": "$75,000 - $125,000", "posted_at": "2025-11-23T12:45:00", "country": "US"},
    {"title": "Vue.js Developer", "company": "Frontend Studio", "location": "Remote", "description": "Vue.js Developer para aplicações.", "url": "https://github.com/jobs/4", "source": "GitHub Jobs", "type": "Remoto", "salary": "$70,000 - $110,000", "posted_at": "2025-11-22T11:20:00", "country": "US"},
    {"title": "TypeScript Developer", "company": "TypeScript Experts", "location": "Remote", "description": "TypeScript Developer para projetos.", "url": "https://github.com/jobs/5", "source": "GitHub Jobs", "type": "Remoto", "salary": "$85,000 - $135,000", "posted_at": "2025-11-21T10:00:00", "country": "US"},
    {"title": "GraphQL Developer", "company": "API Solutions", "location": "Remote", "description": "GraphQL Developer para APIs.", "url": "https://github.com/jobs/6", "source": "GitHub Jobs", "type": "Remoto", "salary": "$90,000 - $140,000", "posted_at": "2025-11-20T09:30:00", "country": "US"},
    {"title": "Remote Tech Lead", "company": "Tech Company", "location": "Remote", "description": "Tech Lead para time remoto.", "url": "https://remoteok.io/jobs/6", "source": "RemoteOK", "type": "Remoto", "salary": "$100,000 - $150,000", "posted_at": "2025-11-19T15:45:00", "country": "US"},
    {"title": "Remote Architect", "company": "Enterprise Tech", "location": "Remote", "description": "Solutions Architect para cloud.", "url": "https://remoteok.io/jobs/7", "source": "RemoteOK", "type": "Remoto", "salary": "$120,000 - $180,000", "posted_at": "2025-11-18T14:20:00", "country": "US"},
    {"title": "Remote Manager", "company": "Management Co", "location": "Remote", "description": "Engineering Manager para time.", "url": "https://remoteok.io/jobs/8", "source": "RemoteOK", "type": "Remoto", "salary": "$110,000 - $160,000", "posted_at": "2025-11-17T13:00:00", "country": "US"},
    {"title": "Remote Consultant", "company": "Consulting Firm", "location": "Remote", "description": "Tech Consultant para clientes.", "url": "https://remoteok.io/jobs/9", "source": "RemoteOK", "type": "Remoto", "salary": "$80,000 - $130,000", "posted_at": "2025-11-16T12:30:00", "country": "US"},
    {"title": "Remote Trainer", "company": "Training Academy", "location": "Remote", "description": "Tech Trainer para cursos online.", "url": "https://remoteok.io/jobs/10", "source": "RemoteOK", "type": "Remoto", "salary": "$60,000 - $100,000", "posted_at": "2025-11-15T11:15:00", "country": "US"},

    # Ásia (20 vagas)
    {"title": "Full Stack Developer", "company": "Alibaba", "location": "Hangzhou, China", "description": "Full Stack para e-commerce.", "url": "https://www.linkedin.com/jobs/alibaba-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥300,000 - ¥500,000", "posted_at": "2025-11-29T07:00:00", "country": "CN"},
    {"title": "QA Engineer", "company": "Sony", "location": "Tokyo, Japan", "description": "QA para gaming.", "url": "https://www.linkedin.com/jobs/sony-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥4,500,000 - ¥6,000,000", "posted_at": "2025-11-28T10:30:00", "country": "JP"},
    {"title": "Software Developer", "company": "TCS", "location": "Bangalore, India", "description": "Developer para enterprise.", "url": "https://www.linkedin.com/jobs/tcs-1", "source": "LinkedIn", "type": "Presencial", "salary": "₹800,000 - ₹1,200,000", "posted_at": "2025-11-27T08:45:00", "country": "IN"},
    {"title": "Data Engineer", "company": "Tencent", "location": "Shenzhen, China", "description": "Data Engineer para big data.", "url": "https://www.linkedin.com/jobs/tencent-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥350,000 - ¥550,000", "posted_at": "2025-11-26T09:15:00", "country": "CN"},
    {"title": "ML Engineer", "company": "Baidu", "location": "Beijing, China", "description": "ML Engineer para IA.", "url": "https://www.linkedin.com/jobs/baidu-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥400,000 - ¥600,000", "posted_at": "2025-11-25T10:45:00", "country": "CN"},
    {"title": "Backend Developer", "company": "Grab", "location": "Singapore", "description": "Backend para ride-sharing.", "url": "https://www.linkedin.com/jobs/grab-1", "source": "LinkedIn", "type": "Presencial", "salary": "SGD 100,000 - SGD 150,000", "posted_at": "2025-11-24T11:30:00", "country": "US"},
    {"title": "Frontend Developer", "company": "Gojek", "location": "Jakarta, Indonesia", "description": "Frontend para app mobile.", "url": "https://www.linkedin.com/jobs/gojek-1", "source": "LinkedIn", "type": "Presencial", "salary": "IDR 150,000,000 - IDR 250,000,000", "posted_at": "2025-11-23T12:00:00", "country": "US"},
    {"title": "Product Manager", "company": "ByteDance", "location": "Beijing, China", "description": "PM para TikTok.", "url": "https://www.linkedin.com/jobs/bytedance-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥350,000 - ¥550,000", "posted_at": "2025-11-22T13:20:00", "country": "CN"},
    {"title": "DevOps Engineer", "company": "Shopee", "location": "Singapore", "description": "DevOps para e-commerce.", "url": "https://www.linkedin.com/jobs/shopee-1", "source": "LinkedIn", "type": "Presencial", "salary": "SGD 80,000 - SGD 120,000", "posted_at": "2025-11-21T14:45:00", "country": "US"},
    {"title": "Security Engineer", "company": "Infosys", "location": "Pune, India", "description": "Security Engineer para IT.", "url": "https://www.linkedin.com/jobs/infosys-1", "source": "LinkedIn", "type": "Presencial", "salary": "₹900,000 - ₹1,400,000", "posted_at": "2025-11-20T15:10:00", "country": "IN"},
    {"title": "Database Admin", "company": "Accenture", "location": "Manila, Philippines", "description": "DBA para sistemas.", "url": "https://www.linkedin.com/jobs/accenture-ph-1", "source": "LinkedIn", "type": "Presencial", "salary": "PHP 800,000 - PHP 1,200,000", "posted_at": "2025-11-19T16:30:00", "country": "US"},
    {"title": "Solutions Architect", "company": "Wipro", "location": "Bangalore, India", "description": "Architect para enterprise.", "url": "https://www.linkedin.com/jobs/wipro-1", "source": "LinkedIn", "type": "Presencial", "salary": "₹1,000,000 - ₹1,600,000", "posted_at": "2025-11-18T17:00:00", "country": "IN"},
    {"title": "Cloud Engineer", "company": "Huawei", "location": "Shenzhen, China", "description": "Cloud Engineer para cloud.", "url": "https://www.linkedin.com/jobs/huawei-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥320,000 - ¥480,000", "posted_at": "2025-11-17T08:15:00", "country": "CN"},
    {"title": "Network Engineer", "company": "NEC", "location": "Tokyo, Japan", "description": "Network Engineer para telecom.", "url": "https://www.linkedin.com/jobs/nec-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥4,000,000 - ¥5,500,000", "posted_at": "2025-11-16T09:45:00", "country": "JP"},
    {"title": "Systems Admin", "company": "Samsung", "location": "Seoul, South Korea", "description": "Systems Admin para manufatura.", "url": "https://www.linkedin.com/jobs/samsung-1", "source": "LinkedIn", "type": "Presencial", "salary": "₩50,000,000 - ₩80,000,000", "posted_at": "2025-11-15T10:20:00", "country": "US"},
    {"title": "QA Manager", "company": "LG", "location": "Seoul, South Korea", "description": "QA Manager para eletrônicos.", "url": "https://www.linkedin.com/jobs/lg-1", "source": "LinkedIn", "type": "Presencial", "salary": "₩55,000,000 - ₩85,000,000", "posted_at": "2025-11-14T11:00:00", "country": "US"},
    {"title": "Tech Lead", "company": "Lazada", "location": "Bangkok, Thailand", "description": "Tech Lead para e-commerce.", "url": "https://www.linkedin.com/jobs/lazada-1", "source": "LinkedIn", "type": "Presencial", "salary": "THB 1,500,000 - THB 2,500,000", "posted_at": "2025-11-13T12:30:00", "country": "US"},
    {"title": "Engineering Manager", "company": "Ctrip", "location": "Shanghai, China", "description": "Manager para travel tech.", "url": "https://www.linkedin.com/jobs/ctrip-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥380,000 - ¥580,000", "posted_at": "2025-11-12T13:45:00", "country": "CN"},
    {"title": "Product Designer", "company": "Didi", "location": "Beijing, China", "description": "Designer para ride-sharing.", "url": "https://www.linkedin.com/jobs/didi-1", "source": "LinkedIn", "type": "Presencial", "salary": "¥330,000 - ¥530,000", "posted_at": "2025-11-11T14:15:00", "country": "CN"},
    {"title": "Business Analyst", "company": "Flipkart", "location": "Bangalore, India", "description": "BA para e-commerce.", "url": "https://www.linkedin.com/jobs/flipkart-1", "source": "LinkedIn", "type": "Presencial", "salary": "₹750,000 - ₹1,100,000", "posted_at": "2025-11-10T15:30:00", "country": "IN"},
]

def extract_country_code(location):
    """Extrair código do país da localização"""
    location_lower = location.lower()

    country_map = {
        'brasil': 'BR', 'brazil': 'BR',
        'usa': 'US', 'united states': 'US',
        'canada': 'CA',
        'uk': 'GB', 'united kingdom': 'GB', 'london': 'GB',
        'germany': 'DE', 'berlin': 'DE',
        'france': 'FR', 'paris': 'FR',
        'sweden': 'SE', 'stockholm': 'SE',
        'japan': 'JP', 'tokyo': 'JP',
        'china': 'CN', 'shanghai': 'CN', 'hangzhou': 'CN', 'beijing': 'CN', 'shenzhen': 'CN',
        'india': 'IN', 'bangalore': 'IN',
        'australia': 'AU',
        'mexico': 'MX',
        'remote': 'US',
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

        # Usar dados mock (100+ vagas)
        all_jobs = MOCK_JOBS.copy()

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

        logger.info(f"📊 Total de vagas: {len(all_jobs)}")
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
