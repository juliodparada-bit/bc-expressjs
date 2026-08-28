# API de menús — Servicio de catering

Proyecto semanal semana 02 (`bc-expressjs`). API REST con Express 5, CRUD en memoria y middlewares.

## Dominio asignado

**Servicio de catering** — recurso `Menu`.

Campos: `id`, `name`, `description`, `category`, `price`, `portions`, `active`.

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
| GET | `/api/v1/menus` | 200 |
| GET | `/api/v1/menus/:id` | 200 / 404 |
| POST | `/api/v1/menus` | 201 / 400 |
| PUT | `/api/v1/menus/:id` | 200 / 404 |
| DELETE | `/api/v1/menus/:id` | 204 / 404 |

## Decisiones de diseño

- Store en memoria (`store.ts`) sin base de datos, como pide la especificación.
- Logger personalizado registra método, URL, status y duración.
- Validación básica de campos requeridos en POST (400).
- Graceful shutdown con SIGTERM y SIGINT.

## Logs de ejecución

```
GET    /api/v1/menus     → 200  lista de 3 menús
GET    /api/v1/menus/1   → 200  Ceviche de camarón
POST   /api/v1/menus     → 201  Jugo de lulo (id 4)
PUT    /api/v1/menus/1   → 200  price: 19000
DELETE /api/v1/menus/1   → 204
GET    /api/v1/menus/999 → 404  Menu 999 not found
GET    /no-existe        → 404  Route not found
```

## Pruebas con curl

```bash
curl http://localhost:3000/api/v1/menus

curl -X POST http://localhost:3000/api/v1/menus \
  -H "Content-Type: application/json" \
  -d '{"name":"Jugo de lulo","description":"Jugo natural","category":"bebida","price":5500,"portions":70,"active":true}'

curl http://localhost:3000/api/v1/menus/1

curl -X PUT http://localhost:3000/api/v1/menus/1 \
  -H "Content-Type: application/json" \
  -d '{"price":19000}'

curl -X DELETE http://localhost:3000/api/v1/menus/1
```
