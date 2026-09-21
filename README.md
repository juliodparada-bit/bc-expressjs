# API de menús — Servicio de catering

Proyecto semanal semana 07 (`bc-expressjs`). Autenticación JWT (access/refresh en cookies HttpOnly) y CRUD protegido de menús.

## Dominio asignado

**Servicio de catering** — recurso `Menu` (`name`, `sku`, `description`, `category`, `price`, `portions`, `active`, `createdBy`).

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Cómo correr

```bash
docker compose up -d
cp .env.example .env
# JWT_ACCESS_SECRET y JWT_REFRESH_SECRET deben ser distintos
pnpm install
pnpm dev
pnpm build
```

## Endpoints

Auth: `POST /api/v1/auth/register|login|refresh|logout`, `GET /api/v1/auth/me`

CRUD menús (todas con `authMiddleware`): `GET/POST /api/v1/menus`, `GET/PATCH/DELETE /api/v1/menus/:id`

Sin cookie → 401.
