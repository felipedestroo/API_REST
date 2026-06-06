# Backend da API REST

Backend em Laravel/PHP responsável por armazenar, validar, processar e disponibilizar os dados dos usuários por meio de uma API RESTful. O frontend em React consome esta API para executar o fluxo completo de CRUD de usuários.

## Tecnologias

- PHP `^8.3`
- Laravel `^13.8`
- Laravel Eloquent ORM
- Laravel Form Requests e API Resources
- Laravel Sanctum (instalado e disponível para autenticação futura)
- SQLite por padrão
- Composer
- Pest/PHPUnit para testes
- Vite e Node.js para os assets opcionais do Laravel

## Pré-requisitos

Instale as seguintes ferramentas antes de executar o backend:

- PHP 8.3 ou mais recente
- Composer
- SQLite e a extensão SQLite/PDO do PHP
- Node.js e npm somente se desejar compilar os assets do Vite do Laravel

Você pode confirmar as principais instalações com:

```bash
php --version
composer --version
node --version
npm --version
```

## Executar Localmente

A partir da raiz do projeto, entre no diretório do backend:

```bash
cd API_REST_backend
```

1. Instale as dependências PHP:

   ```bash
   composer install
   ```

2. Crie o arquivo de ambiente local:

   ```bash
   cp .env.example .env
   ```

3. Gere a chave da aplicação Laravel:

   ```bash
   php artisan key:generate
   ```

4. Crie o arquivo do banco de dados SQLite, caso ele ainda não exista:

   ```bash
   touch database/database.sqlite
   ```

5. Crie as tabelas do banco de dados:

   ```bash
   php artisan migrate
   ```

6. Opcionalmente, insira 10 usuários de exemplo:

   ```bash
   php artisan db:seed
   ```

7. Inicie a API:

   ```bash
   php artisan serve
   ```

A API estará disponível em `http://localhost:8000/api`.

### Comando de Configuração Rápida

O script de configuração do Composer do Laravel instala as dependências, cria o `.env`, gera a chave, executa as migrations e compila os assets opcionais do Laravel:

```bash
composer run setup
```

## Ambiente e Banco de Dados

O `.env.example` padrão utiliza SQLite:

```env
APP_URL=http://localhost
DB_CONNECTION=sqlite
```

O SQLite armazena todos os dados locais em `database/database.sqlite`. Para utilizar MySQL, PostgreSQL ou outro banco de dados compatível, atualize as variáveis `DB_*` correspondentes no `.env` e execute `php artisan migrate`.

## Endpoints da API

Todos os endpoints utilizam a URL base `http://localhost:8000/api`.

| Método | Endpoint | Método do controller | Objetivo |
| --- | --- | --- | --- |
| `GET` | `/users?current_page=1` | `index` | Listar usuários, com três registros por página |
| `POST` | `/users` | `store` | Criar um usuário |
| `GET` | `/users/{id}` | `show` | Buscar um usuário |
| `PUT/PATCH` | `/users/{id}` | `update` | Atualizar um usuário |
| `DELETE` | `/users/{id}` | `destroy` | Remover um usuário |

As rotas são registradas por:

```php
Route::apiResource('/users', UserController::class);
```

Liste as rotas a qualquer momento com:

```bash
php artisan route:list --path=api
```

## Dados da Requisição e Validação

As requisições de criação e atualização aceitam:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "date_of_birth": "1815-12-10"
}
```

Regras de validação:

- `name`: obrigatório
- `email`: obrigatório, deve ser um e-mail válido e único
- `date_of_birth`: opcional, deve ser uma data válida e anterior ao dia atual

Novos usuários recebem internamente uma senha padrão criptografada. Os campos de senha e token de lembrança não são exibidos nas respostas da API.

## Exemplos de Resposta

Resposta da listagem:

```json
{
  "data": [
    {
      "id": 1,
      "name": "Ada Lovelace",
      "email": "ada@example.com",
      "date_of_birth": "1815-12-10"
    }
  ],
  "infos": {
    "total_users": 1
  }
}
```

Códigos de status mais comuns:

| Status | Significado |
| --- | --- |
| `200` | Listagem, busca de usuário ou atualização realizada |
| `201` | Usuário criado |
| `204` | Usuário removido |
| `422` | Falha na validação |
| `400` | Falha na operação de criação, atualização ou remoção |
| `404` | Usuário não encontrado |

## Estrutura do Backend

```text
API_REST_backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── UserController.php       # Ações CRUD e processamento dos dados
│   │   ├── Requests/
│   │   │   ├── StoreUserRequest.php     # Validação da criação
│   │   │   └── UpdateUserRequest.php    # Validação da atualização
│   │   └── Resources/
│   │       ├── UserCollection.php        # Resposta da listagem e total de usuários
│   │       └── UserResource.php          # Campos públicos da resposta do usuário
│   └── Models/
│       └── User.php                      # Model Eloquent do usuário
├── bootstrap/
│   └── app.php                           # Aplicação, rotas, middleware e exceções
├── config/                               # Configurações do Laravel
├── database/
│   ├── factories/UserFactory.php         # Geração de usuários fictícios
│   ├── migrations/                       # Estrutura do banco de dados
│   ├── seeders/DatabaseSeeder.php        # Cria usuários de exemplo
│   └── database.sqlite                   # Banco de dados SQLite local
├── public/                               # Ponto de entrada público e assets compilados
├── resources/                            # Views, CSS e JavaScript do Laravel
├── routes/
│   ├── api.php                           # Rotas da API REST
│   └── web.php                           # Rotas do navegador
├── storage/                              # Logs, cache, sessões e arquivos gerados
├── tests/                                # Testes de funcionalidade e unidade
├── .env.example                          # Modelo das variáveis de ambiente
├── artisan                               # Interface de linha de comando do Laravel
└── composer.json                         # Dependências e scripts PHP
```

## Fluxo de Processamento do CRUD

1. Uma requisição chega a uma rota definida em `routes/api.php`.
2. O Laravel encaminha a requisição para o método correspondente do `UserController`.
3. As requisições de criação e atualização são validadas por um Form Request.
4. O controller lê ou altera os dados utilizando o model Eloquent `User`.
5. Os API Resources selecionam e formatam os campos públicos da resposta.
6. O Laravel retorna um JSON e o status HTTP adequado para o frontend.

## Comandos Úteis

```bash
php artisan serve                    # Inicia a API
php artisan migrate                  # Executa migrations pendentes
php artisan migrate:fresh --seed     # Recria e popula o banco de dados
php artisan db:seed                  # Insere dados de exemplo
php artisan test                     # Executa os testes do backend
./vendor/bin/pint                    # Formata o código PHP
php artisan route:list --path=api    # Exibe as rotas da API
```

