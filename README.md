# Metaday Fatec 2025 - Sistema com Assistente Virtual

Sistema completo com frontend React e backend Python para o evento Metaday.

## Estrutura do Projeto

```
metaday-main/
├── src/                    # Frontend React
├── API/                    # Backend Python (Flask)
├── .env                    # Configuracoes (criar manualmente)
└── README.md              # Este arquivo
```

## Como Rodar o Projeto

### 1. Configurar Variaveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
GEMINI_API_KEY=sua_chave_api_do_google_gemini_aqui
DATABASE_URL=postgresql://usuario:senha@localhost:5432/metaday
```

Obs: O DATABASE_URL e opcional. Sem ele, o sistema funciona mas nao salva logs.

### 2. Rodar o Backend (API Python)

Abra um terminal:

```bash
cd API
pip install -r requirements.txt
python app.py
```

A API vai rodar em: http://localhost:5000

### 3. Rodar o Frontend (React)

Abra OUTRO terminal (mantenha o da API rodando):

```bash
npm run dev
```

O frontend vai rodar em: http://localhost:5174

## Testando a Integracao

1. Acesse http://localhost:5174
2. Clique em "Falar com a Assistente"
3. Digite uma mensagem, exemplo: "Quais sao os projetos de Marketing?"
4. A LIA vai responder usando IA

## Solucao de Problemas

### Erro: "Verifique se a API esta rodando"

A API Python nao esta rodando. Verifique:
- Abriu terminal na pasta API?
- Executou `python app.py`?
- A porta 5000 esta livre?

### Erro: "GEMINI_API_KEYS nao configurada"

Faltou criar o arquivo `.env` na raiz com sua chave da API do Google Gemini.

### Como conseguir chave da API Gemini?

1. Acesse: https://aistudio.google.com/app/apikey
2. Faca login com conta Google
3. Clique em "Create API Key"
4. Copie a chave e coloque no `.env`

## Tecnologias

### Frontend
- React 19
- React Router
- Vite

### Backend
- Python 3.13
- Flask (API REST)
- Google Gemini AI
- PostgreSQL (opcional)

## Estrutura de Rotas

### API (Backend)
- `POST /chat` - Envia mensagem para a IA
- `POST /suggest-topic` - Sugere topico de conversa
- `POST /summarize` - Resume conversa
- `POST /restart` - Reinicia conversa

### Frontend
- `/` - Pagina inicial com chat
- `/sobre` - Sobre o evento
- `/programacao` - Programacao do evento
