export interface Testimonial {
  id: number;
  name: string;
  profession: string;
  avatar: string;
  rating: number;
  testimonial: string;
  discProfile: 'D' | 'I' | 'S' | 'C';
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Carlos Silva',
    profession: 'Gerente de Vendas',
    avatar: '👨‍💼',
    rating: 5,
    testimonial: 'O teste DISC+ YOU me ajudou a entender meu perfil de liderança. Consegui identificar meus pontos fortes e áreas de melhoria. Recomendo!',
    discProfile: 'D'
  },
  {
    id: 2,
    name: 'Marina Santos',
    profession: 'Coordenadora de RH',
    avatar: '👩‍💼',
    rating: 5,
    testimonial: 'Excelente ferramenta para recrutamento e desenvolvimento de equipes. Os insights são precisos e as recomendações de profissões muito úteis.',
    discProfile: 'I'
  },
  {
    id: 3,
    name: 'João Oliveira',
    profession: 'Analista de Sistemas',
    avatar: '👨‍💻',
    rating: 5,
    testimonial: 'Adorei a análise detalhada. O relatório em PDF é completo e bem estruturado. Já usei para orientar minha carreira profissional.',
    discProfile: 'C'
  },
  {
    id: 4,
    name: 'Ana Costa',
    profession: 'Consultora de Carreira',
    avatar: '👩‍💼',
    rating: 5,
    testimonial: 'Uso DISC+ YOU com meus clientes. A plataforma é intuitiva e os resultados ajudam muito no processo de orientação profissional.',
    discProfile: 'S'
  },
  {
    id: 5,
    name: 'Pedro Ferreira',
    profession: 'Empresário',
    avatar: '👨‍🔬',
    rating: 5,
    testimonial: 'Ferramenta essencial para autoconhecimento. Os 40 testes cobrem bem todos os aspectos do perfil comportamental.',
    discProfile: 'D',
  },
  {
    id: 6,
    name: 'Lucia Martins',
    profession: 'Coach Executiva',
    avatar: '👩‍🏫',
    rating: 5,
    testimonial: 'A mentoria com IA é impressionante! Oferece insights personalizados que complementam perfeitamente a análise DISC.',
    discProfile: 'I'
  }
];
