export interface Menu {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  portions: number;
  active: boolean;
  createdAt: string;
}

export type CreateMenuDto = Omit<Menu, 'id' | 'createdAt'>;

export type UpdateMenuDto = Partial<CreateMenuDto>;

export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}
