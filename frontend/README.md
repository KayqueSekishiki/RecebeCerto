# Frontend do RecebeCerto

Aplicação web do RecebeCerto para organizar clientes, acompanhar cobranças e consultar relatórios financeiros. O frontend foi desenvolvido com React e React Router e se comunica com a API por meio do Axios.

## Telas

### Login

<p align="center">
  <img src="docs/screenshots/login.jpg" alt="Tela de login do RecebeCerto" width="900">
</p>

### Cadastro

<p align="center">
  <img src="docs/screenshots/cadastro.jpg" alt="Tela de cadastro do RecebeCerto" width="900">
</p>

## Funcionalidades

- Cadastro e login de usuários, com acesso às páginas internas protegido por autenticação.
- Painel inicial com resumos de clientes e cobranças.
- Cadastro, consulta e edição de clientes, com validação dos dados e preenchimento de endereço pelo CEP.
- Criação, consulta, edição, exclusão e filtragem de cobranças.
- Relatórios com gráficos de valores e situações, filtro por período e situação, e exportação CSV.
- Layout adaptado para telas de desktop e dispositivos móveis.

## Rotas

| Rota | Acesso | Tela |
| --- | --- | --- |
| `/` e `/login` | Público | Login |
| `/signup` | Público | Cadastro de usuário |
| `/home` | Autenticado | Painel inicial |
| `/clientes` | Autenticado | Lista e cadastro de clientes |
| `/clientes/details` | Autenticado | Detalhes do cliente selecionado |
| `/cobrancas` | Autenticado | Lista e gestão de cobranças |
| `/relatorios` | Autenticado | Gráficos e relatórios financeiros |

## Requisitos

- Node.js 18 ou superior e npm.
- API do RecebeCerto em execução. Consulte [o guia do backend](../backend/README.md) para preparar o PostgreSQL e iniciar a API.

## Executar localmente

Na pasta `frontend`, instale as dependências:

```bash
npm install
```

Copie `.env.example` para `.env` e configure o endereço da API:

```env
REACT_APP_API_URL=http://localhost:4000
```

Inicie a aplicação:

```bash
npm start
```

O frontend ficará disponível em `http://localhost:3000`. Se alterar `.env` com o servidor em execução, reinicie o frontend para carregar o novo valor.

## Gerar a versão de produção

```bash
npm run build
```

O Create React App grava os arquivos prontos para publicação na pasta `build/`. A variável `REACT_APP_API_URL` é incorporada durante a compilação; configure o endereço público da API no ambiente de build do serviço de hospedagem.

## Publicar na Vercel

Este repositório também contém o backend. Para publicar o frontend como um projeto da Vercel:

1. Importe o repositório e defina `frontend` como **Root Directory**.
2. Configure `REACT_APP_API_URL` com a URL pública da API antes do build.
3. Use o comando de build `npm run build` e a pasta de saída `build` se a Vercel não detectar esses valores automaticamente.
4. Configure `FRONTEND_URL` no backend com a origem pública do frontend para permitir as chamadas da aplicação.

O arquivo [`vercel.json`](vercel.json) direciona rotas do React Router para a aplicação, permitindo abrir páginas internas diretamente. Frontend e API precisam estar publicados, e o banco PostgreSQL precisa estar acessível para que o sistema funcione online.

## Tecnologias

- React 18 e Create React App.
- React Router para navegação.
- Axios para comunicação com a API.
- Material UI e Emotion para componentes e estilos.
- `date-fns` para operações com datas.
- `gerador-validador-cpf` para validação de CPF.
