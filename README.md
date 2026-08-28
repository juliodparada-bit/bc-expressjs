# API de menús — Servicio de catering

Proyecto semanal semana 03 (`bc-expressjs`). API REST con arquitectura en 4 capas: routes → controllers → services → repositories.

## Dominio asignado

**Servicio de catering** — recurso `Menu`.

Campos: `id`, `name`, `category`, `description`, `price`, `portions`, `active`, `createdAt`.

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Cómo correr

```bash
cp .env.example .env
pnpm install
pnpm dev
pnpm build
```

## Endpoints

| Método | Ruta | Status |
|--------|------|--------|
| GET | `/api/v1/menus?page=1&limit=5` | 200 `{ data, total, page, limit }` |
| GET | `/api/v1/menus/:id` | 200 `{ data }` / 404 |
| POST | `/api/v1/menus` | 201 `{ data }` |
| PUT | `/api/v1/menus/:id` | 200 `{ data }` / 404 |
| DELETE | `/api/v1/menus/:id` | 204 / 404 |

## Arquitectura

- **Repository**: único acceso al store, métodos async y copias defensivas.
- **Service**: paginación y validación de precio; sin imports de Express.
- **Controller**: extraer → llamar service → responder.
- **Routes**: mapeo URL → controller.

## Logs de ejecución

```
GET  /api/v1/menus?page=1&limit=2 → 200 { data: [...2], total: 5, page: 1, limit: 2 }
GET  /api/v1/menus/1              → 200 { data: { id: 1, name: "Ceviche de camarón", ... } }
GET  /api/v1/menus/999            → 404 { error: "Not Found", message: "Menu 999 not found" }
POST /api/v1/menus                → 201 { data: { id: 6, ... } }
PUT  /api/v1/menus/2              → 200 { data: { ..., price: 13000 } }
DELETE /api/v1/menus/5            → 204
```
