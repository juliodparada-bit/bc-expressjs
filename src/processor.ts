import type { Menu, MenuSummary } from './types.js';

export function filterByCategory(items: Menu[], categoryFilter: string | null): Menu[] {
  if (categoryFilter === null) {
    return items;
  }

  const filtered = items.filter(
    (item) => item.category.toLowerCase() === categoryFilter.toLowerCase(),
  );

  if (filtered.length === 0) {
    const categories = Array.from(new Set(items.map((item) => item.category)));
    throw new Error(
      `La categoría "${categoryFilter}" no existe. Categorías disponibles: ${categories.join(', ')}`,
    );
  }

  return filtered;
}

export function calculateSummary(items: Menu[]): MenuSummary {
  if (items.length === 0) {
    throw new Error('No hay menús para calcular el resumen.');
  }

  const activeItems = items.filter((item) => item.active);
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const mostExpensive = items.reduce((max, item) => (item.price > max.price ? item : max));
  const cheapest = items.reduce((min, item) => (item.price < min.price ? item : min));
  const categories = Array.from(new Set(items.map((item) => item.category)));

  return {
    total: items.length,
    active: activeItems.length,
    inactive: items.length - activeItems.length,
    averagePrice: Math.round((totalPrice / items.length) * 100) / 100,
    mostExpensive,
    cheapest,
    categories,
  };
}
