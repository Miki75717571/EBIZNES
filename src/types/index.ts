export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  icon: string;
}

export type AuthRole = 'client' | 'coordinator' | 'technician' | 'admin';

export interface AuthUser {
  email: string;
  name: string;
  role: AuthRole;
}

export interface StoredUser extends AuthUser {
  password: string;
}

export interface CartItem {
  id: number;
  quantity: number;
}

export interface Order {
  id: string;
  client: string;
  items: string[];
  address: string;
  date: string;
  status: string;
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

