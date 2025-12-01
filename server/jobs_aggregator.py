"""
Jobs Aggregator - Integra múltiplas APIs de vagas
Arbeitnow (sem chave) + Adzuna (com chave) + Dados mock
"""

import requests
import logging
from datetime import datetime, timedelta
from typing import List, Dict
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class JobsAggregator:
    def __init__(self, adzuna_key=None):
        self.adzuna_key = adzuna_key
        self.adzuna_id = "5a9c3b8d"  # ID público para teste
        self.jobs_cache = []
        self.last_update = None
        
    def fetch_arbeitnow_jobs(self, keywords="", page=1):
        """Buscar vagas da Arbeitnow (sem chave necessária)"""
        try:
            url = "https://www.arbeitnow.com/api/job-board-api"
            params = {
                'page': page,
                'search': keywords if keywords else ''
            }
            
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
    
    def fetch_adzuna_jobs(self, keywords="", country="gb"):
        """Buscar vagas da Adzuna (precisa de chave)"""
        if not self.adzuna_key:
            logger.warning("⚠️ Adzuna key não configurada, pulando...")
            return []
        
        try:
            url = f"https://api.adzuna.com/v1/api/jobs/{country}/search/1"
            params = {
                'app_id': self.adzuna_id,
                'app_key': self.adzuna_key,
                'results_per_page': 50,
                'what': keywords if keywords else 'developer'
            }
            
            response = requests.get(url, params=params, timeout=10)
            if response.status_code == 200:
                data = response.json()
                jobs = []
                
                for job in data.get('results', []):
                    jobs.append({
                        'title': job.get('title', ''),
                        'company': job.get('company', {}).get('display_name', ''),
                        'location': job.get('location', {}).get('display_name', ''),
                        'description': job.get('description', '')[:200],
                        'url': job.get('redirect_url', ''),
                        'source': 'Adzuna',
                        'type': 'Remoto' if 'remoto' in job.get('description', '').lower() else 'Presencial',
                        'posted_at': job.get('created', datetime.now().isoformat()),
                        'salary': job.get('salary_min', 'Não informado'),
                        'country': country,
                    })
                
                logger.info(f"✅ Adzuna ({country}): {len(jobs)} vagas encontradas")
                return jobs
        except Exception as e:
            logger.error(f"❌ Erro ao buscar Adzuna: {str(e)}")
        
        return []
    
    def fetch_all_jobs(self, keywords=""):
        """Buscar vagas de todas as fontes"""
        all_jobs = []
        
        # Arbeitnow (sem chave)
        arbeitnow_jobs = self.fetch_arbeitnow_jobs(keywords)
        all_jobs.extend(arbeitnow_jobs)
        
        # Adzuna (com chave, múltiplos países)
        if self.adzuna_key:
            countries = ['gb', 'us', 'au', 'ca', 'de', 'fr', 'nl', 'be', 'es', 'it']
            for country in countries:
                adzuna_jobs = self.fetch_adzuna_jobs(keywords, country)
                all_jobs.extend(adzuna_jobs)
        
        # Dados mock como fallback
        mock_jobs = self._get_mock_jobs()
        all_jobs.extend(mock_jobs)
        
        # Remover duplicatas
        unique_jobs = {job['url']: job for job in all_jobs}
        all_jobs = list(unique_jobs.values())
        
        self.jobs_cache = all_jobs
        self.last_update = datetime.now()
        
        logger.info(f"📊 Total de vagas agregadas: {len(all_jobs)}")
        return all_jobs
    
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
    
    def _get_mock_jobs(self):
        """Retornar dados mock como fallback"""
        return [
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
    
    def filter_by_keywords(self, keywords):
        """Filtrar vagas por palavras-chave"""
        if not self.jobs_cache:
            self.fetch_all_jobs(keywords)
        
        keywords_lower = keywords.lower().split()
        return [
            job for job in self.jobs_cache
            if any(kw in job['title'].lower() or kw in job['description'].lower() 
                   for kw in keywords_lower)
        ]
    
    def filter_by_country(self, country):
        """Filtrar vagas por país"""
        if not self.jobs_cache:
            self.fetch_all_jobs()
        
        return [job for job in self.jobs_cache if job['country'] == country]
    
    def filter_by_type(self, job_type):
        """Filtrar vagas por tipo (Remoto/Presencial)"""
        if not self.jobs_cache:
            self.fetch_all_jobs()
        
        return [job for job in self.jobs_cache if job['type'] == job_type]
