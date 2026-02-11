# PulsePass

Aplicação full-stack de venda de ingressos com Next.js + Prisma.

## Stack
- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Prisma ORM
- PostgreSQL
- Autenticação via JWT em cookie HTTP-only

## Fluxo do produto
- Home com destaque, seção “Como funciona” e próximos eventos
- Agenda `/eventos` com filtros de cidade, categoria, período e ordenação
- Página de evento com informações completas e botão “Adicionar ao carrinho”
- Carrinho `/carrinho`
- Checkout em 2 etapas `/checkout` (dados do comprador + revisão/pagamento simulado)
- Pedido `/pedido/[id]` com:
  - ingressos por item
  - QR Code por ingresso
  - “Adicionar ao calendário” (arquivo `.ics`)
  - “Baixar PDF” do comprovante

## Estrutura de pastas (resumo)
```txt
app/
  admin/
  api/
    auth/
    checkout/
    events/
    orders/
  carrinho/
  checkout/
  criar-conta/
  entrar/
  eventos/
  painel/
  pedido/[id]/
  privacidade/
  reembolso/
  sobre/
  suporte/
  termos/
components/
  cart/
  checkout/
  forms/
  providers/
lib/
prisma/
  migrations/
  schema.prisma
  seed.ts
```

## Variáveis de ambiente
Crie um `.env` com:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/ingress?schema=public"
JWT_SECRET="troque-por-um-segredo-forte"
ADMIN_EMAIL="admin@pulsepass.com"
ADMIN_PASSWORD="Admin@123456"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Comandos
Instalar dependências:
```bash
npm install
```

Gerar Prisma Client:
```bash
npm run db:generate
```

Aplicar migrations:
```bash
npm run db:migrate -- --name init
```

Aplicar migrations em produção:
```bash
npm run db:deploy
```

Popular dados iniciais (admin + eventos):
```bash
npm run db:seed
```

Rodar local:
```bash
npm run dev
```

Build de produção:
```bash
npm run build
```

## Usuário admin inicial
- E-mail: valor de `ADMIN_EMAIL`
- Senha: valor de `ADMIN_PASSWORD`

## Segurança implementada
- Senha com hash forte (`bcryptjs`)
- Cookie de sessão HTTP-only
- Rate limit simples em rotas de login/cadastro/checkout
- Mensagens de erro sem exposição de dados sensíveis

## Pagamento
Checkout usa gateway **simulado** com arquitetura pronta para troca por Stripe (`lib/payments.ts`).

## Deploy na Vercel (checklist)
1. Subir o projeto no GitHub.
2. Importar o repositório na Vercel.
3. Configurar variáveis de ambiente:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `NEXT_PUBLIC_APP_URL` (URL final do projeto)
4. Executar migration no banco de produção:
```bash
npm run db:deploy
```
5. Rodar seed no banco de produção:
```bash
npm run db:seed
```

Não é necessário Docker.
