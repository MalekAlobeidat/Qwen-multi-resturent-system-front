// View Model Transformers - Convert API responses to UI-ready view models

import type {
  RestaurantProfile,
  Branch,
  Category,
  Dish,
  BuffetEvent,
  Offer,
  GalleryMedia,
  ContactInfo,
  BranchViewModel,
  DishViewModel,
  CategoryViewModel,
  BuffetEventViewModel,
  OfferViewModel,
  GalleryMediaViewModel,
  RestaurantViewModel,
} from '@/types/showcase';
import {
  formatPhoneHref,
  formatWhatsAppHref,
  formatMapHref,
  formatOpeningHours,
} from '@/lib/api/public-showcase';

/**
 * Transform Branch API object to BranchViewModel
 */
export function transformBranchToViewModel(branch: Branch): BranchViewModel {
  return {
    id: branch.id,
    name: branch.localizedName,
    address: branch.localizedAddress,
    phoneHref: formatPhoneHref(branch.phone),
    whatsappHref: formatWhatsAppHref(branch.whatsappNumber),
    mapHref: formatMapHref(branch.latitude, branch.longitude, branch.localizedAddress),
    openingHoursFormatted: formatOpeningHours(branch.openingHours),
    imageUrl: branch.imageUrl,
    isMainBranch: branch.isMainBranch,
  };
}

/**
 * Transform Dish API object to DishViewModel
 */
export function transformDishToViewModel(dish: Dish): DishViewModel {
  return {
    id: dish.id,
    name: dish.localizedName,
    description: dish.localizedDescription,
    priceLabel: dish.priceLabel || (dish.price ? `${dish.price}` : undefined),
    imageUrl: dish.imageUrl,
    categorySlug: dish.categorySlug,
    dietaryTags: dish.dietaryTags,
    isFeatured: dish.isFeatured,
    isPopular: dish.isPopular,
    menuStatus: dish.menuStatus,
  };
}

/**
 * Transform Category API object to CategoryViewModel
 */
export function transformCategoryToViewModel(category: Category): CategoryViewModel {
  return {
    slug: category.slug,
    name: category.localizedName,
    description: category.localizedDescription,
    imageUrl: category.imageUrl,
    dishCount: category.dishCount,
  };
}

/**
 * Transform BuffetEvent API object to BuffetEventViewModel
 */
export function transformBuffetEventToViewModel(event: BuffetEvent): BuffetEventViewModel {
  // Format time range
  const timeRange = `${event.startTime} - ${event.endTime}`;
  
  // Format days of week
  const days = event.daysOfWeek.join('، ');
  
  // Format price label
  let priceLabel: string | undefined;
  if (event.price && event.currency) {
    priceLabel = `${event.price} ${event.currency}`;
  } else if (event.priceLabel) {
    priceLabel = event.priceLabel;
  }
  
  return {
    name: event.localizedName,
    description: event.localizedDescription,
    branchName: event.branchName,
    timeRange,
    days,
    priceLabel,
    imageUrl: event.imageUrl,
    items: event.items,
  };
}

/**
 * Transform Offer API object to OfferViewModel
 */
export function transformOfferToViewModel(offer: Offer): OfferViewModel {
  // Format discount label
  let discountLabel: string | undefined;
  if (offer.discountValue) {
    if (offer.discountType === 'percentage') {
      discountLabel = `%${offer.discountValue}`;
    } else {
      discountLabel = offer.discountValue.toString();
    }
  }
  
  return {
    name: offer.localizedName,
    description: offer.localizedDescription,
    validUntil: offer.endDate,
    discountLabel,
    imageUrl: offer.imageUrl,
    terms: offer.terms,
  };
}

/**
 * Transform GalleryMedia API object to GalleryMediaViewModel
 */
export function transformGalleryMediaToViewModel(media: GalleryMedia): GalleryMediaViewModel {
  return {
    type: media.type,
    url: media.url,
    thumbnailUrl: media.thumbnailUrl,
    altText: media.altText,
    caption: media.caption,
    category: media.category,
  };
}

/**
 * Transform ContactInfo API object (passthrough with formatting)
 */
export function transformContactInfoToViewModel(contact: ContactInfo): ContactInfo {
  return {
    phone: contact.phone,
    whatsappNumber: contact.whatsappNumber,
    email: contact.email,
    address: contact.address,
    mapUrl: contact.mapUrl,
    socialLinks: contact.socialLinks,
  };
}

/**
 * Build complete RestaurantViewModel from all API data
 */
export function buildRestaurantViewModel(
  profile: RestaurantProfile,
  branches: Branch[],
  categories: Category[],
  featuredDishes: Dish[],
  buffetEvents: BuffetEvent[],
  offers: Offer[],
  gallery: GalleryMedia[],
  contact: ContactInfo
): RestaurantViewModel {
  return {
    profile,
    branches: branches.map(transformBranchToViewModel),
    categories: categories.map(transformCategoryToViewModel),
    featuredDishes: featuredDishes.map(transformDishToViewModel),
    buffetEvents: buffetEvents.map(transformBuffetEventToViewModel),
    offers: offers.map(transformOfferToViewModel),
    gallery: gallery.map(transformGalleryMediaToViewModel),
    contact: transformContactInfoToViewModel(contact),
  };
}

/**
 * Build minimal RestaurantViewModel for loading states
 */
export function createLoadingViewModel(): RestaurantViewModel {
  return {
    profile: {
      id: '',
      slug: '',
      localizedName: '',
      localizedDescription: '',
    },
    branches: [],
    categories: [],
    featuredDishes: [],
    buffetEvents: [],
    offers: [],
    gallery: [],
    contact: {},
  };
}

/**
 * Build empty RestaurantViewModel for error/empty states
 */
export function createEmptyViewModel(slug: string): RestaurantViewModel {
  return {
    profile: {
      id: '',
      slug,
      localizedName: 'غير متوفر',
      localizedDescription: 'عذراً، المعلومات غير متوفرة حالياً',
    },
    branches: [],
    categories: [],
    featuredDishes: [],
    buffetEvents: [],
    offers: [],
    gallery: [],
    contact: {},
  };
}
