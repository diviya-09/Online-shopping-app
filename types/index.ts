export interface User {
  _id?: string;
  email: string;
  password: string;
  name?: string;
  phone?: string;
  address?: Address;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  sizes: string[];
  colors: string[];
  stock: number;
  rating?: number;
  reviews?: number;
  featured?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CartItem {
  product: Product | string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Cart {
  _id?: string;
  user: string;
  items: CartItem[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Wishlist {
  _id?: string;
  user: string;
  products: (Product | string)[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OrderItem {
  product: Product | string;
  quantity: number;
  size?: string;
  color?: string;
  price: number;
}

export interface Order {
  _id?: string;
  user: string;
  items: OrderItem[];
  total: number;
  shippingAddress: Address;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
}


