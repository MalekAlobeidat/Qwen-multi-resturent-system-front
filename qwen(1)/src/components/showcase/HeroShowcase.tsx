// HeroShowcase Component - Full-bleed editorial hero with Arabic-first content

import React from 'react';
import { motion } from 'framer-motion';
import type { RestaurantProfile } from '@/types/showcase';
import { prefersReducedMotion } from '@/lib/utils/rtl';

interface HeroShowcaseProps {
  profile: RestaurantProfile;
  currentLang?: 'ar' | 'en';
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  profile,
  currentLang = 'ar',
}) => {
  const reducedMotion = prefersReducedMotion();

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0.01 : 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: reducedMotion ? 0.01 : 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden" aria-label={currentLang === 'ar' ? 'المقدمة' : 'Hero'}>
      {/* Background Image/Video */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={imageVariants}
        className="absolute inset-0"
      >
        {profile.heroVideoUrl && !reducedMotion ? (
          <video
            src={profile.heroVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={profile.heroImageUrl}
          />
        ) : (
          <img
            src={profile.heroImageUrl || 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80'}
            alt={currentLang === 'ar' ? 'غرفة الطعام الرئيسية' : 'Main dining room'}
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        )}
        
        {/* Overlay Gradient for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/50" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow Text */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-sm md:text-base text-[var(--color-champagne)] uppercase tracking-widest mb-4 md:mb-6"
            style={{ fontFamily: currentLang === 'en' ? 'var(--font-english)' : 'inherit' }}
          >
            {currentLang === 'ar' ? 'تجربة طعام استثنائية' : 'An Exceptional Dining Experience'}
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={textVariants}
            transition={{ delay: reducedMotion ? 0 : 0.15 }}
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-porcelain)] mb-4 md:mb-6 leading-tight ${
              currentLang === 'en' ? 'en-text' : ''
            }`}
            style={{ 
              fontFamily: currentLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-english)',
              lineHeight: currentLang === 'ar' ? '1.6' : '1.3',
            }}
          >
            {profile.localizedName || (currentLang === 'ar' ? 'مطعم فاخر' : 'Luxury Restaurant')}
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={textVariants}
            transition={{ delay: reducedMotion ? 0 : 0.3 }}
            className="text-base md:text-lg text-white/90 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed"
            style={{ fontFamily: currentLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-english)' }}
          >
            {profile.localizedDescription || 
              (currentLang === 'ar'
                ? 'حيث يلتقي الذوق الرفيع بالأصالة في أجواء ساحرة من الفخامة والهدوء'
                : 'Where refined taste meets authenticity in an atmosphere of elegant tranquility')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={textVariants}
            transition={{ delay: reducedMotion ? 0 : 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* Primary CTA - Call Now */}
            {profile.phone && (
              <a
                href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                className="group inline-flex items-center gap-2 px-8 py-3 md:py-4 bg-[var(--color-champagne)] text-[var(--color-charcoal)] rounded-full hover:bg-[var(--color-champagne-light)] transition-all duration-300 text-sm md:text-base font-medium min-h-[44px]"
                aria-label={currentLang === 'ar' ? 'اتصل الآن للحجز' : 'Call now to reserve'}
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {currentLang === 'ar' ? 'اتصل الآن' : 'Call Now'}
              </a>
            )}

            {/* Secondary CTA - WhatsApp */}
            {profile.whatsappNumber && (
              <a
                href={`https://wa.me/${profile.whatsappNumber.replace(/[^\d+]/g, '').replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-8 py-3 md:py-4 border-2 border-[var(--color-porcelain)] text-[var(--color-porcelain)] rounded-full hover:bg-[var(--color-porcelain)] hover:text-[var(--color-charcoal)] transition-all duration-300 text-sm md:text-base font-medium min-h-[44px]"
                aria-label={currentLang === 'ar' ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.313-11.202c-.216-.38-.538-.705-.937-.953-.401-.248-.857-.424-1.336-.517-.479-.093-.967-.113-1.433-.058-.466.055-.914.184-1.324.381-.41.197-.784.46-1.104.778-.32.318-.59.688-.796 1.092-.206.404-.344.841-.407 1.291-.063.45-.049.907.042 1.351.091.444.257.868.491 1.253.234.385.532.726.882 1.007.35.281.746.501 1.171.651.425.15.873.227 1.325.227.452 0 .9-.077 1.325-.227.425-.15.821-.37 1.171-.651.35-.281.648-.622.882-1.007.234-.385.4-.809.491-1.253.091-.444.105-.901.042-1.351-.063-.45-.201-.887-.407-1.291-.206-.404-.476-.774-.796-1.092z"/>
                </svg>
                {currentLang === 'ar' ? 'واتساب' : 'WhatsApp'}
              </a>
            )}

            {/* Tertiary CTA - Explore Menu */}
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 px-8 py-3 md:py-4 text-[var(--color-porcelain)] hover:text-[var(--color-champagne)] transition-colors text-sm md:text-base font-medium min-h-[44px]"
              aria-label={currentLang === 'ar' ? 'استكشف القائمة' : 'Explore menu'}
            >
              <span className="relative">
                {currentLang === 'ar' ? 'استكشف القائمة' : 'Explore Menu'}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-[var(--color-champagne)] group-hover:w-full transition-all duration-300" />
              </span>
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-[-4px] rtl:group-hover:translate-x-[4px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {!reducedMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ opacity: [1, 0, 1], y: [0, 8, 16] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: [0.25, 0.1, 0.25, 1] }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};
