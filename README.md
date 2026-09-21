# API de menús — Servicio de catering

Proyecto semanal semana 06 (`bc-expressjs`). API REST con MongoDB + Mongoose.

## Dominio asignado

**Servicio de catering**
- Secundaria: `MenuCategory` (`name` unique, `description`)
- Principal: `Menu` (`name`, `sku` unique, `description`, `price`, `portions`, `active`, `category` ObjectId)

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Cómo correr

```bash
docker compose up -d
cp .env.example .env
pnpm install
pnpm seed
pnpm dev
pnpm build
```

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| CRUD | `/api/v1/categories` | Categorías de menú |
| GET | `/api/v1/menus?page=1&limit=10` | Listado con populate + paginación |
| GET | `/api/v1/menus/:id` | Detalle con categoría populada |
| POST | `/api/v1/menus` | Crear (400 ID inválido, 409 SKU duplicado) |

Errores: CastError → 400, not found → 404, unique 11000 → 409.
