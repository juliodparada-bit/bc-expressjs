import type { Menu, CreateMenuDto, UpdateMenuDto } from './types';

const menus: Menu[] = [
  {
    id: 1,
    name: 'Ceviche de camarón',
    description: 'Camarón fresco con limón, cebolla morada y cilantro',
    category: 'entrada',
    price: 18500,
    portions: 40,
    active: true,
  },
  {
    id: 2,
    name: 'Lomo en salsa de tamarindo',
    description: 'Lomo de res con salsa agridulce de tamarindo',
    category: 'fuerte',
    price: 42000,
    portions: 25,
    active: true,
  },
  {
    id: 3,
    name: 'Mousse de chocolate',
    description: 'Postre aireado de chocolate belga',
    category: 'postre',
    price: 9500,
    portions: 60,
    active: true,
  },
];
let nextId = 4;

export function getAll(): Menu[] {
  return menus;
}

export function getById(id: number): Menu | undefined {
  return menus.find((menu) => menu.id === id);
}

export function create(data: CreateMenuDto): Menu {
  const newMenu: Menu = { id: nextId++, ...data };
  menus.push(newMenu);
  return newMenu;
}

export function update(id: number, data: UpdateMenuDto): Menu | undefined {
  const index = menus.findIndex((menu) => menu.id === id);
  if (index === -1) {
    return undefined;
  }
  const current = menus[index];
  if (!current) {
    return undefined;
  }
  menus[index] = { ...current, ...data, id: current.id };
  return menus[index];
}

export function remove(id: number): boolean {
  const index = menus.findIndex((menu) => menu.id === id);
  if (index === -1) {
    return false;
  }
  menus.splice(index, 1);
  return true;
}
