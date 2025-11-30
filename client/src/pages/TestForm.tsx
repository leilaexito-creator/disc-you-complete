import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTest } from '@/contexts/TestContext';

export default function TestForm() {
  const { setUserData } = useTest();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpar erro ao começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp é obrigatório';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Se passou na validação, salvar dados e ir para teste
    setIsSubmitting(true);
    setUserData(formData);
    
    // Delay para garantir que o estado foi atualizado
    setTimeout(() => {
      window.location.href = '/test';
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-8 flex items-center justify-center">
      <Card className="w-full max-w-2xl p-8 border-2 border-teal-200">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-teal-900 mb-4">
            Bem-vindo ao DISC+ YOU
          </h1>
          <p className="text-lg text-teal-700">
            Antes de começar o teste, precisamos de algumas informações suas
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nome */}
          <div>
            <label className="block text-lg font-semibold text-teal-900 mb-2">
              Nome Completo *
            </label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Digite seu nome completo"
              disabled={isSubmitting}
              className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none transition-colors ${
                errors.name
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-teal-200 focus:border-teal-600'
              }`}
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-2">⚠️ {errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-lg font-semibold text-teal-900 mb-2">
              Email *
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="seu.email@exemplo.com"
              disabled={isSubmitting}
              className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none transition-colors ${
                errors.email
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-teal-200 focus:border-teal-600'
              }`}
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-2">⚠️ {errors.email}</p>
            )}
          </div>

          {/* WhatsApp */}
          <div>
            <label className="block text-lg font-semibold text-teal-900 mb-2">
              WhatsApp *
            </label>
            <div className="flex gap-2">
              <span className="flex items-center px-4 py-3 bg-teal-100 border-2 border-teal-200 rounded-lg font-semibold text-teal-900">
                +55
              </span>
              <Input
                type="tel"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="11 99999-9999"
                disabled={isSubmitting}
                className={`flex-1 px-4 py-3 text-lg border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.whatsapp
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-teal-200 focus:border-teal-600'
                }`}
              />
            </div>
            {errors.whatsapp && (
              <p className="text-red-600 text-sm mt-2">⚠️ {errors.whatsapp}</p>
            )}
            <p className="text-sm text-teal-600 mt-2">
              Apenas números (ex: 11999999999)
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-teal-50 border-l-4 border-teal-600 p-4 rounded">
            <p className="text-teal-900 text-sm">
              <strong>ℹ️ Informação:</strong> Seus dados serão utilizados apenas para gerar seu relatório personalizado e enviar os resultados via email e WhatsApp.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-6">
            <Button
              type="button"
              onClick={() => window.location.href = '/'}
              variant="outline"
              disabled={isSubmitting}
              className="flex-1 border-teal-300 text-teal-700 hover:bg-teal-50 py-3 text-lg"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg font-bold disabled:opacity-50"
            >
              {isSubmitting ? '⏳ Iniciando...' : 'Começar Teste →'}
            </Button>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-teal-600 mt-8">
          Ao continuar, você concorda com nossa Política de Privacidade
        </p>
      </Card>
    </div>
  );
}
