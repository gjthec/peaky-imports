
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  puffs: string;
  image: string;
  categoryId: string;
  nicotineWarning?: string;
}

export interface Category {
  id: string;
  name: string;
  subtitle: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Address {
  street: string;
  number: string;
  neighborhood: string;
  complement?: string;
  city: string;
  zipCode: string;
}

export type View = 'home' | 'menu' | 'cart' | 'checkout' | 'login' | 'orders' | 'account' | 'reviews' | 'admin' | 'product-detail';
