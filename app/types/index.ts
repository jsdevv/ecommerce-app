export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  rating:{
    rate: number;
    count: number;
  }
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface AuthState {
    isAuthenticated: boolean;
    userEmail: string | null;
}
