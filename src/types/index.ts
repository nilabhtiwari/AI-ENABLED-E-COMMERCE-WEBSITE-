export interface Product {
  id: string;
  merchant_id?: string;
  title: string;
  description?: string;
  price: number;
  currency: string;
  brand?: string;
  category: string;
  stock: number;
  images: string[];
  return_policy?: string;
  specific_features_description?: string;
  rating?: number;
  review_count?: number;
  created_at?: string;
}

export interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  comment?: string;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  stripe_session_id?: string;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string;
  title?: string;
  price?: number;
  quantity?: number;
  image?: string;
}
