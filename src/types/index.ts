export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type ProductGender = 'men' | 'women' | 'unisex';

export type ProductCategory =
  | 'Overshirts'
  | 'T-Shirts'
  | 'Pants'
  | 'Hoodies & Knits'
  | 'Jackets'
  | 'Blazers & Coats'
  | 'Dresses & Sets'
  | 'Accessories';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number; // 1 to 5
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  sizeBought?: Size;
  fitFeedback?: 'Runs Small' | 'True to Size' | 'Runs Large';
  images?: string[];
  status?: 'approved' | 'pending';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number; // in DT (Tunisian Dinar)
  originalPrice?: number;
  gender: ProductGender;
  category: ProductCategory;
  description: string;
  details: string[];
  fitInfo: {
    modelHeight: string;
    modelWeight: string;
    modelWearing: Size;
    fitType: 'Slim' | 'Regular' | 'Relaxed / Oversized';
  };
  careInstructions: string[];
  colors: ProductColor[];
  sizes: Size[];
  inventory: Record<string, Record<Size, number>>; // colorName -> { S: 10, M: 20, ... }
  images: {
    front: string;
    back: string;
    side: string;
    detail: string;
    model: string;
  };
  videoUrl?: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface OutfitLook {
  id: string;
  title: string;
  tagline: string;
  gender?: ProductGender;
  heroImage: string;
  products: {
    product: Product;
    defaultColor: string;
    defaultSize: Size;
  }[];
  bundleDiscountPercent: number; // e.g. 15% off when bought together
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  selectedColor: string;
  selectedSize: Size;
  quantity: number;
  unitPrice: number;
}

export type OrderStatus =
  | 'NEW'
  | 'UNCONFIRMED'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'UNREACHABLE'
  | 'CANCELLED'
  | 'RETURNED';

export interface OrderCustomerInfo {
  fullName: string;
  name?: string;
  phone: string;
  governorate: string;
  city: string;
  address: string;
  alternatePhone?: string;
  notes?: string;
  whatsappOptIn?: boolean;
}

export interface OrderItem {
  id?: string;
  productId: string;
  productName: string;
  product?: Product;
  color: string;
  selectedColor?: string;
  size: Size;
  selectedSize?: Size;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. RAQI-1048
  createdAt: string;
  customer: OrderCustomerInfo;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  discountAmount?: number;
  couponCode?: string;
  total: number;
  paymentMethod: 'CASH_ON_DELIVERY';
  status: OrderStatus;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }[];
  notes?: string;
  trafficSource?: 'Meta Ads' | 'TikTok' | 'Instagram' | 'Organic' | 'Direct' | 'WhatsApp';
}

export interface Customer {
  id: string;
  phone: string;
  name: string;
  governorate: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
  preferredSizes: Size[];
  tier: 'First-time' | 'Repeat' | 'VIP' | 'High-return Risk';
  notes?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
  isActive: boolean;
  usageCount: number;
}

export interface AnalyticsMetrics {
  visitorsToday: number;
  mobilePercentage: number;
  desktopPercentage: number;
  trafficSources: {
    source: string;
    visitors: number;
    percentage: number;
  }[];
  funnel: {
    visitors: number;
    productViews: number;
    addToCart: number;
    checkoutStarted: number;
    ordersPlaced: number;
    ordersConfirmed: number;
    ordersDelivered: number;
  };
  financials: {
    grossRevenue: number;
    confirmedRevenue: number;
    deliveredRevenue: number;
    averageOrderValue: number;
    avgProductCost: number;
    avgPackagingCost: number;
    avgDeliveryFeeCost: number;
    avgAdSpendPerOrder: number;
    avgReturnCost: number;
  };
}

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'about'
  | 'size-guide'
  | 'delivery-exchange'
  | 'faq'
  | 'contact'
  | 'admin';
