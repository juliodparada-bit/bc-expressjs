import { readFile } from 'fs/promises';
import { join } from 'path';
import type { Menu } from './types.js';

export async function readItems(): Promise<Menu[]> {
  const filePath = join(import.meta.dirname, '..', 'data', 'menus.json');
  try {
    const raw = await readFile(filePath, 'utf-8');
    return JSON.parse(raw) as Menu[];
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`No se pudo leer el catálogo de menús en "${filePath}": ${message}`);
  }
}
