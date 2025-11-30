# DISC+ YOU - Setup & Deployment Guide

## 🚀 Quick Start

### Frontend (React + Vite)

```bash
cd client
npm install
npm run dev
```

Acesse: http://localhost:3000

### Backend (Python + Flask + OpenAI)

1. **Instalar dependências:**
```bash
pip install -r requirements.txt
```

2. **Configurar variáveis de ambiente:**
Crie um arquivo `.env` na raiz do projeto:
```
OPENAI_API_KEY=sk-proj-seu-api-key-aqui
FLASK_ENV=development
FLASK_DEBUG=True
```

3. **Rodar o servidor:**
```bash
python server/app.py
```

O servidor estará em: http://localhost:5000

---

## 📋 Estrutura do Projeto

```
disc-landing-page/
├── client/                 # Frontend React + Vite
│   ├── src/
│   │   ├── pages/         # Páginas (Home, DiscTest, AiCoaching, etc)
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── contexts/      # React Contexts
│   │   ├── lib/           # Utilitários
│   │   └── App.tsx        # Roteamento principal
│   └── public/            # Assets estáticos
│
├── server/                # Backend Python + Flask
│   ├── app.py            # Servidor Flask com endpoints
│   ├── ai_coach.py       # Integração OpenAI
│   └── __init__.py
│
├── requirements.txt      # Dependências Python
└── README.md            # Este arquivo
```

---

## 🔌 API Endpoints

### POST /api/mentoria-individual
Endpoint para mentoria com IA

**Request:**
```json
{
  "mensagem": "Como posso melhorar minha carreira?",
  "sessao_atual": 1,
  "historico": [
    {"role": "user", "content": "..."},
    {"role": "assistant", "content": "..."}
  ]
}
```

**Response:**
```json
{
  "resposta": "Ótima pergunta! Vamos explorar...",
  "sessao": 1,
  "modelo": "gpt-3.5-turbo"
}
```

### POST /api/reset-coaching
Reseta o histórico de coaching

### GET /api/health
Verifica saúde da API

---

## 🔐 Configuração OpenAI

1. Crie conta em: https://platform.openai.com
2. Gere API Key em: https://platform.openai.com/api/keys
3. Adicione ao arquivo `.env`:
```
OPENAI_API_KEY=sk-proj-seu-api-key-aqui
```

---

## 📦 Deployment

### Vercel (Frontend)
```bash
vercel deploy
```

### Heroku (Backend)
```bash
heroku create seu-app-name
heroku config:set OPENAI_API_KEY=sk-proj-...
git push heroku main
```

---

## ✨ Features

✅ 82 perguntas DISC em 4 blocos
✅ Teste interativo com progress bar
✅ Cálculo automático de perfis DISC
✅ Chat conversacional com IA (OpenAI)
✅ 10 sessões de coaching estruturadas
✅ Relatório PDF profissional
✅ Sistema de feedback (Útil/Não útil)
✅ Suporte multilíngue (8 idiomas)
✅ Design responsivo (Azure Tiffany)

---

## 🐛 Troubleshooting

### "OPENAI_API_KEY não configurada"
- Verifique se o arquivo `.env` existe
- Confirme que a chave está correta
- Reinicie o servidor Flask

### "Erro ao conectar com a IA"
- Verifique se o servidor Flask está rodando (http://localhost:5000)
- Confirme que tem créditos na conta OpenAI
- Verifique os logs do servidor

### Chat não responde
- Abra o DevTools (F12) e verifique a aba Network
- Confirme que o endpoint `/api/mentoria-individual` está sendo chamado
- Verifique se há erros no console do servidor

---

## 📞 Suporte

Para dúvidas ou problemas, entre em contato com o time de desenvolvimento!

---

**Última atualização:** 30/11/2025
**Versão:** 1.0.0
