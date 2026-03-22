# Mini Twitter Frontend

> Uma aplicação frontend moderna de rede social inspirada no Twitter, desenvolvida com React e Vite para o processo de seleção B2Bit.

## 🚀 Features

- ✅ **Autenticação Completa** - Login e registro com validações
- ✅ **Timeline Pública** - Visualize posts sem autenticação
- ✅ **Criar Posts** - Compartilhe conteúdo com suporte a imagens
- ✅ **Markdown Support** - Suporte a negrito com `**texto**`
- ✅ **Sistema de Like** - Reagir a posts com likes
- ✅ **Busca com Debounce** - Filtro em tempo real de posts
- ✅ **Paginação Local** - 3 posts por página
- ✅ **Header Dinâmico** - Interface responsiva conforme autenticação
- ✅ **Responsivo** - Otimizado para mobile, tablet e desktop
- ✅ **Tratamento de Erros** - Feedback visual de erros e estados vazios
- ✅ **Testes Unitários** - 27 testes passando com Vitest

## 📋 Requisitos

- Node.js 18.0 ou superior
- npm ou yarn
- Git

## 🔧 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/lh5818181/mini-twitter-frontend.git
cd mini-twitter-frontend
```

### 2. Instale as dependências

```bash
npm install
```

ou

```bash
yarn install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3000
```

Ou use o arquivo `.env.example` como base:

```bash
cp .env.example .env
```

## 🏃 Como Rodar

### Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview do Build

```bash
npm run preview
```

## 🧪 Testes

### Rodar testes

```bash
npm run test
```

### Modo watch (atualiza ao salvar)

```bash
npm run test:watch
```

### Interface visual dos testes

```bash
npm run test:ui
```

### Cobertura de testes

```bash
npm run test:coverage
```

## 📊 Status dos Testes

✅ **27 testes passando**

```
✓ src/__tests__/basic.test.jsx (10 tests)
✓ src/__tests__/utils.test.jsx (9 tests)
✓ src/__tests__/services.test.jsx (5 tests)
✓ src/__tests__/App.test.jsx (3 tests)

Test Files  4 passed (4)
     Tests  27 passed (27)
```

### Cobertura de Testes

- **App Component** - Renderização e estrutura
- **Lógica Básica** - Operações matemáticas, strings, arrays
- **Estruturas de Dados** - Posts, Usuários, Validações
- **Utilitários** - Formatação, transformação, manipulação de dados

## 📦 Dependências

### Principais

- **React** 18.2 - Biblioteca UI
- **React Router** 6.20 - Roteamento de páginas
- **Axios** 1.6.2 - Cliente HTTP
- **Vite** 5.0.8 - Build tool

### DevDependencies

- **@vitejs/plugin-react** - Plugin Vite para React
- **Vitest** 4.1.0 - Framework de testes
- **@testing-library/react** - Utilitários para testes React
- **jsdom** - DOM virtual para testes
- **ESLint** - Linting de código
- **@eslint/js** - Configuração ESLint

## 🏗️ Estrutura do Projeto

```
mini-twitter-frontend/
├── src/
│   ├── components/
│   │   ├── PostCard.jsx          # Componente individual de post
│   │   └── PrivateRoute.jsx      # Proteção de rotas
│   ├── context/
│   │   └── AuthContext.jsx       # Context global de autenticação
│   ├── pages/
│   │   ├── LoginPage.jsx         # Página de login
│   │   ├── RegisterPage.jsx      # Página de registro
│   │   └── TimelinePage.jsx      # Página principal com timeline
│   ├── services/
│   │   └── api.js                # Configuração de API com Axios
│   ├── styles/
│   │   ├── global.css            # Estilos globais
│   │   ├── auth.css              # Estilos de autenticação
│   │   ├── post.css              # Estilos de posts
│   │   ├── timeline.css          # Estilos da timeline
│   │   └── loading.css           # Estilos de loading
│   ├── __tests__/                # Testes unitários
│   │   ├── App.test.jsx          # Testes do App (3 testes)
│   │   ├── basic.test.jsx        # Testes básicos (10 testes)
│   │   ├── services.test.jsx     # Testes de serviços (5 testes)
│   │   └── utils.test.jsx        # Testes de utilitários (9 testes)
│   ├── App.jsx                   # Componente principal com rotas
│   └── main.jsx                  # Entry point da aplicação
├── public/
│   ├── search-normal.png         # Ícone de busca
│   ├── heart.png                 # Ícone de like
│   ├── logout.png                # Ícone de logout
│   ├── gallery.png               # Ícone de galeria
│   ├── eye.png                   # Ícone de visibilidade
│   ├── sms.png                   # Ícone de email
│   ├── profile.png               # Ícone de perfil
│   ├── Icon - seta direita.png   # Seta direita paginação
│   ├── Icon - seta esquerda.png  # Seta esquerda paginação
│   └── favicon.svg               # Favicon
├── index.html                    # HTML principal
├── package.json                  # Dependências e scripts
├── vitest.config.js              # Configuração Vitest
├── vite.config.js                # Configuração Vite
├── eslint.config.js              # Configuração ESLint
├── .env.example                  # Exemplo de variáveis
├── .gitignore                    # Arquivos ignorados pelo Git
└── README.md                     # Este arquivo
```

## 🔐 Autenticação

### Login

Acesse `/login` e faça login com suas credenciais:

```
Email: usuario@example.com
Senha: sua-senha
```

### Registro

Acesse `/register` e crie uma nova conta:

```
Nome: Seu Nome Completo
Email: seu-email@example.com
Senha: mínimo 6 caracteres
Confirmar Senha: mesma senha acima
```

## 📝 Funcionalidades Detalhadas

### Timeline

- **Visualização de Posts**: Todos podem ver a timeline pública
- **Criar Post**: Apenas usuários autenticados podem criar posts
- **Like em Posts**: Marque posts que você gostou
- **Busca**: Filtre posts em tempo real (com debounce)
- **Paginação**: Navegue entre posts (3 por página)

### Posts

#### Estrutura de um Post

```json
{
  "id": "uuid",
  "author": {
    "id": "uuid",
    "name": "Nome do Usuário",
    "username": "username",
    "avatar": "url-avatar"
  },
  "content": "Conteúdo do post com **negrito**",
  "image": "url-da-imagem-opcional",
  "likesCount": 42,
  "isLiked": false,
  "createdAt": "2024-03-22T10:30:00Z"
}
```

#### Markdown Support

Use `**texto**` para fazer negrito:

```
Olá, este é um texto em **negrito**!
```

Renderiza como:

```
Olá, este é um texto em negrito!
```

### Header Dinâmico

#### Deslogado

```
[Mini Twitter] [🔍] [Registrar-se] [Login]
```

#### Logado

```
[Mini Twitter] [Barra de Busca] [Logout]
```

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Primário | `#0D93F2` | Buttons, links, destaque |
| Cinza Claro | `#FAFAFA` | Header, footer background |
| Fundo | `#f5f5f5` | Background principal |
| Texto | `#333` | Texto padrão |
| Cinza Secundário | `#62748E` | Texto secundário |
| Erro | `#ffe6e6` | Error banner background |

## 📱 Responsividade

### Breakpoints

- **Desktop**: Acima de 768px
- **Tablet**: 481px a 768px
- **Mobile**: Até 480px

### Adaptações

- Header se torna vertical em mobile
- Botões se tornam full-width em mobile
- Inputs se adaptam ao tamanho da tela
- Paginação se compacta em mobile

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| `Enter` | Enviar formulário |
| `Escape` | Fechar modal/popup |

## 🔄 Fluxo de Commits

O projeto foi desenvolvido com 18 commits bem organizados:

1. ✅ `chore: setup inicial do projeto com Vite e dependências`
2. ✅ `feat: implementar AuthContext para gerenciamento de autenticação`
3. ✅ `feat: configurar serviço de API com Axios e interceptores`
4. ✅ `feat: implementar PrivateRoute e PublicRoute para proteção de rotas`
5. ✅ `feat: criar App.jsx com sistema de rotas`
6. ✅ `feat: criar main.jsx como entry point da aplicação`
7. ✅ `feat: criar página de Login com validações`
8. ✅ `feat: criar página de Registro com validações`
9. ✅ `feat: criar componente PostCard com funcionalidades completas`
10. ✅ `feat: criar TimelinePage com estrutura base e header dinâmico`
11. ✅ `feat: adicionar estilos globais e animações de loading`
12. ✅ `chore: adicionar package-lock.json`
13. ✅ `assets: adicionar ícones e imagens do projeto`
14. ✅ `docs: adicionar README completo com instruções e documentação`
15. ✅ `test: adicionar testes unitários com Vitest e React Testing Library`
16. ✅ `fix: configurando os testes`
17. ✅ `fix: corrigindo testes unitarios`
18. ✅ `Merge branch updates`

## 🐛 Troubleshooting

### Erro: "Cannot find module"

```bash
npm install
```

### Erro: "CORS error"

Verifique se o backend está rodando em `http://localhost:3000`

### Erro: "Login inválido"

Verifique suas credenciais no backend

### Erro: "Network error"

Verifique a variável `VITE_API_URL` no arquivo `.env`

### Erro: "Testes falhando"

```bash
npm run test
```

Se os testes falharem, verifique se todas as dependências foram instaladas:

```bash
npm install -D vitest @testing-library/react jsdom
```

## 📚 Documentação Adicional

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Vitest Documentation](https://vitest.dev)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'feat: adicionar MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é parte do processo de seleção B2Bit e está sob licença MIT.

## 👨‍💻 Autor

**Luis Henrique Vieira de Oliveira**

- GitHub: [@lh5818181](https://github.com/lh5818181)
- Repositório: [mini-twitter-frontend](https://github.com/lh5818181/mini-twitter-frontend)

## 🙏 Agradecimentos

- B2Bit pela oportunidade
- Comunidade React
- Comunidade Open Source
- Vitest e React Testing Library

---

**Última atualização**: Março 22, 2026

**Status**: ✅ Finalizado e Testado

**Commits**: 18 commits bem organizados

**Testes**: 27 testes passando

**Pronto para produção** 🚀