-- Extend event categories used in marketplace filters and seed data.
ALTER TYPE "public"."EventCategory" ADD VALUE IF NOT EXISTS 'THEATER';
ALTER TYPE "public"."EventCategory" ADD VALUE IF NOT EXISTS 'COURSE';
ALTER TYPE "public"."EventCategory" ADD VALUE IF NOT EXISTS 'CONFERENCE';
ALTER TYPE "public"."EventCategory" ADD VALUE IF NOT EXISTS 'KIDS';

-- Persist selected ticket tier/lot metadata in each order item.
ALTER TABLE "public"."OrderItem"
ADD COLUMN IF NOT EXISTS "tierId" TEXT NOT NULL DEFAULT 'pista',
ADD COLUMN IF NOT EXISTS "tierType" TEXT NOT NULL DEFAULT 'Ingresso',
ADD COLUMN IF NOT EXISTS "lotLabel" TEXT NOT NULL DEFAULT 'Lote atual';
