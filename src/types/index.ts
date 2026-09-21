export type UserRole = 'user' | 'admin';

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface TokenPayload {
  sub: string;
  role: UserRole;
}

export interface CreateMenuDto {
  name: string;
  sku: string;
  description?: string;
  category: 'entrada' | 'ensalada' | 'fuerte' | 'postre' | 'bebida';
  price: number;
  portions: number;
}

export interface UpdateMenuDto {
  name?: string;
  sku?: string;
  description?: string;
  category?: 'entrada' | 'ensalada' | 'fuerte' | 'postre' | 'bebida';
  price?: number;
  portions?: number;
}
