// Types for Luxury Fine Dining Restaurant Public Showcase

export interface RestaurantProfile {
  id: string;
  slug: string;
  localizedName: string;
  localizedDescription: string;
  logoUrl?: string;
  heroImageUrl?: string;
  heroVideoUrl?: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  socialLinks?: SocialLinks;
  seoMetadata?: SEOMetadata;
}

export interface Branch {
  id: string;
  name: string;
  localizedName: string;
  address: string;
  localizedAddress: string;
  phone: string;
  whatsappNumber?: string;
  latitude?: number;
  longitude?: number;
  mapUrl?: string;
  openingHours: OpeningHour[];
  imageUrl?: string;
  isMainBranch: boolean;
}

export interface OpeningHour {
  day: string;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}

export interface Category {
  id: string;
  slug: string;
  localizedName: string;
  localizedDescription?: string;
  sortOrder: number;
  imageUrl?: string;
  dishCount?: number;
}

export interface Dish {
  id: string;
  slug: string;
  localizedName: string;
  localizedDescription?: string;
  price?: number;
  priceLabel?: string;
  currency?: string;
  imageUrl?: string;
  categoryId: string;
  categorySlug: string;
  dietaryTags?: string[];
  isFeatured?: boolean;
  isPopular?: boolean;
  menuStatus?: 'available' | 'limited' | 'unavailable';
  allergens?: string[];
  preparationTime?: number;
}

export interface BuffetEvent {
  id: string;
  slug: string;
  localizedName: string;
  localizedDescription: string;
  branchId: string;
  branchName: string;
  startTime: string;
  endTime: string;
  daysOfWeek: string[];
  price?: number;
  priceLabel?: string;
  currency?: string;
  imageUrl?: string;
  items?: string[];
}

export interface Offer {
  id: string;
  slug: string;
  localizedName: string;
  localizedDescription: string;
  startDate?: string;
  endDate?: string;
  discountValue?: number;
  discountType?: 'percentage' | 'fixed';
  imageUrl?: string;
  terms?: string;
}

export interface GalleryMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  altText: string;
  caption?: string;
  sortOrder: number;
  category?: 'food' | 'interior' | 'chef' | 'event';
}

export interface ContactInfo {
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  address?: string;
  mapUrl?: string;
  socialLinks?: SocialLinks;
}

export interface SocialLinks {
  instagram?: string;
  twitter?: string;
  facebook?: string;
  tiktok?: string;
  snapchat?: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

// View Models - Normalized for UI Components
export interface RestaurantViewModel {
  profile: RestaurantProfile;
  branches: BranchViewModel[];
  categories: CategoryViewModel[];
  featuredDishes: DishViewModel[];
  buffetEvents: BuffetEventViewModel[];
  offers: OfferViewModel[];
  gallery: GalleryMediaViewModel[];
  contact: ContactInfo;
}

export interface BranchViewModel {
  id: string;
  name: string;
  address: string;
  phoneHref: string;
  whatsappHref: string;
  mapHref: string;
  openingHoursFormatted: string;
  imageUrl?: string;
  isMainBranch: boolean;
}

export interface DishViewModel {
  id: string;
  name: string;
  description?: string;
  priceLabel?: string;
  imageUrl?: string;
  categorySlug: string;
  dietaryTags?: string[];
  isFeatured?: boolean;
  isPopular?: boolean;
  menuStatus?: 'available' | 'limited' | 'unavailable';
}

export interface CategoryViewModel {
  slug: string;
  name: string;
  description?: string;
  imageUrl?: string;
  dishCount?: number;
}

export interface BuffetEventViewModel {
  name: string;
  description: string;
  branchName: string;
  timeRange: string;
  days: string;
  priceLabel?: string;
  imageUrl?: string;
  items?: string[];
}

export interface OfferViewModel {
  name: string;
  description: string;
  validUntil?: string;
  discountLabel?: string;
  imageUrl?: string;
  terms?: string;
}

export interface GalleryMediaViewModel {
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  altText: string;
  caption?: string;
  category?: 'food' | 'interior' | 'chef' | 'event';
}
