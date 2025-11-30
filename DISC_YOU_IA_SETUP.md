# 🤖 Disc You IA - Setup e Configuração

## Visão Geral

A **Disc You IA** é um sistema de chat inteligente com dois modos de operação:
- **CONVERSA_LIVRE**: Conversa natural sobre qualquer assunto
- **SESSAO_COACHING**: Sessão de coaching estruturada com 7-10 perguntas

## Arquitetura

```
Frontend (React) → Backend (Flask) → OpenAI API
     ↓                  ↓
AiCoaching.tsx    disc_you_api.py
```

### Endpoint Principal
- **URL**: `POST http://localhost:5000/api/disc-you-chat`
- **Request**:
  ```json
  {
    "mensagem": "texto do usuário",
    "historico": [
      {"role": "user", "content": "..."},
      {"role": "assistant", "content": "..."}
    ],
    "modo_atual": "CONVERSA_LIVRE" ou "SESSAO_COACHING"
  }
  ```
- **Response**:
  ```json
  {
    "resposta": "texto da IA",
    "modo": "CONVERSA_LIVRE" ou "SESSAO_COACHING"
  }
  ```

## Setup Local

### 1. Instalar Dependências Python

```bash
cd /home/ubuntu/disc-landing-page
pip install -r requirements.txt
```

Se `requirements.txt` não existir, instale manualmente:
```bash
pip install flask flask-cors openai python-dotenv
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:
```bash
OPENAI_API_KEY=sk-proj-seu-api-key-aqui
```

### 3. Rodar o Backend (Flask)

```bash
# Terminal 1
cd /home/ubuntu/disc-landing-page
export OPENAI_API_KEY=sk-proj-seu-api-key-aqui
python server/disc_you_api.py
```

O backend estará rodando em: `http://localhost:5000`

### 4. Rodar o Frontend (React)

```bash
# Terminal 2
cd /home/ubuntu/disc-landing-page
npm run dev
```

O frontend estará rodando em: `http://localhost:3000`

### 5. Acessar a Aplicação

Abra no navegador:
```
http://localhost:3000/coaching
```

## Personalização

### 1. Trocar o Modelo de IA

Edite o arquivo `server/disc_you_api.py`, linha ~15:

```python
# Modelo de IA (edite aqui para trocar de modelo)
MODEL = "gpt-4o-mini"  # ou "gpt-3.5-turbo", "gpt-4", etc.
```

### 2. Editar a Persona da IA

Edite o arquivo `server/disc_you_api.py`, linhas ~18-40:

```python
# Prompt de Sistema - PERSONA DISC YOU IA
SYSTEM_PROMPT = """Você é a **Disc You IA**, uma inteligência artificial..."""
```

### 3. Ajustar Temperatura e Tokens

Edite o arquivo `server/disc_you_api.py`, linhas ~82-85:

```python
response = client.chat.completions.create(
    model=MODEL,
    messages=messages,
    temperature=0.7,  # Edite aqui (0-1, maior = mais criativo)
    max_tokens=1000   # Edite aqui (máximo de tokens na resposta)
)
```

## Arquivos Principais

| Arquivo | Descrição |
|---------|-----------|
| `server/disc_you_api.py` | Backend Flask com endpoint `/api/disc-you-chat` |
| `client/src/pages/AiCoaching.tsx` | Frontend React com componente de chat |
| `.env` | Variáveis de ambiente (OPENAI_API_KEY) |

## Fluxo de Funcionamento

1. **Usuário digita mensagem** no frontend
2. **Frontend envia para backend**: `POST /api/disc-you-chat`
3. **Backend recebe**: mensagem, histórico, modo_atual
4. **Backend chama OpenAI** com system prompt personalizado
5. **OpenAI retorna resposta** baseada no modo
6. **Backend devolve resposta** para frontend
7. **Frontend exibe mensagem** no chat

## Modos de Operação

### CONVERSA_LIVRE
- Conversa natural sobre qualquer assunto
- Faz perguntas abertas como um amigo
- Não força coaching
- Acolhedor e próximo

### SESSAO_COACHING
- Coaching estruturado em português
- 7-10 perguntas por sessão
- Uma pergunta por vez
- Resumo + 3-5 ações práticas ao final

## Troubleshooting

### Erro: "Connection refused"
- Certifique-se de que o backend está rodando: `python server/disc_you_api.py`
- Verifique se a porta 5000 está disponível

### Erro: "Invalid API Key"
- Verifique se a chave OpenAI está correta em `.env`
- Confirme se tem créditos na conta OpenAI

### Erro: "CORS Error"
- O backend já tem CORS habilitado (`flask_cors`)
- Se persistir, verifique a URL do frontend

## Próximos Passos

1. **Persistência de Dados**: Salvar conversas em banco de dados
2. **Autenticação**: Adicionar login/signup para usuários
3. **Analytics**: Rastrear uso e satisfação
4. **Melhorias de UX**: Adicionar mais recursos visuais

## Suporte

Para dúvidas ou problemas, consulte:
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Flask Docs](https://flask.palletsprojects.com/)
- [React Docs](https://react.dev/)
