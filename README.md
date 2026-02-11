# PulsePass - Plataforma de venda de ingressos

Site full stack pronto para deploy na Vercel, com frontend e backend no mesmo projeto Next.js.

## Tecnologias
- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Prisma ORM
- PostgreSQL
- JWT em cookie HTTP-only

## Funcionalidades
- Cadastro e login de usuarios
- Sessao autenticada por cookie seguro
- Listagem de eventos
- Pagina detalhada de cada evento
- Compra de ingressos com controle de disponibilidade
- Painel do cliente com historico de pedidos
- Painel admin para criar novos eventos
- Seed inicial com admin + eventos de exemplo

## Estrutura de pastas
```txt
.
|-- app/
|   |-- admin/page.tsx
|   |-- api/
|   |   |-- auth/
|   |   |   |-- login/route.ts
|   |   |   |-- logout/route.ts
|   |   |   |-- me/route.ts
|   |   |   `-- register/route.ts
|   |   |-- events/
|   |   |   |-- [slug]/route.ts
|   |   |   `-- route.ts
|   |   `-- orders/
|   |       |-- me/route.ts
|   |       `-- route.ts
|   |-- entrar/page.tsx
|   |-- eventos/
|   |   |-- [slug]/page.tsx
|   |   `-- page.tsx
|   |-- painel/page.tsx
|   |-- globals.css
|   |-- layout.tsx
|   |-- not-found.tsx
|   `-- page.tsx
|-- components/
|   |-- forms/
|   |   |-- buy-ticket-form.tsx
|   |   |-- create-event-form.tsx
|   |   |-- login-form.tsx
|   |   `-- register-form.tsx
|   |-- event-card.tsx
|   |-- hero.tsx
|   |-- logout-button.tsx
|   |-- site-footer.tsx
|   `-- site-header.tsx
|-- lib/
|   |-- auth.ts
|   |-- formatters.ts
|   |-- prisma.ts
|   |-- request-auth.ts
|   |-- session.ts
|   |-- slugify.ts
|   `-- validators.ts
|-- prisma/
|   |-- schema.prisma
|   `-- seed.ts
|-- .env.example
|-- package.json
`-- README.md
```

## Como rodar local (sem Docker)

### 1) Instalar dependencias
```bash
npm install
```

### 2) Criar arquivo de ambiente
Windows (PowerShell):
```powershell
Copy-Item .env.example .env
```

Linux/Mac:
```bash
cp .env.example .env
```

### 3) Configurar o `.env`
Preencha principalmente:
- `DATABASE_URL`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

### 4) Criar estrutura do banco
```bash
npm run db:migrate -- --name init
```

Se quiser so sincronizar rapido sem migration:
```bash
npm run db:push
```

### 5) Popular dados iniciais (admin + eventos)
```bash
npm run db:seed
```

### 6) Rodar o projeto
```bash
npm run dev
```

Acesse: `http://localhost:3000`

## Admin inicial
O admin vem do `.env`:
- Email: `ADMIN_EMAIL`
- Senha: `ADMIN_PASSWORD`

## Deploy na Vercel
1. Suba o projeto para GitHub.
2. Importe o repo na Vercel.
3. Configure as variaveis de ambiente na Vercel:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
4. Use um banco PostgreSQL gerenciado (Neon/Supabase/Railway/Vercel Postgres).
5. Em seguida rode migration no banco de producao (via CLI local apontando para DB de prod):
```bash
npx prisma migrate deploy
npm run db:seed
```

A Vercel vai executar o build normalmente (`npm run build`) e o Prisma Client e gerado no `postinstall`.

## Rotas principais
Frontend:
- `/`
- `/eventos`
- `/eventos/[slug]`
- `/entrar`
- `/painel`
- `/admin`

API:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/events`
- `POST /api/events` (admin)
- `GET /api/events/[slug]`
- `POST /api/orders`
- `GET /api/orders/me`

