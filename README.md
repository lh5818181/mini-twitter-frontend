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

## 📦 Dependências

### Principais

- **React** 18.2 - Biblioteca UI
- **React Router** 6.20 - Roteamento de páginas
- **Axios** 1.6.2 - Cliente HTTP
- **Vite** 5.0.8 - Build tool

### DevDependencies

- **@vitejs/plugin-react** - Plugin Vite para React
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

## 🧪 Testes

Os testes serão implementados com Vitest + React Testing Library.

### Rodar testes

```bash
npm run test
```

### Cobertura de testes

```bash
npm run test:coverage
```

## 📚 Documentação Adicional

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)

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
- Email: luishenrique@example.com

## 🙏 Agradecimentos

- B2Bit pela oportunidade
- Comunidade React
- Comunidade Open Source

---

**Última atualização**: Março 22, 2026

**Status**: Finalizado ✨