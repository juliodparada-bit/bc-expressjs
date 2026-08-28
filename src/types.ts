export interface Menu {
  id: string;
  name: string;
  category: string;
  price: number;
  portions: number;
  active: boolean;
}

export interface MenuSummary {
  total: number;
  active: number;
  inactive: number;
  averagePrice: number;
  mostExpensive: Menu;
  cheapest: Menu;
  categories: string[];
}

export interface Report {
  generatedAt: string;
  appliedFilter: string | null;
  summary: MenuSummary;
  items: Menu[];
}
