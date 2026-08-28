export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: 'audio' | 'wearables' | 'workspace' | 'cameras' | 'smart-home' | 'accessories';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  description: string;
  longDescription: string;
  images: string[];
  features: string[];
  specifications: Record<string, string>;
  colors?: { name: string; hex: string }[];
  tags: string[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface PromoCode {
  code: string;
  discountPercent?: number;
  discountFixed?: number;
  minSpend?: number;
  description: string;
}

export interface ShippingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  shippingAddress: ShippingAddress;
  shippingOption: ShippingOption;
  paymentMethod: 'credit-card' | 'paypal' | 'apple-pay' | 'cod';
  status: 'processing' | 'shipped' | 'out_for_delivery' | 'delivered';
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface FilterState {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  tags: string[];
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to USD
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  recommendedProductIds?: string[];
}
