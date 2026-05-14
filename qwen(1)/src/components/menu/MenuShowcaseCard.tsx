// MenuShowcaseCard Component - Editorial dish card for browse-only menu

import React from 'react';
import { motion } from 'framer-motion';
import type { DishViewModel } from '@/types/showcase';
import { prefersReducedMotion } from '@/lib/utils/rtl';

interface MenuShowcaseCardProps {
  dish: DishViewModel;
  currentLang?: 'ar' | 'en';
  onTap?: (dish: DishViewModel) => void;
}

export const MenuShowcaseCard: React.FC<MenuShowcaseCardProps> = ({
  dish,
  currentLang = 'ar',
  onTap,
}) => {
  const reducedMotion = prefersReducedMotion();
  const isAvailable = dish.menuStatus !== 'unavailable';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: reducedMotion ? 0.01 : 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="group cursor-pointer"
      onClick={() => onTap?.(dish)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onTap?.(dish)}
      aria-label={dish.name}
    >
      <div className="relative overflow-hidden rounded-[6px] bg-white shadow-sm">
        {/* Image Container */}
        <div className="aspect-[4/3] overflow-hidden bg-[var(--color-charcoal)]/5">
          {dish.imageUrl ? (
            <img
              src={dish.imageUrl}
              alt={dish.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[var(--color-champagne)]/30">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          
          {/* Overlay on Hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>

        {/* Status Badge */}
        {dish.isPopular && (
          <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3">
            <span className="px-2 py-1 text-xs bg-[var(--color-champagne)] text-[var(--color-charcoal)] rounded-full font-medium">
              {currentLang === 'ar' ? 'الأكثر طلباً' : 'Popular'}
            </span>
          </div>
        )}
        
        {dish.isFeatured && (
          <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3">
            <span className="px-2 py-1 text-xs bg-[var(--color-charcoal)] text-[var(--color-porcelain)] rounded-full font-medium">
              {currentLang === 'ar' ? 'مميز' : 'Featured'}
            </span>
          </div>
        )}

        {!isAvailable && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="px-3 py-1 text-sm bg-[var(--color-charcoal)] text-white rounded-full">
              {currentLang === 'ar' ? 'غير متاح' : 'Unavailable'}
            </span>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          {/* Name */}
          <h3 
            className={`text-base font-semibold mb-2 ${currentLang === 'en' ? 'en-text' : ''}`}
            style={{ fontFamily: currentLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-english)' }}
          >
            {dish.name}
          </h3>

          {/* Description */}
          {dish.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
              {dish.description}
            </p>
          )}

          {/* Footer Row */}
          <div className="flex items-center justify-between">
            {/* Price */}
            {dish.priceLabel && (
              <span className="text-sm font-medium text-[var(--color-champagne)]">
                {dish.priceLabel}
              </span>
            )}

            {/* Dietary Tags */}
            {dish.dietaryTags && dish.dietaryTags.length > 0 && (
              <div className="flex gap-1 flex-wrap justify-end">
                {dish.dietaryTags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

// Loading Skeleton
export const MenuShowcaseCardSkeleton: React.FC = () => (
  <div className="animate-pulse">
    <div className="aspect-[4/3] bg-gray-200 rounded-[6px]" />
    <div className="mt-4 space-y-2">
      <div className="h-5 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-full" />
      <div className="h-4 bg-gray-200 rounded w-2/3" />
    </div>
  </div>
);
