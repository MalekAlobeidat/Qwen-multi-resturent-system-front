// PageShell Component - RTL-aware layout wrapper with navigation

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getDirection } from '@/lib/utils/rtl';
import type { RestaurantProfile } from '@/types/showcase';

interface PageShellProps {
  children: React.ReactNode;
  profile?: RestaurantProfile;
  currentLang?: 'ar' | 'en';
  onLanguageToggle?: (lang: 'ar' | 'en') => void;
}

export const PageShell: React.FC<PageShellProps> = ({
  children,
  profile,
  currentLang = 'ar',
  onLanguageToggle,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const direction = getDirection(currentLang);

  // Handle scroll for navigation background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update document direction and lang
  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = currentLang;
  }, [direction, currentLang]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: direction === 'rtl' ? '100%' : '-100%' },
    open: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-[var(--color-porcelain)] text-[var(--color-charcoal)]">
      {/* Navigation */}
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navVariants}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[var(--color-porcelain)]/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
        dir={direction}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              {profile?.logoUrl ? (
                <img
                  src={profile.logoUrl}
                  alt={profile.localizedName}
                  className="h-8 md:h-10 w-auto"
                />
              ) : (
                <span className={`text-xl md:text-2xl font-semibold ${currentLang === 'en' ? 'en-text' : ''}`}>
                  {profile?.localizedName || 'مطعم فاخر'}
                </span>
              )}
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#menu" className="text-sm hover:text-[var(--color-champagne)] transition-colors">
                {currentLang === 'ar' ? 'القائمة' : 'Menu'}
              </a>
              <a href="#branches" className="text-sm hover:text-[var(--color-champagne)] transition-colors">
                {currentLang === 'ar' ? 'الفروع' : 'Branches'}
              </a>
              <a href="#gallery" className="text-sm hover:text-[var(--color-champagne)] transition-colors">
                {currentLang === 'ar' ? 'المعرض' : 'Gallery'}
              </a>
              <a href="#contact" className="text-sm hover:text-[var(--color-champagne)] transition-colors">
                {currentLang === 'ar' ? 'اتصل بنا' : 'Contact'}
              </a>
              
              {/* Language Toggle */}
              <button
                onClick={() => onLanguageToggle?.(currentLang === 'ar' ? 'en' : 'ar')}
                className="text-sm px-3 py-1 border border-[var(--color-champagne)] rounded-full hover:bg-[var(--color-champagne)] hover:text-white transition-all"
                aria-label={currentLang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
              >
                {currentLang === 'ar' ? 'EN' : 'عربي'}
              </button>

              {/* Call Now CTA */}
              {profile?.phone && (
                <a
                  href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                  className="text-sm px-4 py-2 bg-[var(--color-charcoal)] text-[var(--color-porcelain)] rounded-full hover:bg-[var(--color-champagne)] transition-colors"
                >
                  {currentLang === 'ar' ? 'اتصل الآن' : 'Call Now'}
                </a>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="md:hidden p-2"
              aria-label={currentLang === 'ar' ? 'القائمة' : 'Menu'}
              aria-expanded={isMobileNavOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileNavOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileNavOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            
            {/* Drawer */}
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileMenuVariants}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-[var(--color-porcelain)] z-50 md:hidden shadow-xl"
              dir={direction}
            >
              <div className="p-6 pt-20 flex flex-col gap-6">
                <a
                  href="#menu"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="text-lg hover:text-[var(--color-champagne)] transition-colors"
                >
                  {currentLang === 'ar' ? 'القائمة' : 'Menu'}
                </a>
                <a
                  href="#branches"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="text-lg hover:text-[var(--color-champagne)] transition-colors"
                >
                  {currentLang === 'ar' ? 'الفروع' : 'Branches'}
                </a>
                <a
                  href="#gallery"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="text-lg hover:text-[var(--color-champagne)] transition-colors"
                >
                  {currentLang === 'ar' ? 'المعرض' : 'Gallery'}
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="text-lg hover:text-[var(--color-champagne)] transition-colors"
                >
                  {currentLang === 'ar' ? 'اتصل بنا' : 'Contact'}
                </a>
                
                <hr className="border-[var(--color-champagne)]/20" />
                
                {/* Language Toggle */}
                <button
                  onClick={() => {
                    onLanguageToggle?.(currentLang === 'ar' ? 'en' : 'ar');
                    setIsMobileNavOpen(false);
                  }}
                  className="text-lg px-4 py-2 border border-[var(--color-champagne)] rounded-full hover:bg-[var(--color-champagne)] hover:text-white transition-all text-center"
                >
                  {currentLang === 'ar' ? 'English' : 'العربية'}
                </button>

                {/* Call Now CTA */}
                {profile?.phone && (
                  <a
                    href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                    onClick={() => setIsMobileNavOpen(false)}
                    className="text-lg px-4 py-3 bg-[var(--color-charcoal)] text-[var(--color-porcelain)] rounded-full hover:bg-[var(--color-champagne)] transition-colors text-center"
                  >
                    {currentLang === 'ar' ? 'اتصل الآن' : 'Call Now'}
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main dir={direction} className="pt-16 md:pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[var(--color-charcoal)] text-[var(--color-porcelain)] py-12 mt-20" dir={direction}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <h3 className={`text-xl font-semibold mb-4 ${currentLang === 'en' ? 'en-text' : ''}`}>
                {profile?.localizedName || 'مطعم فاخر'}
              </h3>
              <p className="text-sm opacity-80 leading-relaxed">
                {currentLang === 'ar'
                  ? 'تجربة طعام راقية تجمع بين الأصالة والحداثة'
                  : 'An elegant dining experience blending tradition with modernity'}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">
                {currentLang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              </h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#menu" className="hover:text-[var(--color-champagne)] transition-colors">{currentLang === 'ar' ? 'القائمة' : 'Menu'}</a></li>
                <li><a href="#branches" className="hover:text-[var(--color-champagne)] transition-colors">{currentLang === 'ar' ? 'الفروع' : 'Branches'}</a></li>
                <li><a href="#offers" className="hover:text-[var(--color-champagne)] transition-colors">{currentLang === 'ar' ? 'العروض' : 'Offers'}</a></li>
                <li><a href="#contact" className="hover:text-[var(--color-champagne)] transition-colors">{currentLang === 'ar' ? 'اتصل بنا' : 'Contact'}</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">
                {currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </h4>
              {profile?.phone && (
                <a href={`tel:${profile.phone}`} className="block text-sm hover:text-[var(--color-champagne)] transition-colors mb-2">
                  {profile.phone}
                </a>
              )}
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className="block text-sm hover:text-[var(--color-champagne)] transition-colors mb-2">
                  {profile.email}
                </a>
              )}
              {profile?.whatsappNumber && (
                <a
                  href={`https://wa.me/${profile.whatsappNumber.replace(/[^\d+]/g, '').replace('+', '')}`}
                  className="block text-sm hover:text-[var(--color-champagne)] transition-colors"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm opacity-60">
            <p>&copy; {new Date().getFullYear()} {profile?.localizedName || 'مطعم فاخر'}. {currentLang === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
