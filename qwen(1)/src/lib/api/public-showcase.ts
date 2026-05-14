// Public Showcase API Service Layer
// Connects to Laravel backend endpoints for restaurant data

import axios, { AxiosInstance } from 'axios';
import type {
  RestaurantProfile,
  Branch,
  Category,
  Dish,
  BuffetEvent,
  Offer,
  GalleryMedia,
} from '@/types/showcase';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api/v1';

// Create Axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/**
 * Fetch restaurant profile by slug
 */
export async function fetchRestaurantProfile(slug: string): Promise<RestaurantProfile> {
  const response = await apiClient.get(`/restaurants/${slug}`);
  return response.data;
}

/**
 * Fetch all branches for a restaurant
 */
export async function fetchBranches(slug: string): Promise<Branch[]> {
  const response = await apiClient.get(`/restaurants/${slug}/branches`);
  return response.data;
}

/**
 * Fetch all menu categories for a restaurant
 */
export async function fetchCategories(slug: string): Promise<Category[]> {
  const response = await apiClient.get(`/restaurants/${slug}/categories`);
  return response.data;
}

/**
 * Fetch dishes for a specific category
 */
export async function fetchDishesByCategory(
  slug: string,
  categorySlug: string
): Promise<Dish[]> {
  const response = await apiClient.get(
    `/restaurants/${slug}/categories/${categorySlug}/dishes`
  );
  return response.data;
}

/**
 * Fetch all buffet/events for a restaurant
 */
export async function fetchBuffetEvents(slug: string): Promise<BuffetEvent[]> {
  const response = await apiClient.get(`/restaurants/${slug}/buffet`);
  return response.data;
}

/**
 * Fetch offers for a restaurant (future endpoint)
 */
export async function fetchOffers(slug: string): Promise<Offer[]> {
  try {
    const response = await apiClient.get(`/restaurants/${slug}/offers`);
    return response.data;
  } catch (error) {
    // Endpoint may not exist yet, return empty array
    return [];
  }
}

/**
 * Fetch gallery media for a restaurant (future endpoint)
 */
export async function fetchGallery(slug: string): Promise<GalleryMedia[]> {
  try {
    const response = await apiClient.get(`/restaurants/${slug}/gallery`);
    return response.data;
  } catch (error) {
    // Endpoint may not exist yet, return empty array
    return [];
  }
}

/**
 * Fetch contact information for a restaurant (future endpoint)
 */
export async function fetchContactInfo(slug: string): Promise<{
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  address?: string;
  mapUrl?: string;
}> {
  try {
    const response = await apiClient.get(`/restaurants/${slug}/contact`);
    return response.data;
  } catch (error) {
    // Fallback to profile data
    const profile = await fetchRestaurantProfile(slug);
    return {
      phone: profile.phone,
      whatsappNumber: profile.whatsappNumber,
      email: profile.email,
    };
  }
}

/**
 * Utility: Format phone number for tel: link
 */
export function formatPhoneHref(phone?: string): string {
  if (!phone) return 'tel:+966000000000';
  // Remove non-numeric characters except +
  const cleaned = phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * Utility: Format WhatsApp number for wa.me link
 */
export function formatWhatsAppHref(whatsappNumber?: string): string {
  if (!whatsappNumber) return 'https://wa.me/966000000000';
  // Remove non-numeric characters except +
  const cleaned = whatsappNumber.replace(/[^\d+]/g, '');
  // Replace + with nothing for wa.me format
  const formatted = cleaned.replace('+', '');
  return `https://wa.me/${formatted}`;
}

/**
 * Utility: Format Google Maps URL
 */
export function formatMapHref(
  latitude?: number,
  longitude?: number,
  address?: string
): string {
  if (latitude && longitude) {
    return `https://www.google.com/maps?q=${latitude},${longitude}`;
  }
  if (address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }
  return 'https://www.google.com/maps';
}

/**
 * Utility: Get localized text with fallback
 */
export function getLocalizedText(
  arabic: string,
  english?: string,
  lang: 'ar' | 'en' = 'ar'
): string {
  return lang === 'ar' ? arabic : (english || arabic);
}

/**
 * Utility: Format price with currency
 */
export function formatPrice(
  price?: number,
  currency: string = 'SAR',
  lang: 'ar' | 'en' = 'ar'
): string {
  if (price === undefined || price === null) return '';
  
  const formatter = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  
  return formatter.format(price);
}

/**
 * Utility: Format opening hours for display
 */
export function formatOpeningHours(openingHours: Array<{
  day: string;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}>): string {
  if (!openingHours || openingHours.length === 0) return '';
  
  const openDays = openingHours.filter(h => h.isOpen);
  if (openDays.length === 0) return 'مغلق حالياً';
  
  // Group by time ranges
  const timeGroups = new Map<string, string[]>();
  openDays.forEach(day => {
    const timeRange = `${day.openTime} - ${day.closeTime}`;
    if (!timeGroups.has(timeRange)) {
      timeGroups.set(timeRange, []);
    }
    timeGroups.get(timeRange)!.push(day.day);
  });
  
  // Format output
  const parts: string[] = [];
  timeGroups.forEach((days, time) => {
    parts.push(`${days.join('، ')}: ${time}`);
  });
  
  return parts.join(' | ');
}
