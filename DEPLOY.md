# Vortex Site — Deploy na Vercel

## Pré-requisitos
- Conta no GitHub: https://github.com
- Conta na Vercel: https://vercel.com (grátis)
- Conta no Resend: https://resend.com (grátis, 3k emails/mês)

---

## Passo 1 — Configurar Resend (email do formulário)

1. Acessar https://resend.com e criar conta
2. Ir em **Domains** → **Add Domain** → adicionar seu domínio (ex: vortex.dev)
3. Configurar os registros DNS no seu registrador de domínio
4. Ir em **API Keys** → **Create API Key** → copiar a chave
5. Guardar a chave para o Passo 4

> Se ainda não tem domínio, você pode usar o domínio sandbox do Resend para testar.
> Nesse caso, mude o `from` na API route para `onboarding@resend.dev`.

---

## Passo 2 — Publicar no GitHub

No terminal, dentro da pasta `vortex-site/`:

```bash
# Inicializar repositório Git
git init
git add .
git commit -m "feat: initial Vortex site"

# Criar repositório no GitHub (via GitHub CLI ou manualmente em github.com)
# Depois conectar:
git remote add origin https://github.com/SEU-USUARIO/vortex-site.git
git push -u origin main
```

---

## Passo 3 — Importar na Vercel

1. Acessar https://vercel.com/new
2. Clicar em **Import Git Repository**
3. Selecionar o repositório `vortex-site`
4. Em **Framework Preset** confirmar que está **Next.js**
5. Em **Root Directory** deixar em branco (ou `./`)
6. Clicar em **Deploy** — a Vercel detecta Next.js automaticamente

---

## Passo 4 — Configurar variáveis de ambiente

Na Vercel, após o primeiro deploy:

1. Ir em **Settings** → **Environment Variables**
2. Adicionar as seguintes variáveis:

| Nome | Valor | Ambiente |
|---|---|---|
| `RESEND_API_KEY` | `re_xxxxx` (sua chave do Resend) | Production, Preview |
| `CONTACT_EMAIL` | `ola@vortex.dev` (seu email real) | Production, Preview |
| `NEXT_PUBLIC_SITE_URL` | `https://vortex.dev` | Production |

3. Ir em **Deployments** → clicar nos 3 pontos do último deploy → **Redeploy**

---

## Passo 5 — Conectar domínio

1. Na Vercel, ir em **Settings** → **Domains**
2. Adicionar `vortex.dev` e `www.vortex.dev`
3. Copiar os registros DNS mostrados pela Vercel
4. Configurar no seu registrador de domínio (Namecheap, GoDaddy, Cloudflare, etc.)
5. Aguardar propagação DNS (geralmente 5-30 minutos)

---

## Passo 6 — Verificar checklist pós-deploy

- [ ] Site abre em `https://vortex.dev`
- [ ] Troca de idioma PT/EN funciona
- [ ] Formulário envia e você recebe o email
- [ ] Lead recebe auto-reply
- [ ] Site é mobile-friendly (testar no celular)
- [ ] Lighthouse score > 90 em Performance
- [ ] Abrir Google Search Console e submeter sitemap: `https://vortex.dev/sitemap.xml`

---

## Deploy automático

Após o setup, cada `git push` na branch `main` faz deploy automático na Vercel.
Pushes em outras branches criam **preview deployments** com URL única para testar.

---

## Comandos úteis

```bash
# Testar localmente com variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com seus valores reais
npm run dev

# Build de produção local (para testar antes de subir)
npm run build
npm run start

# Ver logs da Vercel
vercel logs vortex.dev
```

---

## Estrutura de custos estimada

| Serviço | Plano | Custo |
|---|---|---|
| Vercel | Hobby (pessoal) | Grátis |
| Resend | Free | Grátis (3k emails/mês) |
| Domínio .dev | Registro anual | ~R$ 80/ano |
| **Total inicial** | | **~R$ 80/ano** |

Para uso comercial com equipe, Vercel Pro custa ~$20/mês.
