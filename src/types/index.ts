export type Language = 'uz' | 'ru';
export type ThemeMode = 'light' | 'dark';

export type CategorySlug =
  | 'women'
  | 'men'
  | 'unisex'
  | 'oud'
  | 'floral'
  | 'woody'
  | 'fresh'
  | 'niche';

export type GenderTarget = 'women' | 'men' | 'unisex';

export type VolumeMl = 30 | 50 | 100;

export interface LocalizedText {
  uz: string;
  ru: string;
}

export interface CategoryItem {
  slug: CategorySlug;
  name: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  countLabel: LocalizedText;
}

export interface FragranceNotes {
  top: LocalizedText[];
  heart: LocalizedText[];
  base: LocalizedText[];
}

export interface PerfumeProduct {
  id: string;
  slug: string;
  brand: string;
  name: LocalizedText;
  concentration: 'Extrait de Parfum' | 'Eau de Parfum' | 'Eau de Toilette';
  category: CategorySlug;
  tags: CategorySlug[];
  gender: GenderTarget;
  basePrice50ml: number;
  oldPrice50ml?: number;
  rating: number;
  reviewsCount: number;
  isTop8: boolean;
  badge?: 'bestseller' | 'new' | 'exclusive' | 'sale';
  image: string;
  shortDesc: LocalizedText;
  description: LocalizedText;
  notes: FragranceNotes;
  longevity: LocalizedText;
  sillage: LocalizedText;
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  volume: VolumeMl;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  author: LocalizedText;
  city: LocalizedText;
  rating: number;
  date: string;
  purchasedPerfume: string;
  comment: LocalizedText;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryMethod: 'courier' | 'regional' | 'pickup';
  address: string;
  paymentMethod: 'cash' | 'payme' | 'click' | 'card';
  giftWrap: boolean;
  promoCode?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  telegramSent?: boolean;
  telegramError?: string;
  items: {
    name: string;
    brand: string;
    volume: VolumeMl;
    quantity: number;
    unitPrice: number;
  }[];
}
