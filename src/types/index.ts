export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  weight: number;
  image: string;
  description: string;
  makingCharges: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
  paymentMethod: 'Cash' | 'UPI' | 'Card';
}

export interface Order {
  id: string;
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  gst: number;
  total: number;
  silverRate: number;
  date: Date;
  paymentStatus: string;
  timestamp?: number;
  orderDate?: string;
}