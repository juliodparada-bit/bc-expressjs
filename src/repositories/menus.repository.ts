import { Menu, CreateMenuDto, UpdateMenuDto } from '../types';

const store: Menu[] = [
  {
    id: 1,
    name: 'Ceviche de camarón',
    category: 'entrada',
    description: 'Camarón fresco con limón, cebolla morada y cilantro',
    price: 18500,
    portions: 40,
    active: true,
    createdAt: '2026-08-01T10:00:00.000Z',
  },
  {
    id: 2,
    name: 'Mini empanadas de carne',
    category: 'entrada',
    description: 'Empanadas cocktail de carne desmechada',
    price: 12000,
    portions: 80,
    active: true,
    createdAt: '2026-08-01T10:05:00.000Z',
  },
  {
    id: 3,
    name: 'Lomo en salsa de tamarindo',
    category: 'fuerte',
    description: 'Lomo de res con salsa agridulce de tamarindo',
    price: 42000,
    portions: 25,
    active: true,
    createdAt: '2026-08-01T10:10:00.000Z',
  },
  {
    id: 4,
    name: 'Mousse de chocolate',
    category: 'postre',
    description: 'Postre aireado de chocolate belga',
    price: 9500,
    portions: 60,
    active: true,
    createdAt: '2026-08-01T10:15:00.000Z',
  },
  {
    id: 5,
    name: 'Limonada de coco',
    category: 'bebida',
    description: 'Limonada natural con coco rallado',
    price: 6500,
    portions: 90,
    active: false,
    createdAt: '2026-08-01T10:20:00.000Z',
  },
];
let nextId = 6;

export async function findAll(): Promise<Menu[]> {
  return [...store];
}

export async function findById(id: number): Promise<Menu | undefined> {
  const menu = store.find((item) => item.id === id);
  return menu ? { ...menu } : undefined;
}

export async function create(dto: CreateMenuDto): Promise<Menu> {
  const menu: Menu = { id: nextId++, ...dto, createdAt: new Date().toISOString() };
  store.push(menu);
  return { ...menu };
}

export async function update(id: number, dto: UpdateMenuDto): Promise<Menu | undefined> {
  const index = store.findIndex((item) => item.id === id);
  if (index === -1) {
    return undefined;
  }
  const current = store[index];
  if (!current) {
    return undefined;
  }
  store[index] = { ...current, ...dto };
  return { ...store[index] };
}

export async function remove(id: number): Promise<boolean> {
  const index = store.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }
  store.splice(index, 1);
  return true;
}
