# RecebeCerto

Painel web responsivo para organizar clientes e acompanhar cobranças. O projeto inclui cadastro e autenticação de usuários, gestão de clientes, controle de pagamentos e relatórios financeiros.

## Telas do projeto

### Login

<p align="center">
  <img src="frontend/docs/screenshots/login.jpg" alt="Tela de login do RecebeCerto" width="1200">
</p>

### Cadastro

<p align="center">
  <img src="frontend/docs/screenshots/cadastro.jpg" alt="Tela de cadastro do RecebeCerto" width="1200">
</p>

## Recursos

- Cadastro, login e edição do perfil do usuário.
- Cadastro e edição de clientes, com validação de CPF, telefone, e-mail e endereço. O CEP pode preencher o endereço automaticamente via ViaCEP.
- Criação, edição e acompanhamento de cobranças pagas, pendentes e vencidas.
- Busca e filtros para localizar clientes e cobranças.
- Painel inicial com resumos de valores e situações.
- Aba **Relatórios** com gráficos mensais, distribuição por situação, filtro de período e exportação CSV.
- Interface adaptada para desktop, tablet e celular.
- API com autenticação e isolamento dos dados por conta.

## Tecnologias

- **Frontend:** React, React Router e Axios.
- **Backend:** Node.js, Express e PostgreSQL.
- **Autenticação:** JWT; as senhas são armazenadas como hash.

## Requisitos

- Node.js 18 ou superior.
- PostgreSQL.
- npm.

## Configuração local

### 1. Preparar o banco e a API

Crie um banco PostgreSQL chamado `recebecerto`. Na pasta `backend`, instale as dependências e copie `backend/.env.example` para `backend/.env`.

Edite `backend/.env` com os dados do seu PostgreSQL. Defina também um `JWT_SECRET` aleatório com pelo menos 32 caracteres. O arquivo `.env` é ignorado pelo Git.

```bash
cd backend
npm install
npm run db:migrate
npm run dev
```

A API inicia na porta `4000` por padrão. Mantenha esse terminal aberto enquanto usar a aplicação.

### 2. Iniciar o frontend

Em outro terminal, execute:

```bash
cd frontend
npm install
npm start
```

O frontend abre em `http://localhost:3000` e usa `http://localhost:4000` como endereço padrão da API. Se precisar alterá-lo, crie `frontend/.env` com:

```env
REACT_APP_API_URL=http://localhost:4000
```

Reinicie o frontend após criar ou alterar esse arquivo.

## Variáveis de ambiente

| Variável | Onde | Uso |
| --- | --- | --- |
| `DATABASE_URL` | `backend/.env` | Endereço de conexão do PostgreSQL. |
| `JWT_SECRET` | `backend/.env` | Segredo usado para assinar tokens; mantenha privado. |
| `JWT_EXPIRES_IN` | `backend/.env` | Validade do token, por padrão `7d`. |
| `PORT` | `backend/.env` | Porta da API, por padrão `4000`. |
| `FRONTEND_URL` | `backend/.env` | Origem permitida para chamadas do navegador, por padrão `http://localhost:3000`. |
| `DATABASE_SSL` | `backend/.env` | Ativa TLS quando o provedor do banco exigir. |
| `REACT_APP_API_URL` | `frontend/.env` | Endereço da API usado pelo frontend. |

Não envie arquivos `.env` para o repositório. Para publicar a aplicação, configure essas variáveis nos serviços de hospedagem; use a URL pública do frontend em `FRONTEND_URL` e a URL pública da API em `REACT_APP_API_URL`.

## Estrutura

```text
frontend/   Aplicação React e capturas das telas
backend/    API Express, rotas e migração do banco
```

Para ver os endpoints disponíveis e detalhes da API, consulte [backend/README.md](backend/README.md).

## Verificação de produção

Na pasta `frontend`, gere a versão de produção com:

```bash
npm run build
```
