# API de menús — Servicio de catering

Proyecto semanal semana 05 (`bc-expressjs`). API con PostgreSQL y Prisma ORM.

## Dominio asignado

**Servicio de catering** — recurso principal `Menu`, recurso secundario `MenuCategory` (relación 1:N).

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Diagrama de entidades

```
MenuCategory 1 ──────< N Menu
   id (UUID)              id (UUID)
   name (unique)          name
   description            sku (unique)
                          description
                          price
                          portions
                          active
                          categoryId (FK)
```

## Cómo correr

```bash
docker compose up -d
pnpm install
cp .env.example .env
pnpm dlx prisma migrate deploy
pnpm dlx prisma db seed
pnpm dev
pnpm build
```

## Endpoints

| Método | Ruta | Status |
|--------|------|--------|
| GET | `/api/v1/menus?page=1&limit=10` | 200 `{ data, total, page, limit }` |
| GET | `/api/v1/menus/:id` | 200 / 404 (incluye categoría) |
| POST | `/api/v1/menus` | 201 / 400 / 409 |
| PUT | `/api/v1/menus/:id` | 200 / 404 |
| DELETE | `/api/v1/menus/:id` | 204 / 404 |

Errores Prisma: `P2025` → 404, `P2002` → 409.

## Logs del seed

```
🌱 Iniciando seed...
✅ 6 menús creados
```
