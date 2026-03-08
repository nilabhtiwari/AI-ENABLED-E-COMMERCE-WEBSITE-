export interface Product {
  id: string;
  merchant_id?: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  brand: string;
  category: string;
  stock: number;
  images: string[];
  return_policy?: string;
  specific_features_description?: string;
  rating?: number;
  review_count?: number;
}
