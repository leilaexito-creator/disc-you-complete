import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, MessageCircle, User, Trash2 } from 'lucide-react';

export interface Comment {
  id: string;
  jobId: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  helpful: number;
}

interface JobCommentsProps {
  jobId: number;
  jobTitle: string;
}

export default function JobComments({ jobId, jobTitle }: JobCommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    author: '',
    rating: 5,
    text: ''
  });
  const [error, setError] = useState('');

  // Carregar comentários do localStorage
  useEffect(() => {
    const storedComments = JSON.parse(localStorage.getItem('jobComments') || '{}');
    const jobComments = storedComments[jobId] || [];
    setComments(jobComments);
  }, [jobId]);

  // Salvar comentário
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.author.trim()) {
      setError('Nome é obrigatório');
      return;
    }

    if (!formData.text.trim()) {
      setError('Comentário é obrigatório');
      return;
    }

    if (formData.text.length < 10) {
      setError('Comentário deve ter pelo menos 10 caracteres');
      return;
    }

    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      jobId,
      author: formData.author,
      rating: formData.rating,
      text: formData.text,
      date: new Date().toLocaleDateString('pt-BR'),
      helpful: 0
    };

    const storedComments = JSON.parse(localStorage.getItem('jobComments') || '{}');
    if (!storedComments[jobId]) {
      storedComments[jobId] = [];
    }

    storedComments[jobId].push(newComment);
    localStorage.setItem('jobComments', JSON.stringify(storedComments));

    setComments(storedComments[jobId]);
    setFormData({ author: '', rating: 5, text: '' });
    setShowForm(false);
  };

  // Deletar comentário
  const handleDelete = (commentId: string) => {
    const storedComments = JSON.parse(localStorage.getItem('jobComments') || '{}');
    storedComments[jobId] = storedComments[jobId].filter((c: Comment) => c.id !== commentId);
    localStorage.setItem('jobComments', JSON.stringify(storedComments));
    setComments(storedComments[jobId]);
  };

  // Calcular média de avaliações
  const averageRating = comments.length > 0
    ? (comments.reduce((sum, c) => sum + c.rating, 0) / comments.length).toFixed(1)
    : 0;

  return (
    <div className="mt-6 border-t pt-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <MessageCircle size={20} className="text-teal-600" />
          <h4 className="text-lg font-bold text-gray-900">Avaliações e Comentários</h4>
          <span className="px-2 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold">
            {comments.length}
          </span>
        </div>
      </div>

      {/* Média de Avaliações */}
      {comments.length > 0 && (
        <div className="mb-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.round(Number(averageRating)) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="font-bold text-gray-900">{averageRating}</span>
            <span className="text-sm text-gray-600">baseado em {comments.length} avaliação{comments.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      )}

      {/* Botão para adicionar comentário */}
      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          className="mb-4 bg-teal-600 hover:bg-teal-700 text-white"
        >
          ✍️ Adicionar Comentário
        </Button>
      )}

      {/* Formulário de Comentário */}
      {showForm && (
        <Card className="p-4 mb-4 bg-teal-50 border border-teal-200">
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Nome */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Seu Nome
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                placeholder="Digite seu nome"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
              />
            </div>

            {/* Avaliação */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Avaliação
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: star })}
                    className="focus:outline-none"
                  >
                    <Star
                      size={24}
                      className={star <= formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comentário */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Sua Experiência
              </label>
              <textarea
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                placeholder="Compartilhe sua experiência com esta vaga (mínimo 10 caracteres)..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm resize-none h-24"
              />
            </div>

            {/* Erro */}
            {error && (
              <div className="p-2 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Botões */}
            <div className="flex gap-2">
              <Button
                type="submit"
                className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
              >
                ✅ Enviar Comentário
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setError('');
                  setFormData({ author: '', rating: 5, text: '' });
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800"
              >
                ❌ Cancelar
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Lista de Comentários */}
      <div className="space-y-3">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <Card key={comment.id} className="p-4 bg-gray-50 border border-gray-200">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {comment.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{comment.author}</p>
                    <p className="text-xs text-gray-500">{comment.date}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(comment.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                  title="Deletar comentário"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Avaliação */}
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < comment.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>

              {/* Comentário */}
              <p className="text-gray-700 text-sm">{comment.text}</p>
            </Card>
          ))
        ) : (
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <p className="text-gray-600 text-sm">
              Nenhum comentário ainda. Seja o primeiro a compartilhar sua experiência! 💬
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
