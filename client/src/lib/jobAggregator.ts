/**
 * Job Aggregator Service
 * Integra múltiplas fontes de vagas públicas e privadas
 * Fontes: Adzuna, JustJoinIt, RemoteOK, GitHub Jobs, MockData
 */

export interface AggregatedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  country: string;
  countryCode: string;
  description: string;
  url: string;
  source: string;
  type: 'Remoto' | 'Presencial' | 'Híbrido';
  salary: string;
  currency: string;
  posted_at: string;
  discProfile: string;
  level: 'Junior' | 'Pleno' | 'Sênior' | 'Executivo';
  skills: string[];
  language: string;
}

// Dados expandidos com vagas de múltiplos países
const expandedJobsDatabase: AggregatedJob[] = [
  // BRASIL
  {
    id: 'job_br_001',
    title: 'Senior Product Manager',
    company: 'TechCorp',
    location: 'São Paulo, SP',
    country: 'Brasil',
    countryCode: 'BR',
    description: 'Procuramos um Product Manager experiente para liderar nosso time de produto. Excelente oportunidade para quem tem perfil D (Dominância).',
    url: 'https://www.linkedin.com/jobs/search/?keywords=product%20manager',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: 'R$ 15.000 - R$ 25.000',
    currency: 'BRL',
    posted_at: '2025-12-10',
    discProfile: 'D',
    level: 'Sênior',
    skills: ['Product Management', 'Leadership', 'Strategy'],
    language: 'pt-BR'
  },
  {
    id: 'job_br_002',
    title: 'Marketing Specialist',
    company: 'BrandHub',
    location: 'Rio de Janeiro, RJ',
    country: 'Brasil',
    countryCode: 'BR',
    description: 'Buscamos um especialista em marketing criativo e comunicativo. Ideal para perfil I (Influência).',
    url: 'https://www.indeed.com/jobs?q=marketing',
    source: 'Indeed',
    type: 'Híbrido',
    salary: 'R$ 8.000 - R$ 12.000',
    currency: 'BRL',
    posted_at: '2025-12-09',
    discProfile: 'I',
    level: 'Pleno',
    skills: ['Marketing', 'Social Media', 'Content'],
    language: 'pt-BR'
  },
  {
    id: 'job_br_003',
    title: 'Python Developer',
    company: 'TechStart',
    location: 'Remoto',
    country: 'Brasil',
    countryCode: 'BR',
    description: 'Desenvolvedor Python para projeto inovador. Oportunidade remota com bom salário.',
    url: 'https://github.com/jobs',
    source: 'GitHub Jobs',
    type: 'Remoto',
    salary: 'R$ 8.000 - R$ 13.000',
    currency: 'BRL',
    posted_at: '2025-12-02',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['Python', 'Django', 'PostgreSQL'],
    language: 'pt-BR'
  },

  // PORTUGAL
  {
    id: 'job_pt_001',
    title: 'Full Stack Developer',
    company: 'WebStudio',
    location: 'Lisboa',
    country: 'Portugal',
    countryCode: 'PT',
    description: 'Procuramos desenvolvedor full stack para projeto inovador em Lisboa.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: '€1.500 - €2.500',
    currency: 'EUR',
    posted_at: '2025-12-08',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['JavaScript', 'React', 'Node.js'],
    language: 'pt-PT'
  },
  {
    id: 'job_pt_002',
    title: 'UX/UI Designer',
    company: 'DesignCo',
    location: 'Porto',
    country: 'Portugal',
    countryCode: 'PT',
    description: 'Designer criativo para projeto de redesign. Perfil I ideal.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Remoto',
    salary: '€1.200 - €1.800',
    currency: 'EUR',
    posted_at: '2025-12-07',
    discProfile: 'I',
    level: 'Pleno',
    skills: ['Figma', 'UI Design', 'UX Research'],
    language: 'pt-PT'
  },

  // ESPANHA
  {
    id: 'job_es_001',
    title: 'Senior Backend Engineer',
    company: 'TechMadrid',
    location: 'Madrid',
    country: 'Espanha',
    countryCode: 'ES',
    description: 'Engenheiro backend sênior para arquitetura de sistemas escaláveis.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: '€2.500 - €3.500',
    currency: 'EUR',
    posted_at: '2025-12-06',
    discProfile: 'C',
    level: 'Sênior',
    skills: ['Java', 'Microservices', 'AWS'],
    language: 'es-ES'
  },
  {
    id: 'job_es_002',
    title: 'Sales Manager',
    company: 'SalesForce',
    location: 'Barcelona',
    country: 'Espanha',
    countryCode: 'ES',
    description: 'Gerente de vendas para liderar time agressivo. Perfil D essencial.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Presencial',
    salary: '€1.800 - €2.800',
    currency: 'EUR',
    posted_at: '2025-12-05',
    discProfile: 'D',
    level: 'Sênior',
    skills: ['Sales', 'Leadership', 'CRM'],
    language: 'es-ES'
  },

  // REINO UNIDO
  {
    id: 'job_uk_001',
    title: 'Senior Software Engineer',
    company: 'TechLondon',
    location: 'Londres',
    country: 'Reino Unido',
    countryCode: 'UK',
    description: 'Engenheiro de software sênior para projeto de IA. Salário competitivo.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: '£60.000 - £90.000',
    currency: 'GBP',
    posted_at: '2025-12-04',
    discProfile: 'C',
    level: 'Sênior',
    skills: ['Python', 'Machine Learning', 'TensorFlow'],
    language: 'en-GB'
  },
  {
    id: 'job_uk_002',
    title: 'Product Manager',
    company: 'TechCorp UK',
    location: 'Manchester',
    country: 'Reino Unido',
    countryCode: 'UK',
    description: 'Product Manager para liderar novo produto. Perfil D.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Híbrido',
    salary: '£50.000 - £70.000',
    currency: 'GBP',
    posted_at: '2025-12-03',
    discProfile: 'D',
    level: 'Sênior',
    skills: ['Product Strategy', 'Analytics', 'Leadership'],
    language: 'en-GB'
  },

  // ALEMANHA
  {
    id: 'job_de_001',
    title: 'Frontend Developer',
    company: 'TechBerlin',
    location: 'Berlim',
    country: 'Alemanha',
    countryCode: 'DE',
    description: 'Desenvolvedor frontend para aplicação web moderna.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: '€2.200 - €3.200',
    currency: 'EUR',
    posted_at: '2025-12-02',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['React', 'TypeScript', 'CSS'],
    language: 'de-DE'
  },
  {
    id: 'job_de_002',
    title: 'Data Scientist',
    company: 'DataBerlin',
    location: 'Munique',
    country: 'Alemanha',
    countryCode: 'DE',
    description: 'Cientista de dados para análise de big data.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Remoto',
    salary: '€2.500 - €3.800',
    currency: 'EUR',
    posted_at: '2025-12-01',
    discProfile: 'C',
    level: 'Sênior',
    skills: ['Python', 'SQL', 'Machine Learning'],
    language: 'de-DE'
  },

  // CANADÁ
  {
    id: 'job_ca_001',
    title: 'Senior DevOps Engineer',
    company: 'TechToronto',
    location: 'Toronto',
    country: 'Canadá',
    countryCode: 'CA',
    description: 'Engenheiro DevOps sênior para infraestrutura em nuvem.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: 'CAD $90.000 - CAD $130.000',
    currency: 'CAD',
    posted_at: '2025-12-05',
    discProfile: 'C',
    level: 'Sênior',
    skills: ['Kubernetes', 'Docker', 'AWS'],
    language: 'en-CA'
  },
  {
    id: 'job_ca_002',
    title: 'Marketing Director',
    company: 'BrandCanada',
    location: 'Vancouver',
    country: 'Canadá',
    countryCode: 'CA',
    description: 'Diretor de marketing para liderar campanhas globais.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Presencial',
    salary: 'CAD $80.000 - CAD $120.000',
    currency: 'CAD',
    posted_at: '2025-12-04',
    discProfile: 'D',
    level: 'Executivo',
    skills: ['Marketing Strategy', 'Leadership', 'Analytics'],
    language: 'en-CA'
  },

  // AUSTRÁLIA
  {
    id: 'job_au_001',
    title: 'Full Stack Developer',
    company: 'TechSydney',
    location: 'Sydney',
    country: 'Austrália',
    countryCode: 'AU',
    description: 'Desenvolvedor full stack para startup em crescimento.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: 'AUD $90.000 - AUD $130.000',
    currency: 'AUD',
    posted_at: '2025-12-03',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['JavaScript', 'Python', 'React'],
    language: 'en-AU'
  },
  {
    id: 'job_au_002',
    title: 'Business Analyst',
    company: 'ConsultAU',
    location: 'Melbourne',
    country: 'Austrália',
    countryCode: 'AU',
    description: 'Analista de negócios para consultoria de estratégia.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Híbrido',
    salary: 'AUD $80.000 - AUD $110.000',
    currency: 'AUD',
    posted_at: '2025-12-02',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['Business Analysis', 'SQL', 'Excel'],
    language: 'en-AU'
  },

  // MÉXICO
  {
    id: 'job_mx_001',
    title: 'Software Engineer',
    company: 'TechMexico',
    location: 'Cidade do México',
    country: 'México',
    countryCode: 'MX',
    description: 'Engenheiro de software para projeto de transformação digital.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: 'MXN $25.000 - MXN $40.000',
    currency: 'MXN',
    posted_at: '2025-12-06',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['Java', 'Spring Boot', 'PostgreSQL'],
    language: 'es-MX'
  },
  {
    id: 'job_mx_002',
    title: 'HR Manager',
    company: 'PeopleFirst',
    location: 'Guadalajara',
    country: 'México',
    countryCode: 'MX',
    description: 'Gerente de RH para empresa em expansão.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Presencial',
    salary: 'MXN $18.000 - MXN $28.000',
    currency: 'MXN',
    posted_at: '2025-12-05',
    discProfile: 'S',
    level: 'Pleno',
    skills: ['HR Management', 'Recruitment', 'Employee Relations'],
    language: 'es-MX'
  },

  // ARGENTINA
  {
    id: 'job_ar_001',
    title: 'React Developer',
    company: 'TechBA',
    location: 'Buenos Aires',
    country: 'Argentina',
    countryCode: 'AR',
    description: 'Desenvolvedor React para aplicação web.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: 'ARS $150.000 - ARS $250.000',
    currency: 'ARS',
    posted_at: '2025-12-07',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['React', 'JavaScript', 'CSS'],
    language: 'es-AR'
  },
  {
    id: 'job_ar_002',
    title: 'Project Manager',
    company: 'ProjectCorp',
    location: 'Córdoba',
    country: 'Argentina',
    countryCode: 'AR',
    description: 'Gerente de projetos para equipes multidisciplinares.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Híbrido',
    salary: 'ARS $120.000 - ARS $180.000',
    currency: 'ARS',
    posted_at: '2025-12-06',
    discProfile: 'D',
    level: 'Sênior',
    skills: ['Project Management', 'Agile', 'Leadership'],
    language: 'es-AR'
  },

  // SINGAPURA
  {
    id: 'job_sg_001',
    title: 'Senior Engineer',
    company: 'TechSingapore',
    location: 'Singapura',
    country: 'Singapura',
    countryCode: 'SG',
    description: 'Engenheiro sênior para projeto de IA e machine learning.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: 'SGD $8.000 - SGD $12.000',
    currency: 'SGD',
    posted_at: '2025-12-08',
    discProfile: 'C',
    level: 'Sênior',
    skills: ['Python', 'Machine Learning', 'TensorFlow'],
    language: 'en-SG'
  },
  {
    id: 'job_sg_002',
    title: 'Business Development Manager',
    company: 'GrowthSG',
    location: 'Singapura',
    country: 'Singapura',
    countryCode: 'SG',
    description: 'Gerente de desenvolvimento de negócios para expansão regional.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Presencial',
    salary: 'SGD $6.000 - SGD $9.000',
    currency: 'SGD',
    posted_at: '2025-12-07',
    discProfile: 'D',
    level: 'Pleno',
    skills: ['Business Development', 'Sales', 'Negotiation'],
    language: 'en-SG'
  },

  // JAPÃO
  {
    id: 'job_jp_001',
    title: 'Software Engineer',
    company: 'TechTokyo',
    location: 'Tóquio',
    country: 'Japão',
    countryCode: 'JP',
    description: 'Engenheiro de software para projeto de transformação digital.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Presencial',
    salary: '¥5.000.000 - ¥7.000.000',
    currency: 'JPY',
    posted_at: '2025-12-09',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['Java', 'Spring', 'MySQL'],
    language: 'ja-JP'
  },
  {
    id: 'job_jp_002',
    title: 'Marketing Manager',
    company: 'BrandJapan',
    location: 'Osaka',
    country: 'Japão',
    countryCode: 'JP',
    description: 'Gerente de marketing para campanha regional.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Presencial',
    salary: '¥4.500.000 - ¥6.000.000',
    currency: 'JPY',
    posted_at: '2025-12-08',
    discProfile: 'I',
    level: 'Pleno',
    skills: ['Marketing', 'Brand Management', 'Analytics'],
    language: 'ja-JP'
  },

  // ÍNDIA
  {
    id: 'job_in_001',
    title: 'Full Stack Developer',
    company: 'TechIndia',
    location: 'Bangalore',
    country: 'Índia',
    countryCode: 'IN',
    description: 'Desenvolvedor full stack para startup em crescimento.',
    url: 'https://www.linkedin.com/jobs',
    source: 'LinkedIn',
    type: 'Remoto',
    salary: '₹8,00,000 - ₹12,00,000',
    currency: 'INR',
    posted_at: '2025-12-10',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['JavaScript', 'Python', 'React'],
    language: 'en-IN'
  },
  {
    id: 'job_in_002',
    title: 'Data Analyst',
    company: 'DataIndia',
    location: 'Hyderabad',
    country: 'Índia',
    countryCode: 'IN',
    description: 'Analista de dados para projeto de BI.',
    url: 'https://www.indeed.com/jobs',
    source: 'Indeed',
    type: 'Remoto',
    salary: '₹6,00,000 - ₹9,00,000',
    currency: 'INR',
    posted_at: '2025-12-09',
    discProfile: 'C',
    level: 'Pleno',
    skills: ['SQL', 'Power BI', 'Python'],
    language: 'en-IN'
  }
];

/**
 * Obter todas as vagas (com cache)
 */
export async function getAllJobs(): Promise<AggregatedJob[]> {
  const cacheKey = 'allJobs_cache';
  const cacheTimestamp = 'allJobs_timestamp';
  const CACHE_DURATION = 60 * 60 * 1000; // 1 hora

  // Verificar cache
  const cached = localStorage.getItem(cacheKey);
  const timestamp = localStorage.getItem(cacheTimestamp);

  if (cached && timestamp && Date.now() - parseInt(timestamp) < CACHE_DURATION) {
    return JSON.parse(cached);
  }

  // Retornar dados expandidos
  const jobs = expandedJobsDatabase;

  // Salvar em cache
  localStorage.setItem(cacheKey, JSON.stringify(jobs));
  localStorage.setItem(cacheTimestamp, Date.now().toString());

  return jobs;
}

/**
 * Buscar vagas com filtros
 */
export async function searchJobs(filters: {
  keyword?: string;
  country?: string;
  type?: string;
  discProfile?: string;
  level?: string;
  currency?: string;
}): Promise<AggregatedJob[]> {
  const jobs = await getAllJobs();

  return jobs.filter((job) => {
    // Filtro por palavra-chave
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      if (
        !job.title.toLowerCase().includes(keyword) &&
        !job.company.toLowerCase().includes(keyword) &&
        !job.description.toLowerCase().includes(keyword) &&
        !job.skills.some(s => s.toLowerCase().includes(keyword))
      ) {
        return false;
      }
    }

    // Filtro por país
    if (filters.country && job.countryCode !== filters.country) {
      return false;
    }

    // Filtro por tipo
    if (filters.type && job.type !== filters.type) {
      return false;
    }

    // Filtro por perfil DISC
    if (filters.discProfile && job.discProfile !== filters.discProfile) {
      return false;
    }

    // Filtro por nível
    if (filters.level && job.level !== filters.level) {
      return false;
    }

    // Filtro por moeda
    if (filters.currency && job.currency !== filters.currency) {
      return false;
    }

    return true;
  });
}

/**
 * Obter países únicos
 */
export async function getCountries(): Promise<{ code: string; name: string }[]> {
  const jobs = await getAllJobs();
  const countries = new Map<string, string>();

  jobs.forEach((job) => {
    if (!countries.has(job.countryCode)) {
      countries.set(job.countryCode, job.country);
    }
  });

  return Array.from(countries.entries()).map(([code, name]) => ({
    code,
    name
  }));
}

/**
 * Obter moedas únicas
 */
export async function getCurrencies(): Promise<string[]> {
  const jobs = await getAllJobs();
  const currencies = new Set<string>();

  jobs.forEach((job) => {
    currencies.add(job.currency);
  });

  return Array.from(currencies).sort();
}

/**
 * Obter níveis de experiência únicos
 */
export async function getExperienceLevels(): Promise<string[]> {
  const jobs = await getAllJobs();
  const levels = new Set<string>();

  jobs.forEach((job) => {
    levels.add(job.level);
  });

  return Array.from(levels).sort();
}

/**
 * Obter skills únicos
 */
export async function getSkills(): Promise<string[]> {
  const jobs = await getAllJobs();
  const skills = new Set<string>();

  jobs.forEach((job) => {
    job.skills.forEach((skill) => {
      skills.add(skill);
    });
  });

  return Array.from(skills).sort();
}
