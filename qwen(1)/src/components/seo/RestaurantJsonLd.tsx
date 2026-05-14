// RestaurantJsonLd Component - Structured data for SEO

import React from 'react';
import type { RestaurantProfile, Branch } from '@/types/showcase';

interface RestaurantJsonLdProps {
  profile: RestaurantProfile;
  branches?: Branch[];
}

export const RestaurantJsonLd: React.FC<RestaurantJsonLdProps> = ({ profile, branches = [] }) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: profile.localizedName,
    description: profile.localizedDescription,
    url: typeof window !== 'undefined' ? window.location.origin : '',
    logo: profile.logoUrl,
    image: profile.heroImageUrl,
    telephone: profile.phone,
    servesCuisine: 'Fine Dining',
    priceRange: '$$$$',
    address: branches.length > 0 ? {
      '@type': 'PostalAddress',
      streetAddress: branches[0].localizedAddress,
      addressCountry: 'SA',
    } : undefined,
    geo: branches.length > 0 && branches[0].latitude && branches[0].longitude ? {
      '@type': 'GeoCoordinates',
      latitude: branches[0].latitude,
      longitude: branches[0].longitude,
    } : undefined,
    openingHoursSpecification: branches.length > 0 ? branches[0].openingHours
      .filter(h => h.isOpen)
      .map(h => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.day,
        opens: h.openTime,
        closes: h.closeTime,
      })) : undefined,
    sameAs: profile.socialLinks ? [
      profile.socialLinks.instagram,
      profile.socialLinks.twitter,
      profile.socialLinks.facebook,
      profile.socialLinks.tiktok,
      profile.socialLinks.snapchat,
    ].filter(Boolean) : undefined,
    servesBeer: true,
    hasMenu: typeof window !== 'undefined' ? `${window.location.origin}/menu` : '/menu',
    acceptsReservations: true,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

// FAQ JsonLd for FAQ section
interface FAQJsonLdProps {
  faqs: Array<{ question: string; answer: string }>;
}

export const FAQJsonLd: React.FC<FAQJsonLdProps> = ({ faqs }) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};
