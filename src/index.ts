import { readItems } from './reader.js';
import { filterByCategory, calculateSummary } from './processor.js';
import { writeReport } from './writer.js';
import type { Report } from './types.js';

function parseCategory(argv: string[]): string | null {
  const args = argv.slice(2);
  const categoryIndex = args.indexOf('--category');
  if (categoryIndex === -1) {
    return null;
  }
  return args[categoryIndex + 1] ?? null;
}

async function main(): Promise<void> {
  try {
    const categoryFilter = parseCategory(process.argv);
    const menus = await readItems();
    const filtered = filterByCategory(menus, categoryFilter);
    const summary = calculateSummary(filtered);

    const report: Report = {
      generatedAt: new Date().toISOString(),
      appliedFilter: categoryFilter,
      summary,
      items: filtered,
    };

    console.log(`Total de menús: ${summary.total}`);
    console.log(`Activos: ${summary.active} · Inactivos: ${summary.inactive}`);
    console.log(`Precio promedio: ${summary.averagePrice}`);
    console.log(`Más caro: "${summary.mostExpensive.name}" (${summary.mostExpensive.price})`);
    console.log(`Más barato: "${summary.cheapest.name}" (${summary.cheapest.price})`);
    console.log(`Categorías: ${summary.categories.join(', ')}`);

    await writeReport(report);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(message);
    process.exit(1);
  }
}

void main();
