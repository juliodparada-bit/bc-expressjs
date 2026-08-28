# API de menús — Servicio de catering

Proyecto semanal semana 04 (`bc-expressjs`). Validación con Zod, AppError y logging con Winston + Morgan.

## Dominio asignado

**Servicio de catering** — recurso `Menu`.

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Schema y validaciones

| Campo | Validación |
|-------|------------|
| `name` | string, obligatorio, min 1 |
| `description` | string, min 1 |
| `category` | enum: entrada, ensalada, fuerte, postre, bebida |
| `price` | number, positivo |
| `portions` | entero, no negativo, default 0 |

Update usa `.partial()`. El `:id` se valida con `z.coerce.number().int().positive()`.

## Cómo correr

```bash
cp .env.example .env
pnpm install
pnpm dev
pnpm build
```

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/menus` | Listar con paginación |
| GET | `/api/v1/menus/:id` | Obtener por id |
| POST | `/api/v1/menus` | Crear validando con Zod |
| PUT | `/api/v1/menus/:id` | Actualizar (campos opcionales) |
| DELETE | `/api/v1/menus/:id` | Eliminar |

## Logs de ejecución

```
POST body inválido     → 400 { error: "Validation Error", issues: [...] }
GET  /api/v1/menus/abc → 400 issues: El id debe ser un número entero positivo
GET  /api/v1/menus/999 → 404 { error: "Application Error", message: "Menu 999 not found" }
GET  /ruta-inexistente → 404 JSON (no HTML)
Winston + Morgan       → logs http en consola
```
