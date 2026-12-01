# API do RecebeCerto

API REST para contas de usuário, clientes e cobranças. Os dados ficam no PostgreSQL, as senhas são armazenadas como hash e as rotas protegidas usam token Bearer. Cada conta acessa somente seus próprios clientes e cobranças.

## Iniciar localmente

1. Crie um banco PostgreSQL chamado recebecerto.
2. Copie .env.example para .env e configure DATABASE_URL e um JWT_SECRET aleatório com pelo menos 32 caracteres.
3. Execute npm install.
4. Execute npm run db:migrate.
5. Execute npm run dev.

A API usa a porta 4000 por padrão. Defina FRONTEND_URL com a origem do frontend. Para mais de uma origem, separe os endereços por vírgula. Ative DATABASE_SSL somente se o provedor do banco exigir TLS.

## Rotas

| Método | Rota | Acesso | Finalidade |
| --- | --- | --- | --- |
| GET | /health | Público | Estado da API |
| POST | /user | Público | Criar conta |
| POST | /login | Público | Autenticar e receber JWT |
| GET | /user | Token | Ler o perfil autenticado |
| PUT | /user | Token | Atualizar perfil e, opcionalmente, senha |
| GET | /clients | Token | Listar clientes próprios com cobranças |
| GET | /clients/:id | Token | Ler um cliente próprio e suas cobranças |
| POST | /clients | Token | Criar cliente |
| PUT | /clients/:id | Token | Atualizar cliente próprio |
| GET | /charges | Token | Listar cobranças da conta |
| GET | /charges/:id | Token | Ler uma cobrança própria |
| POST | /charges | Token | Criar cobrança |
| PUT | /charges/:id | Token | Atualizar cobrança própria |
| DELETE | /charges/:id | Token | Excluir cobrança pendente e ainda não vencida |

Envie Authorization: Bearer <token> nas rotas protegidas. O valor de cobrança é um inteiro em centavos; os status aceitos são Pago e Pendente. Erros retornam um objeto JSON com os campos id e message para que a interface exiba mensagens por campo.
