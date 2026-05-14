// MobileContactBar Component - Sticky bottom contact bar for mobile

import React from 'react';
import { motion } from 'framer-motion';
import type { RestaurantProfile, ContactInfo } from '@/types/showcase';
import { prefersReducedMotion } from '@/lib/utils/rtl';

interface MobileContactBarProps {
  profile?: RestaurantProfile;
  contact?: ContactInfo;
  currentLang?: 'ar' | 'en';
}

export const MobileContactBar: React.FC<MobileContactBarProps> = ({
  profile,
  contact,
  currentLang = 'ar',
}) => {
  const reducedMotion = prefersReducedMotion();
  
  const phone = contact?.phone || profile?.phone;
  const whatsapp = contact?.whatsappNumber || profile?.whatsappNumber;

  // Only show on mobile (hidden on md and up)
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      role="navigation"
      aria-label={currentLang === 'ar' ? 'أدوات التواصل السريع' : 'Quick contact tools'}
    >
      {/* Backdrop blur */}
      <div className="absolute inset-0 bg-[var(--color-porcelain)]/95 backdrop-blur-md border-t border-gray-200" />
      
      {/* Content */}
      <div className="relative p-3 safe-area-inset-bottom">
        <div className="flex gap-2">
          {/* Call Now - Primary */}
          {phone && (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-[var(--color-champagne)] text-[var(--color-charcoal)] rounded-full font-medium min-h-[48px] shadow-lg hover:bg-[var(--color-champagne-light)] transition-colors"
              aria-label={currentLang === 'ar' ? 'اتصل الآن' : 'Call now'}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>{currentLang === 'ar' ? 'اتصل' : 'Call'}</span>
            </a>
          )}

          {/* WhatsApp - Secondary */}
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/[^\d+]/g, '').replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-[var(--color-charcoal)] text-white rounded-full font-medium min-h-[48px] shadow-lg hover:bg-opacity-90 transition-colors"
              aria-label={currentLang === 'ar' ? 'واتساب' : 'WhatsApp'}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.313-11.202c-.216-.38-.538-.705-.937-.953-.401-.248-.857-.424-1.336-.517-.479-.093-.967-.113-1.433-.058-.466.055-.914.184-1.324.381-.41.197-.784.46-1.104.778-.32.318-.59.688-.796 1.092-.206.404-.344.841-.407 1.291-.063.45-.049.907.042 1.351.091.444.257.868.491 1.253.234.385.532.726.882 1.007.35.281.746.501 1.171.651.425.15.873.227 1.325.227.452 0 .9-.077 1.325-.227.425-.15.821-.37 1.171-.651.35-.281.648-.622.882-1.007.234-.385.4-.809.491-1.253.091-.444.105-.901.042-1.351-.063-.45-.201-.887-.407-1.291-.206-.404-.476-.774-.796-1.092z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          )}

          {/* Menu Link */}
          <a
            href="#menu"
            className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-[var(--color-champagne)] text-[var(--color-champagne)] rounded-full font-medium min-h-[48px] hover:bg-[var(--color-champagne)] hover:text-white transition-colors"
            aria-label={currentLang === 'ar' ? 'استكشف القائمة' : 'Explore menu'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span>{currentLang === 'ar' ? 'القائمة' : 'Menu'}</span>
          </a>

          {/* Branches Link */}
          <a
            href="#branches"
            className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 text-gray-700 rounded-full font-medium min-h-[48px] hover:border-[var(--color-champagne)] hover:text-[var(--color-champagne)] transition-colors"
            aria-label={currentLang === 'ar' ? 'زر الفروع' : 'Visit branches'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{currentLang === 'ar' ? 'الفروع' : 'Branches'}</span>
          </a>
        </div>
      </div>

      {/* Safe area padding for iOS */}
      <div className="safe-area-inset-bottom" />
    </motion.div>
  );
};
