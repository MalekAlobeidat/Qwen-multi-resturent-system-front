// BranchContactCard Component - Branch card with contact actions

import React from 'react';
import { motion } from 'framer-motion';
import type { BranchViewModel } from '@/types/showcase';
import { prefersReducedMotion } from '@/lib/utils/rtl';

interface BranchContactCardProps {
  branch: BranchViewModel;
  currentLang?: 'ar' | 'en';
}

export const BranchContactCard: React.FC<BranchContactCardProps> = ({
  branch,
  currentLang = 'ar',
}) => {
  const reducedMotion = prefersReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: reducedMotion ? 0.01 : 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-white rounded-[6px] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Image */}
      {branch.imageUrl && (
        <div className="aspect-[16/9] overflow-hidden bg-[var(--color-charcoal)]/5">
          <img
            src={branch.imageUrl}
            alt={branch.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 
              className={`text-lg font-semibold ${currentLang === 'en' ? 'en-text' : ''}`}
              style={{ fontFamily: currentLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-english)' }}
            >
              {branch.name}
            </h3>
            {branch.isMainBranch && (
              <span className="text-xs text-[var(--color-champagne)] font-medium">
                {currentLang === 'ar' ? 'الفرع الرئيسي' : 'Main Branch'}
              </span>
            )}
          </div>
        </div>

        {/* Address */}
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          {branch.address}
        </p>

        {/* Opening Hours */}
        {branch.openingHoursFormatted && (
          <div className="mb-4 pb-4 border-b border-gray-100">
            <p className="text-xs text-gray-500 mb-1">
              {currentLang === 'ar' ? 'ساعات العمل' : 'Opening Hours'}
            </p>
            <p className="text-sm font-medium">{branch.openingHoursFormatted}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2">
          {/* Call */}
          <a
            href={branch.phoneHref}
            className="flex flex-col items-center justify-center gap-1 p-2 text-xs bg-[var(--color-charcoal)] text-white rounded-[6px] hover:bg-[var(--color-champagne)] transition-colors min-h-[44px]"
            aria-label={currentLang === 'ar' ? 'اتصل بالفرع' : 'Call branch'}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {currentLang === 'ar' ? 'اتصل' : 'Call'}
          </a>

          {/* WhatsApp */}
          <a
            href={branch.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 p-2 text-xs border border-[var(--color-champagne)] text-[var(--color-champagne)] rounded-[6px] hover:bg-[var(--color-champagne)] hover:text-white transition-colors min-h-[44px]"
            aria-label={currentLang === 'ar' ? 'تواصل عبر واتساب' : 'WhatsApp'}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.313-11.202c-.216-.38-.538-.705-.937-.953-.401-.248-.857-.424-1.336-.517-.479-.093-.967-.113-1.433-.058-.466.055-.914.184-1.324.381-.41.197-.784.46-1.104.778-.32.318-.59.688-.796 1.092-.206.404-.344.841-.407 1.291-.063.45-.049.907.042 1.351.091.444.257.868.491 1.253.234.385.532.726.882 1.007.35.281.746.501 1.171.651.425.15.873.227 1.325.227.452 0 .9-.077 1.325-.227.425-.15.821-.37 1.171-.651.35-.281.648-.622.882-1.007.234-.385.4-.809.491-1.253.091-.444.105-.901.042-1.351-.063-.45-.201-.887-.407-1.291-.206-.404-.476-.774-.796-1.092z"/>
            </svg>
            WhatsApp
          </a>

          {/* Map */}
          <a
            href={branch.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 p-2 text-xs border border-gray-300 text-gray-700 rounded-[6px] hover:border-[var(--color-champagne)] hover:text-[var(--color-champagne)] transition-colors min-h-[44px]"
            aria-label={currentLang === 'ar' ? 'عرض الخريطة' : 'View map'}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {currentLang === 'ar' ? 'الخريطة' : 'Map'}
          </a>
        </div>

        {/* Visit CTA */}
        <a
          href={branch.mapHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block w-full text-center py-2.5 text-sm bg-[var(--color-porcelain)] text-[var(--color-charcoal)] rounded-full hover:bg-[var(--color-champagne)] transition-colors font-medium"
        >
          {currentLang === 'ar' ? 'زر الفرع' : 'Visit Our Branch'}
        </a>
      </div>
    </motion.article>
  );
};

// Loading Skeleton
export const BranchContactCardSkeleton: React.FC = () => (
  <div className="animate-pulse bg-white rounded-[6px] overflow-hidden">
    <div className="aspect-[16/9] bg-gray-200" />
    <div className="p-5 space-y-3">
      <div className="h-5 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-full" />
      <div className="h-4 bg-gray-200 rounded w-2/3" />
      <div className="grid grid-cols-3 gap-2 pt-3">
        <div className="h-10 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
      </div>
    </div>
  </div>
);
