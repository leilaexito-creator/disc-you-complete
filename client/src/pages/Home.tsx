import { useLocation } from 'wouter';
import Layout from '@/components/Layout';
import FeatureCard from '@/components/FeatureCard';
import TestimonialCard from '@/components/TestimonialCard';
import { testimonials } from '@/data/testimonials';

export default function Home() {
  const [, navigate] = useLocation();

  const features = [
    {
      icon: '📋',
      title: 'Teste DISC',
      description: '40 perguntas para descobrir seu perfil comportamental',
      buttonText: 'Começar',
      onClick: () => navigate('/test'),
    },
    {
      icon: '💼',
      title: 'Busca de Vagas',
      description: 'Encontre oportunidades perfeitas para seu perfil',
      buttonText: 'Buscar',
      onClick: () => navigate('/jobs'),
    },
    {
      icon: '🤖',
      title: 'Mentoria com IA',
      description: '10 sessões de coaching personalizado',
      buttonText: 'Iniciar',
      onClick: () => navigate('/coaching'),
    },
    {
      icon: '🎯',
      title: 'Profissões',
      description: 'Recomendações baseadas em seu perfil',
      buttonText: 'Explorar',
      onClick: () => navigate('/professions'),
    },
  ];

  return (
    <Layout>
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Bem-vindo ao DISC+ YOU
        </h1>
        <p className="text-lg text-gray-600">
          A plataforma mais completa de avaliação comportamental com Inteligência Artificial
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            buttonText={feature.buttonText}
            onClick={feature.onClick}
          />
        ))}
      </div>

      {/* Stats Section */}
      <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-8">Por que escolher DISC+ YOU?</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">40</div>
            <p className="text-blue-100">Perguntas DISC</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">30+</div>
            <p className="text-blue-100">Profissões</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">1000+</div>
            <p className="text-blue-100">Vagas Globais</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">8</div>
            <p className="text-blue-100">Idiomas</p>
          </div>
        </div>
      </div>

      {/* DISC Profiles */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Entenda os 4 Perfis DISC</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              letter: 'D',
              name: 'Dominância',
              color: 'bg-red-500',
              traits: ['Direto', 'Decidido', 'Ambicioso'],
            },
            {
              letter: 'I',
              name: 'Influência',
              color: 'bg-orange-500',
              traits: ['Comunicativo', 'Entusiasmado', 'Criativo'],
            },
            {
              letter: 'S',
              name: 'Estabilidade',
              color: 'bg-teal-500',
              traits: ['Paciente', 'Confiável', 'Leal'],
            },
            {
              letter: 'C',
              name: 'Conformidade',
              color: 'bg-blue-500',
              traits: ['Preciso', 'Analítico', 'Meticuloso'],
            },
          ].map((profile) => (
            <div
              key={profile.letter}
              className="bg-white rounded-lg border-l-4 border-blue-600 shadow-md p-6"
            >
              <div
                className={`w-12 h-12 ${profile.color} rounded-full flex items-center justify-center text-white text-xl font-bold mb-4`}
              >
                {profile.letter}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{profile.name}</h3>
              <ul className="space-y-2">
                {profile.traits.map((trait, i) => (
                  <li key={i} className="text-gray-600 text-sm">
                    ✓ {trait}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">O Que Dizem Nossos Usuários</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              profession={testimonial.profession}
              avatar={testimonial.avatar}
              rating={testimonial.rating}
              testimonial={testimonial.testimonial}
              discProfile={testimonial.discProfile}
            />
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Como Funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { number: 1, title: 'Faça o Teste', desc: '40 perguntas' },
            { number: 2, title: 'Receba Análise', desc: 'Perfil completo' },
            { number: 3, title: 'Explore Profissões', desc: 'Top 5' },
            { number: 4, title: 'Busque Vagas', desc: '1000+ opções' },
            { number: 5, title: 'Inicie Mentoria', desc: '10 sessões' },
          ].map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">
                {step.number}
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
