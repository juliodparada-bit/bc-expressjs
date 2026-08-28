# Catálogo de menús — Servicio de catering

Proyecto semanal semana 01 (`bc-expressjs`). Procesador CLI de menús con Node.js + TypeScript + async/await.

## Dominio asignado

**Servicio de catering** — recurso `Menu` (`name`, `category`, `price`, `portions`, `active`).

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Cómo correr

```bash
pnpm install
pnpm dev                           # resumen de todos los menús
pnpm dev -- --category fuerte      # filtro por categoría
pnpm build                         # verifica TypeScript estricto
```

Genera `output/report.json` con el resumen del catálogo y los menús filtrados.

## Logs de ejecución

```
Total de menús: 12
Activos: 10 · Inactivos: 2
Precio promedio: 18875
Más caro: "Lomo en salsa de tamarindo" (42000)
Más barato: "Jugo de lulo" (5500)
Categorías: entrada, ensalada, fuerte, postre, bebida
```

Filtro `--category fuerte`:

```
Total de menús: 3
Activos: 3 · Inactivos: 0
Precio promedio: 33666.67
Más caro: "Lomo en salsa de tamarindo" (42000)
Más barato: "Pollo horneado a las finas hierbas" (28000)
Categorías: fuerte
```

Categoría inexistente:

```
La categoría "electronics" no existe. Categorías disponibles: entrada, ensalada, fuerte, postre, bebida
```
