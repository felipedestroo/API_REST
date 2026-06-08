# API REST para CRUD de Usuários

Projeto full stack composto por uma API RESTful em Laravel e um frontend em React. O backend define as rotas, valida e processa os dados dos usuários, armazena os registros com Eloquent e retorna recursos JSON. O frontend consome essas respostas para listar, cadastrar, alterar e remover usuários.

## Estrutura do Projeto

```text
User_Flow_API/
├── API_REST_backend/     # API REST em Laravel/PHP e banco de dados
│   ├── app/              # Controllers, requests, resources e models
│   ├── database/         # Migrations, factories, seeders e arquivo SQLite
│   ├── routes/           # Definições das rotas da API e web
│   ├── tests/            # Testes automatizados do backend
│   └── README.md         # Documentação detalhada do backend
├── API_REST_frontend/    # Aplicação web em React/Vite
│   ├── public/           # Arquivos públicos estáticos
│   ├── src/              # Páginas, componentes, rotas, serviços e estilos
│   └── README.md         # Documentação detalhada do frontend
└── README.md             # Visão geral e configuração do projeto completo
```

## Principais Tecnologias

### Backend

- PHP 8.3+
- Laravel 13
- Eloquent ORM
- SQLite
- Composer
- Pest/PHPUnit

### Frontend

- Node.js 18+
- React 19
- Vite 6
- Axios
- React Router
- React Toastify

## Como a Aplicação Funciona

```text
Página ou componente React
        |
        | Requisição HTTP com Axios
        v
Rota Laravel: /api/users
        |
        v
UserController + validação com Form Request
        |
        v
Model User + banco de dados SQLite
        |
        v
Resposta JSON com API Resource
        |
        v
React atualiza a interface
```

A aplicação implementa:

- **Create (Criar):** cadastra um usuário com nome, e-mail e data de nascimento opcional.
- **Read (Ler):** lista os usuários em grupos de três e busca um usuário para edição.
- **Update (Atualizar):** valida e altera um usuário existente.
- **Delete (Remover):** remove um usuário após a confirmação no frontend.

## Pré-requisitos

Instale estas tecnologias antes de iniciar:

- Git
- PHP 8.3 ou mais recente
- Composer
- SQLite e a extensão SQLite/PDO do PHP
- Node.js 18 ou mais recente
- npm

Verifique as ferramentas:

```bash
php --version
composer --version
node --version
npm --version
```

## Configuração Local Passo a Passo

### 1. Preparar o Backend

A partir do diretório raiz `API_REST`:

```bash
cd API_REST_backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate
php artisan db:seed
php artisan serve
```

A etapa de seed é opcional, mas insere 10 usuários de exemplo. Mantenha este terminal em execução. A API estará disponível em:

```text
http://localhost:8000/api
```

### 2. Iniciar o Frontend

Abra um segundo terminal no diretório raiz `API_REST`:

```bash
cd API_REST_frontend
npm install
cp .env.example .env
npm run dev
```

Abra a URL exibida pelo Vite, normalmente:

```text
http://localhost:5173
```

O frontend obtém o endereço do backend pela variável `VITE_API_URL`:

```env
VITE_API_URL=http://localhost:8000/api
```

Para utilizar uma API publicada, altere essa variável antes de iniciar ou compilar o frontend:

```env
VITE_API_URL=https://api.seudominio.com/api
```

O `APP_KEY` do Laravel não deve ser compartilhado com o frontend. Ele é um segredo exclusivo do backend e sua exposição compromete dados criptografados pela aplicação.

### 3. Utilizar o CRUD

1. Acesse `/` para visualizar a lista de usuários.
2. Acesse `/cadastrar` para cadastrar um usuário.
3. Selecione a ação de edição de um usuário para abrir `/alterar/{id}`.
4. Selecione a ação de remoção de um usuário e confirme a exclusão.

## Resumo da API

URL base: `http://localhost:8000/api`

| Método | Endpoint | Ação |
| --- | --- | --- |
| `GET` | `/users?current_page=1` | Listar usuários |
| `POST` | `/users` | Criar um usuário |
| `GET` | `/users/{id}` | Buscar um usuário |
| `PUT/PATCH` | `/users/{id}` | Atualizar um usuário |
| `DELETE` | `/users/{id}` | Remover um usuário |

Exemplo de requisição para criação:

```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","date_of_birth":"1815-12-10"}'
```

Exemplo de requisição para listagem:

```bash
curl -H "Accept: application/json" \
  "http://localhost:8000/api/users?current_page=1"
```

## Comandos de Desenvolvimento e Verificação

Backend:

```bash
cd API_REST_backend
php artisan test
php artisan route:list --path=api
./vendor/bin/pint
```

Frontend:

```bash
cd API_REST_frontend
npm run lint
VITE_API_URL=https://api.seudominio.com/api npm run build
```

Para detalhes sobre os componentes e solução de problemas, consulte:

- [Documentação do backend](API_REST_backend/README.md)
- [Documentação do frontend](API_REST_frontend/README.md)
