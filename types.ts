
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  category: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  totalPrice: number;
  timestamp: string;
  soldBy: string; // Track which user made the sale
}

export interface User {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'group';
  displayName: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  isAdmin: boolean;
  isGroup: boolean;
  user: User | null;
}

export type ViewMode = 'login_gate' | 'public' | 'admin_dashboard';
