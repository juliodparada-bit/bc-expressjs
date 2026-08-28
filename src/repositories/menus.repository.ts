import { Menu } from '../types';

export type CreateMenuRepoDto = Omit<Menu, 'id' | 'createdAt'>;
export type UpdateMenuRepoDto = Partial<CreateMenuRepoDto>;

let menus: Menu[] = [
  { id: 1, name: 'Ceviche de camarón', description: 'Camarón fresco con limón', category: 'entrada', price: 18500, portions: 40, createdAt: new Date('2026-08-01T10:00:00.000Z') },
  { id: 2, name: 'Lomo en salsa de tamarindo', description: 'Lomo de res agridulce', category: 'fuerte', price: 42000, portions: 25, createdAt: new Date('2026-08-01T10:10:00.000Z') },
  { id: 3, name: 'Mousse de chocolate', description: 'Postre de chocolate belga', category: 'postre', price: 9500, portions: 60, createdAt: new Date('2026-08-01T10:15:00.000Z') },
];

let nextId = 4;

export async function findAll(): Promise<Menu[]> {
  return menus.map((menu) => ({ ...menu }));
}

export async function findById(id: number): Promise<Menu | undefined> {
  const menu = menus.find((item) => item.id === id);
  return menu ? { ...menu } : undefined;
}

export async function findByName(name: string): Promise<Menu | undefined> {
  const menu = menus.find((item) => item.name.toLowerCase() === name.toLowerCase());
  return menu ? { ...menu } : undefined;
}

export async function create(dto: CreateMenuRepoDto): Promise<Menu> {
  const menu: Menu = { id: nextId++, ...dto, createdAt: new Date() };
  menus.push(menu);
  return { ...menu };
}

export async function update(id: number, dto: UpdateMenuRepoDto): Promise<Menu | undefined> {
  const index = menus.findIndex((item) => item.id === id);
  if (index === -1) {
    return undefined;
  }
  const current = menus[index];
  if (!current) {
    return undefined;
  }
  menus[index] = { ...current, ...dto };
  return { ...menus[index] };
}

export async function remove(id: number): Promise<boolean> {
  const index = menus.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }
  menus.splice(index, 1);
  return true;
}
