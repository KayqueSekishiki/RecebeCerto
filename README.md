# RecebeCerto

O RecebeCerto é uma aplicação web para organizar clientes, acompanhar cobranças e consultar relatórios financeiros. O projeto é dividido em um frontend React, uma API Express e um banco de dados PostgreSQL.

## Telas do projeto

### Login

<p align="center">
  <img src="frontend/docs/screenshots/login.jpg" alt="Tela de login do RecebeCerto" width="1000">
</p>

### Cadastro

<p align="center">
  <img src="frontend/docs/screenshots/cadastro.jpg" alt="Tela de cadastro do RecebeCerto" width="1000">
</p>

## Funcionalidades

- Cadastro, login e edição do perfil do usuário.
- Cadastro e edição de clientes, com validação de CPF, telefone, e-mail e endereço. O CEP pode preencher o endereço automaticamente pelo ViaCEP.
- Criação, edição e acompanhamento de cobranças pagas, pendentes e vencidas.
- Busca e filtros para localizar clientes e cobranças.
- Painel inicial com resumos de valores e situações.
- Relatórios com gráficos mensais, distribuição por situação, filtro de período e exportação CSV.
- Interface adaptada para desktop, tablet e celular.
- API com autenticação e isolamento dos clientes e cobranças por conta.

## Tecnologias

- **Frontend:** React, React Router, Axios e Material UI.
- **Backend:** Node.js, Express e PostgreSQL.
- **Autenticação:** JWT; as senhas são armazenadas como hash.

## Requisitos

- Node.js 18 ou superior.
- PostgreSQL.
- npm.

## Configuração local

### 1. Preparar o banco e iniciar a API

Crie um banco PostgreSQL chamado `recebecerto`. Na pasta `backend`, instale as dependências, copie `backend/.env.example` para `backend/.env` e configure as variáveis necessárias. Defina um `JWT_SECRET` aleatório com pelo menos 32 caracteres. O arquivo `.env` é ignorado pelo Git.

```bash
cd backend
npm install
npm run db:migrate
npm run dev
```

A API inicia na porta `4000` por padrão. Mantenha esse terminal aberto enquanto usar a aplicação. Consulte [backend/README.md](backend/README.md) para ver as rotas e os detalhes da API.

### 2. Iniciar o frontend

Em outro terminal, acesse `frontend`, instale as dependências, copie `frontend/.env.example` para `frontend/.env` e confirme que o endereço da API está configurado:

```env
REACT_APP_API_URL=http://localhost:4000
```

Depois, execute:

```bash
cd frontend
npm install
npm start
```

O frontend abre em `http://localhost:3000`. Se alterar o arquivo `.env` com o servidor em execução, reinicie o frontend.

## Variáveis de ambiente

| Variável | Onde | Uso |
| --- | --- | --- |
| `DATABASE_URL` | `backend/.env` | Endereço de conexão do PostgreSQL. |
| `JWT_SECRET` | `backend/.env` | Segredo usado para assinar tokens; mantenha privado e use ao menos 32 caracteres. |
| `JWT_EXPIRES_IN` | `backend/.env` | Validade do token; o padrão é `7d`. |
| `PORT` | `backend/.env` | Porta da API; o padrão é `4000`. |
| `FRONTEND_URL` | `backend/.env` | Origem permitida para chamadas do navegador; o padrão local é `http://localhost:3000`. Mais de uma origem pode ser separada por vírgulas. |
| `DATABASE_SSL` | `backend/.env` | Ativa TLS quando o provedor do banco exigir. |
| `REACT_APP_API_URL` | `frontend/.env` | Endereço da API usado pelo frontend. |

Não envie arquivos `.env` ao repositório. Em produção, configure as variáveis no serviço correspondente. `REACT_APP_API_URL` deve apontar para a URL pública da API, e `FRONTEND_URL` deve conter a origem pública do frontend. O valor `REACT_APP_API_URL` é incluído no build do React.

## Estrutura do repositório

```text
frontend/   Aplicação React, arquivos públicos e capturas de tela
backend/    API Express, rotas, acesso ao PostgreSQL e migração do banco
```

- [Guia do frontend](frontend/README.md): telas, rotas, execução local e publicação.
- [Guia do backend](backend/README.md): configuração da API e rotas disponíveis.

## Publicação

O frontend e a API devem ser publicados como aplicações separadas, com o PostgreSQL hospedado em um serviço acessível pelo backend. A Vercel permite configurar projetos separados para diretórios de um monorepo; consulte o [guia do frontend](frontend/README.md#publicar-na-vercel) antes de publicar.

Para verificar localmente a compilação de produção do frontend, execute na pasta `frontend`:

```bash
npm run build
```
