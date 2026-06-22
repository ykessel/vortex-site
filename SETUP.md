# Vortex Site — Setup Rápido

## Requisitos
- Node.js 18+ ([nodejs.org](https://nodejs.org))
- npm ou pnpm

## Instalação (rodar no terminal dentro desta pasta)

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev
```

Abrir no navegador: **http://localhost:3000**

---

## Estrutura do projeto

```
vortex-site/
├── messages/
│   ├── pt.json          ← Todo o copy em Português
│   └── en.json          ← Todo o copy em Inglês
├── src/
│   ├── app/[locale]/
│   │   ├── layout.tsx   ← Layout raiz + SEO metadata
│   │   ├── page.tsx     ← Home page (monta todas as seções)
│   │   └── globals.css  ← Estilos globais, variáveis, animações
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx         ← Navegação + switch PT/EN + menu mobile
│   │   │   └── Footer.tsx      ← Footer com links e copyright
│   │   ├── sections/
│   │   │   ├── Hero.tsx        ← Hero com orbs animados + stats
│   │   │   ├── Clients.tsx     ← Strip de logos com marquee infinito
│   │   │   ├── Services.tsx    ← Grid de 6 serviços com hover
│   │   │   ├── Portfolio.tsx   ← Portfólio com filtros por categoria
│   │   │   ├── About.tsx       ← Sobre + equipe + stats
│   │   │   ├── Process.tsx     ← Timeline de 5 etapas
│   │   │   ├── Testimonials.tsx← 3 depoimentos com highlight
│   │   │   └── Contact.tsx     ← Formulário + canais de contato
│   │   └── ui/
│   │       ├── Cursor.tsx      ← Cursor customizado (desktop)
│   │       ├── Preloader.tsx   ← Animação de entrada com nome
│   │       └── SectionReveal.tsx ← Wrapper para reveal on scroll
│   ├── i18n/
│   │   ├── routing.ts    ← Configuração PT (/) e EN (/en)
│   │   └── request.ts    ← Carregamento de mensagens server-side
│   └── middleware.ts     ← Roteamento automático de locale
├── package.json
├── next.config.ts        ← Plugin next-intl
├── tailwind.config.ts    ← Cores, fontes e animações Vortex
└── tsconfig.json
```

---

## Personalizar conteúdo

Todo o texto do site está em `messages/pt.json` e `messages/en.json`.  
**Não é necessário tocar nos componentes** para editar textos, stats ou listas.

### O que editar primeiro:

| Arquivo | O que mudar |
|---|---|
| `messages/pt.json` → `hero.stats` | Números reais de projetos/clientes |
| `messages/pt.json` → `clients.list` | Nomes reais dos seus clientes |
| `messages/pt.json` → `portfolio.items` | Casos reais com KPIs reais |
| `messages/pt.json` → `testimonials.items` | Depoimentos reais |
| `messages/pt.json` → `about.team` | Nomes reais da equipe |
| `messages/pt.json` → `contact.channels` | Seu WhatsApp/email reais |

---

## Rotas

| URL | Conteúdo |
|---|---|
| `/` | Home em Português |
| `/en` | Home em Inglês |

---

## Deploy (Vercel — recomendado)

```bash
npm install -g vercel
vercel --prod
```

Ou conectar o repositório diretamente em [vercel.com](https://vercel.com).

---

## Próximos passos

1. Substituir placeholders `[entre colchetes]` com dados reais
2. Adicionar imagens reais de projetos em `public/portfolio/`
3. Adicionar fotos da equipe em `public/team/`
4. Conectar formulário de contato (Resend ou EmailJS)
5. Configurar Google Analytics / Plausible
6. Deploy na Vercel
