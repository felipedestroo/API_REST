# Frontend da API REST

Frontend em React que consome a API REST do Laravel e disponibiliza uma interface para listar, cadastrar, visualizar, atualizar e remover usuários.

A URL da API é configurada por variável de ambiente, permitindo conectar o frontend a um backend local, de homologação ou de produção.

## Tecnologias

- React `^19.1`
- React DOM
- Vite `^6.3`
- React Router DOM
- Axios
- React Toastify
- React Icons
- React Tooltip
- CSS
- ESLint

## Pré-requisitos

- Node.js 18 ou mais recente
- npm
- Backend Laravel em execução localmente

Confirme as instalações com:

```bash
node --version
npm --version
```

## Executar Localmente

Primeiro, inicie o backend Laravel seguindo as instruções em `../API_REST_backend/README.md`.

Depois, abra outro terminal e execute:

```bash
cd API_REST_frontend
npm install
cp .env.example .env
npm run dev
```

O Vite exibirá a URL local do frontend, normalmente `http://localhost:5173`.

Mantenha os dois servidores em execução:

| Aplicação | URL padrão |
| --- | --- |
| API Laravel | `http://localhost:8000/api` |
| Frontend React | `http://localhost:5173` |

## Scripts Disponíveis

```bash
npm run dev       # Inicia o servidor de desenvolvimento do Vite
npm run build     # Cria uma compilação de produção em dist/
npm run preview   # Visualiza a compilação de produção
npm run lint      # Executa o ESLint
```

## Rotas do Frontend

| Rota | Página | Objetivo |
| --- | --- | --- |
| `/` | `Home` | Listar usuários e carregar mais resultados |
| `/cadastrar` | `Register` | Criar um usuário |
| `/alterar/:userId` | `Register` | Carregar e atualizar um usuário |
| Qualquer rota não encontrada | Fallback | Exibir mensagem de página não encontrada |

As ações de remoção estão disponíveis no card de cada usuário e exigem confirmação em uma janela modal.

## Conexão com a API

Defina a URL completa da API no arquivo `.env` do frontend:

```env
VITE_API_URL=http://localhost:8000/api
```

Em produção, configure a variável no serviço responsável pelo build do frontend:

```env
VITE_API_URL=https://api.seudominio.com/api
```

O Axios lê a variável em `src/services/api.js` usando `import.meta.env.VITE_API_URL`. Reinicie o servidor do Vite após alterar o `.env`.

> **Segurança:** não utilize o `APP_KEY` do Laravel no frontend. O `APP_KEY` é uma chave secreta usada pelo backend para criptografia e deve permanecer somente no `.env` do Laravel. Variáveis com prefixo `VITE_` são incorporadas ao JavaScript e ficam visíveis para qualquer pessoa que acessar a aplicação.

O frontend utiliza as seguintes requisições:

| Ação no frontend | Requisição |
| --- | --- |
| Carregar usuários | `GET /users?current_page={page}` |
| Carregar usuário para edição | `GET /users/{id}` |
| Cadastrar usuário | `POST /users` |
| Atualizar usuário | `PUT /users/{id}` |
| Remover usuário | `DELETE /users/{id}` |

A tela de listagem carrega três usuários por vez e utiliza o campo `infos.total_users` da resposta da API para decidir se o botão **Carregar mais** deve ser exibido.

## Estrutura do Frontend

```text
API_REST_frontend/
├── public/                              # Arquivos públicos estáticos
├── src/
│   ├── assets/
│   │   ├── images/                     # Imagens e logotipo
│   │   └── styles/                     # Estilos globais e das notificações
│   ├── components/
│   │   ├── common/                     # Componentes reutilizáveis de formulário e UI
│   │   │   ├── Button.jsx
│   │   │   ├── FieldError.jsx
│   │   │   ├── Form.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Modal.jsx
│   │   └── layout/
│   │       ├── BoxUser.jsx             # Card do usuário e ações de edição e remoção
│   │       └── Navbar.jsx              # Navegação da aplicação
│   ├── pages/
│   │   ├── Home.jsx                    # Lista de usuários e carregamento incremental
│   │   └── Register.jsx                # Formulário compartilhado de criação e atualização
│   ├── routes/
│   │   └── Routes.jsx                  # Definições das rotas do navegador
│   ├── services/
│   │   └── api.js                      # Cliente Axios da API
│   ├── utils/
│   │   └── dateUtils.jsx               # Função auxiliar para formatação de datas
│   ├── App.jsx                         # Rotas e container das notificações
│   └── main.jsx                        # Ponto de entrada da aplicação React
├── eslint.config.js                    # Configuração do ESLint
├── .env.example                        # Exemplo da URL da API
├── index.html                          # Ponto de entrada HTML do Vite
├── package.json                        # Dependências e scripts
└── vite.config.js                      # Configuração do Vite
```

## Fluxo do CRUD na Interface

1. O `Home.jsx` solicita os usuários à API e renderiza um `BoxUser` para cada resultado.
2. A página de cadastro envia uma requisição `POST` com nome, e-mail e data de nascimento.
3. A rota de edição carrega um usuário, preenche o mesmo formulário e envia uma requisição `PUT`.
4. O `BoxUser.jsx` abre uma janela de confirmação e envia uma requisição `DELETE`.
5. Os erros de validação retornados com status `422` são exibidos próximos aos respectivos campos.
6. As operações de criação e atualização concluídas exibem notificações.

## Compilação para Produção

Crie uma compilação otimizada do frontend com:

```bash
VITE_API_URL=https://api.seudominio.com/api npm run build
```

Também é possível definir `VITE_API_URL` no `.env.production` ou nas variáveis de ambiente da plataforma de hospedagem antes de executar:

```bash
npm run build
```

Os arquivos estáticos gerados são armazenados em `dist/` e podem ser implantados em um serviço de hospedagem estática ou disponibilizados por um servidor web.
