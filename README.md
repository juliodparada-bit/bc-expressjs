# API de menús — Servicio de catering

Proyecto semanal semana 08 (`bc-expressjs`). API segura con RBAC, Helmet, CORS, rate limiting y sanitización.

## Dominio asignado

**Servicio de catering** — recurso `Menu` (`name`, `sku` único, `description`, `category`, `price`, `portions`, `active`, `createdBy`).

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Roles y permisos

| Ruta | Acceso |
|------|--------|
| `GET /api/v1/menus` | Público (catálogo) |
| `GET /api/v1/menus/:id` | Público |
| `POST /api/v1/menus` | Autenticado |
| `PATCH /api/v1/menus/:id` | Dueño o admin |
| `DELETE /api/v1/menus/:id` | Solo admin |

## Cómo correr

```bash
docker compose up -d
cp .env.example .env
pnpm install
pnpm dev
pnpm build
```

Helmet expone `X-Content-Type-Options: nosniff`. Auth rate limit: 5 req / 15 min → 429.
