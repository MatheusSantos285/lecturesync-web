# LectureSync - Web Client (Frontend SPA & PWA)

O **LectureSync Web** (`lecturesync-web`) é a interface web progressiva (**PWA**) do ecossistema **LectureSync**. Projetada sob a estética **"Foco Acadêmico"**, a aplicação permite que estudantes universitários enviem transcrições de aulas (por upload de arquivo ou texto colado) e estudem de forma ativa através de Resumos Executivos em Markdown, Tópicos Estruturados e Flashcards 3D com suporte a leitura offline e Modo Escuro.

---

## Tecnologias e Recursos Principais

* **React 18+ & Vite:** Arquitetura SPA rápida com carregamento modular e build otimizado.
* **Tailwind CSS:** Estilização utilitária seguindo a paleta "Foco Acadêmico" (superfície clara `#F8FAFC`, destaque Indigo `#4F46E5`, superfície escura `#0F172A` e tipografia `Inter`).
* **Modo Escuro (Dark Mode):** Alternância dinâmica via `ThemeContext` com persistência em `localStorage`, detecção automática da preferência do sistema (`prefers-color-scheme`) e proteção `@media print` para garantir exportação em PDF sempre com fundo claro.
* **Progressive Web App (`vite-plugin-pwa`):** Manifesto, Service Worker com atualização automática, indicador de status Online/Offline em tempo real e cache LRU em `localStorage` dos últimos **5 guias abertos** para estudo sem conexão.
* **Estudo Ativo e UX:**
  * Upload *drag-and-drop* de arquivos `.txt` e `.srt` (leitura local no cliente) ou colagem direta de texto com validação em tempo real.
  * `ProcessingStepper` de 3 etapas semânticas durante o processamento assíncrono da IA.
  * Deck de **Flashcards 3D** com animação CSS a $60\text{ fps}$, barra de progresso, contadores de **Dominei / Revisar Depois** e atalhos de teclado (`Espaço` para virar, `Seta Esquerda` e `Seta Direita` para navegar).
  * Exportação do guia completo em **Markdown (`.md`)** e **PDF** (via layout otimizado de impressão).
* **Integração Resiliente (Axios + RFC 7807):** Cliente HTTP configurado com timeout de $60\text{s}$, injeção automática do token JWT via interceptors, tratamento de sessão expirada (`401`) e exibição amigável de erros padronizados no formato **RFC 7807 (`ProblemDetail`)**.

---

## Estrutura do Projeto

```text
lecturesync-web/
├── public/
├── src/
│   ├── components/
│   │   ├── PrivateRoute.jsx         # Proteção de rotas autenticadas
│   │   ├── Sidebar.jsx              # Navegação lateral, histórico de guias, tema e status PWA
│   │   ├── Topbar.jsx               # Cabeçalho responsivo mobile com drawer
│   │   ├── UploadArea.jsx           # Dropzone (.txt/.srt), colagem de texto e metadados
│   │   ├── ProcessingStepper.jsx    # Feedback progressivo durante a síntese da IA
│   │   ├── RecentGuidesGrid.jsx     # Grid de guias recentes com filtro por disciplina/título
│   │   └── guide/
│   │       ├── GuideHeader.jsx      # Cabeçalho do guia + exportação Markdown e PDF
│   │       ├── SummaryView.jsx      # Resumo Executivo (Markdown) + Tarefas e Avisos
│   │       ├── TopicsAccordion.jsx  # Tópicos principais colapsáveis com timestamps
│   │       ├── FlashcardDeck.jsx    # Controles, progresso e atalhos de teclado
│   │       └── FlashcardItem.jsx    # Cartão com efeito flip 3D e dica opcional
│   ├── contexts/
│   │   ├── AuthContext.jsx          # Estado global de autenticação JWT
│   │   └── ThemeContext.jsx         # Gerenciamento do Modo Claro / Escuro
│   ├── layouts/
│   │   ├── AuthLayout.jsx           # Layout split-screen de Login e Cadastro
│   │   └── MainLayout.jsx           # Layout principal com Sidebar/Drawer e OutletContext
│   ├── pages/
│   │   ├── AuthPage.jsx             # Autenticação e registro de estudantes
│   │   ├── DashboardPage.jsx        # Workspace principal de envio e listagem
│   │   └── StudyGuideViewerPage.jsx # Visualizador completo em 3 abas + fallback offline
│   ├── services/
│   │   ├── api.js                   # Instância Axios, interceptors JWT e parser RFC 7807
│   │   ├── authService.js           # Contratos de login e registro
│   │   ├── transcricaoService.js    # Submissão e consulta de transcrições
│   │   └── guiaService.js           # Listagem paginada e detalhes de guias
│   ├── utils/
│   │   └── guideCache.js            # Cache offline LRU dos últimos 5 guias
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` na raiz do projeto:

| Variável | Descrição | Valor Padrão |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | URL base da Core API (Java / Spring Boot 3) | `http://localhost:8080` |

---

## Como Executar

1. Certifique-se de ter o **Node.js 18+** instalado e a **Core API (`lecturesync-core-api`)** rodando na porta `8080`.
2. Clone o repositório e instale as dependências:
   ```bash
   git clone https://github.com/SEU-USUARIO/lecturesync-web.git
   cd lecturesync-web
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse a aplicação em `http://localhost:5173`.

### Build de Produção (PWA)
```bash
npm run build
npm run preview
```

---
*Projeto desenvolvido como componente prático de Engenharia de Software.*