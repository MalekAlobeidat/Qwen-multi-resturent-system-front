// ContactActions Component - Primary contact CTAs section

import React from 'react';
import { motion } from 'framer-motion';
import type { ContactInfo, RestaurantProfile } from '@/types/showcase';
import { prefersReducedMotion } from '@/lib/utils/rtl';

interface ContactActionsProps {
  profile?: RestaurantProfile;
  contact?: ContactInfo;
  currentLang?: 'ar' | 'en';
}

export const ContactActions: React.FC<ContactActionsProps> = ({
  profile,
  contact,
  currentLang = 'ar',
}) => {
  const reducedMotion = prefersReducedMotion();
  
  const phone = contact?.phone || profile?.phone;
  const whatsapp = contact?.whatsappNumber || profile?.whatsappNumber;
  const email = contact?.email || profile?.email;
  const address = contact?.address;
  const mapUrl = contact?.mapUrl;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, duration: reducedMotion ? 0.01 : 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[var(--color-charcoal)] text-[var(--color-porcelain)]" aria-label={currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center"
        >
          {/* Section Header */}
          <motion.h2 variants={itemVariants} className={`text-3xl md:text-4xl font-bold mb-4 ${currentLang === 'en' ? 'en-text' : ''}`}>
            {currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            {currentLang === 'ar'
              ? 'يسعدنا خدمتكم للاستفسارات والحجوزات الخاصة'
              : 'We are pleased to assist you with inquiries and private bookings'}
          </motion.p>

          {/* Primary Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {/* Call Now */}
            {phone && (
              <a
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-champagne)] text-[var(--color-charcoal)] rounded-full hover:bg-[var(--color-champagne-light)] transition-all duration-300 text-base font-medium min-h-[48px]"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{currentLang === 'ar' ? 'اتصل الآن' : 'Call Now'}</span>
                <span className="text-sm opacity-70">{phone}</span>
              </a>
            )}

            {/* WhatsApp */}
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp.replace(/[^\d+]/g, '').replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-[var(--color-porcelain)] text-[var(--color-porcelain)] rounded-full hover:bg-[var(--color-porcelain)] hover:text-[var(--color-charcoal)] transition-all duration-300 text-base font-medium min-h-[48px]"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.313-11.202c-.216-.38-.538-.705-.937-.953-.401-.248-.857-.424-1.336-.517-.479-.093-.967-.113-1.433-.058-.466.055-.914.184-1.324.381-.41.197-.784.46-1.104.778-.32.318-.59.688-.796 1.092-.206.404-.344.841-.407 1.291-.063.45-.049.907.042 1.351.091.444.257.868.491 1.253.234.385.532.726.882 1.007.35.281.746.501 1.171.651.425.15.873.227 1.325.227.452 0 .9-.077 1.325-.227.425-.15.821-.37 1.171-.651.35-.281.648-.622.882-1.007.234-.385.4-.809.491-1.253.091-.444.105-.901.042-1.351-.063-.45-.201-.887-.407-1.291-.206-.404-.476-.774-.796-1.092z"/>
                </svg>
                <span>{currentLang === 'ar' ? 'واتساب' : 'WhatsApp Us'}</span>
              </a>
            )}
          </motion.div>

          {/* Secondary Info Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {/* Email */}
            {email && (
              <motion.div variants={itemVariants} className="p-6 bg-white/5 rounded-[6px]">
                <div className="w-10 h-10 mb-4 text-[var(--color-champagne)]">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${currentLang === 'en' ? 'en-text' : ''}`}>
                  {currentLang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                </h3>
                <a href={`mailto:${email}`} className="text-white/70 hover:text-[var(--color-champagne)] transition-colors">
                  {email}
                </a>
              </motion.div>
            )}

            {/* Address / Visit */}
            {address && (
              <motion.div variants={itemVariants} className="p-6 bg-white/5 rounded-[6px]">
                <div className="w-10 h-10 mb-4 text-[var(--color-champagne)]">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${currentLang === 'en' ? 'en-text' : ''}`}>
                  {currentLang === 'ar' ? 'العنوان' : 'Address'}
                </h3>
                <p className="text-white/70 mb-3">{address}</p>
                {mapUrl && (
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[var(--color-champagne)] hover:underline"
                  >
                    {currentLang === 'ar' ? 'عرض على الخريطة' : 'View on Map'}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </motion.div>
            )}

            {/* Response Time */}
            <motion.div variants={itemVariants} className="p-6 bg-white/5 rounded-[6px]">
              <div className="w-10 h-10 mb-4 text-[var(--color-champagne)]">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className={`text-lg font-semibold mb-2 ${currentLang === 'en' ? 'en-text' : ''}`}>
                {currentLang === 'ar' ? 'وقت الاستجابة' : 'Response Time'}
              </h3>
              <p className="text-white/70">
                {currentLang === 'ar'
                  ? 'نرد خلال ساعات العمل الرسمية'
                  : 'We respond during official business hours'}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
