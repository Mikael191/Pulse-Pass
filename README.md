# PulsePass

Marketplace de ingressos com Next.js + Prisma + PostgreSQL.

## Stack
- Next.js 16 (App Router)
- React 19 + TypeScript
- Prisma ORM
- PostgreSQL (Neon ou equivalente)
- Autenticação via JWT em cookie HTTP-only

## Funcionalidades
- Home com busca, coleções e eventos em tendência
- Listagem `/eventos` com filtros por cidade, categoria, data, preço e ordenação
- Página de evento com lotes/tipos de ingresso e adição ao carrinho
- Carrinho `/carrinho`
- Checkout `/checkout` em 2 etapas (dados + revisão/pagamento simulado)
- Pedido `/pedido/[id]` com QR Code por ingresso, calendário `.ics` e PDF
- Área `/meus-ingressos` com filtros de próximos/passados
- Páginas legais: `/termos`, `/privacidade`, `/reembolso`, `/suporte`, `/sobre`

## Estrutura de pastas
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
  meus-ingressos/
  pedido/[id]/
  privacidade/
  reembolso/
  sobre/
  suporte/
  termos/
components/
  cart/
  checkout/
  events/
  forms/
  providers/
  ui/
lib/
prisma/
  migrations/
  schema.prisma
  seed.ts
```

## Variáveis de ambiente
Crie um `.env`:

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

Sincronizar schema no banco (sem reset):
```bash
npm run db:push
```

Rodar seed (admin + eventos):
```bash
npm run db:seed
```

Rodar em desenvolvimento:
```bash
npm run dev
```

Build de produção:
```bash
npm run build
```

## Migrações
Se seu banco já está com drift (schema aplicado sem histórico completo de migrations), use `db:push`.

Se estiver começando do zero com histórico de migrations:
```bash
npm run db:migrate -- --name init
```

Em produção com histórico limpo:
```bash
npm run db:deploy
```

## Deploy na Vercel (sem Docker)
1. Suba o repositório no GitHub.
2. Importe o projeto na Vercel.
3. Configure as variáveis de ambiente (`DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_APP_URL`).
4. Sincronize o schema no banco:
```bash
npm run db:push
```
5. Popule dados iniciais:
```bash
npm run db:seed
```
6. Faça um novo deploy.

## Segurança básica implementada
- Hash de senha com `bcryptjs`
- Sessão em cookie HTTP-only
- Rate limit em login, cadastro e checkout
- Logs de erro sem exposição de dados sensíveis

## Observação sobre pagamento
O checkout usa gateway simulado (`lib/payments.ts`) com arquitetura separada para futura integração real (ex.: Stripe).
