export interface Menu {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  portions: number;
  active: boolean;
}

export type CreateMenuDto = Omit<Menu, 'id'>;

export type UpdateMenuDto = Partial<CreateMenuDto>;
