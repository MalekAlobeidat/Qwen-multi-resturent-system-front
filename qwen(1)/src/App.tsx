// Main App Component - Luxury Fine Dining Restaurant Landing Page

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PageShell } from '@/components/layout/PageShell';
import { HeroShowcase } from '@/components/showcase/HeroShowcase';
import { MenuShowcaseCard } from '@/components/menu/MenuShowcaseCard';
import { BranchContactCard } from '@/components/branches/BranchContactCard';
import { ContactActions } from '@/components/contact/ContactActions';
import { MobileContactBar } from '@/components/contact/MobileContactBar';
import { RestaurantJsonLd } from '@/components/seo/RestaurantJsonLd';
import type { RestaurantViewModel, DishViewModel, BranchViewModel } from '@/types/showcase';
import { buildRestaurantViewModel } from '@/lib/view-models/showcase';

// Mock data for demonstration (will be replaced by API calls)
const mockProfile = {
  id: '1',
  slug: 'luxury-fine-dining',
  localizedName: 'مطعم النخبة الفاخر',
  localizedDescription: 'حيث يلتقي الذوق الرفيع بالأصالة في أجواء ساحرة من الفخامة والهدوء',
  logoUrl: undefined,
  heroImageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80',
  phone: '+966112345678',
  whatsappNumber: '+966501234567',
  email: 'info@luxuryrestaurant.com',
};

const mockBranches: BranchViewModel[] = [
  {
    id: '1',
    name: 'فرع الرياض',
    address: 'طريق الملك فهد، حي العليا، الرياض',
    phoneHref: 'tel:+966112345678',
    whatsappHref: 'https://wa.me/966501234567',
    mapHref: 'https://www.google.com/maps?q=24.7136,46.6753',
    openingHoursFormatted: 'السبت - الخميس: 1:00 م - 12:00 ص | الجمعة: 2:00 م - 1:00 ص',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    isMainBranch: true,
  },
];

const mockDishes: DishViewModel[] = [
  {
    id: '1',
    name: 'واغيو ستيك',
    description: 'قطعة فاخرة من لحم الواغيو الياباني مشوية على الطريقة التقليدية',
    priceLabel: '450 ر.س',
    imageUrl: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=600&q=80',
    categorySlug: 'main-courses',
    isFeatured: true,
    menuStatus: 'available',
  },
  {
    id: '2',
    name: 'سمك السلمون المشوي',
    description: 'سلمون نرويجي طازج مع خضروات موسمية وصوص الليمون',
    priceLabel: '180 ر.س',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=600&q=80',
    categorySlug: 'main-courses',
    dietaryTags: ['صحي'],
    menuStatus: 'available',
  },
  {
    id: '3',
    name: 'باستا الترافل',
    description: 'باستا طازجة مع كريمة الترافل الأسود وجبن البارميزان',
    priceLabel: '220 ر.س',
    imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80',
    categorySlug: 'pasta',
    isPopular: true,
    menuStatus: 'available',
  },
  {
    id: '4',
    name: 'تشيز كيك كلاسيك',
    description: 'تشيز كيك نيويوركي تقليدي مع صوص الفراولة',
    priceLabel: '65 ر.س',
    imageUrl: 'https://images.unsplash.com/photo-1533134242116-79c5e60818a7?w=600&q=80',
    categorySlug: 'desserts',
    menuStatus: 'available',
  },
];

const queryClient = new QueryClient();

const HomePage: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<'ar' | 'en'>('ar');
  const [viewModel] = useState<RestaurantViewModel>(() => 
    buildRestaurantViewModel(
      mockProfile,
      mockBranches as any,
      [],
      mockDishes,
      [],
      [],
      [],
      { phone: mockProfile.phone, whatsappNumber: mockProfile.whatsappNumber, email: mockProfile.email }
    )
  );

  const t = currentLang === 'ar' ? {
    menu: 'القائمة',
    featuredDishes: 'أطباق مميزة',
    branches: 'فروعنا',
    visitBranch: 'زر فرعنا',
  } : {
    menu: 'Menu',
    featuredDishes: 'Featured Dishes',
    branches: 'Our Branches',
    visitBranch: 'Visit Our Branch',
  };

  return (
    <PageShell
      profile={viewModel.profile}
      currentLang={currentLang}
      onLanguageToggle={setCurrentLang}
    >
      {/* SEO Structured Data */}
      <RestaurantJsonLd profile={viewModel.profile} branches={viewModel.branches as unknown as import('@/types/showcase').Branch[]} />

      {/* Hero Section */}
      <HeroShowcase profile={viewModel.profile} currentLang={currentLang} />

      {/* Featured Dishes Section */}
      <section id="menu" className="py-16 md:py-24" aria-label={t.menu}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${currentLang === 'en' ? 'en-text' : ''}`}>
              {t.featuredDishes}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {currentLang === 'ar'
                ? 'اكتشفوا تشكيلة من أطباقنا المميزة المحضرة بأرقى المكونات'
                : 'Discover our selection of signature dishes prepared with the finest ingredients'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockDishes.map((dish) => (
              <MenuShowcaseCard key={dish.id} dish={dish} currentLang={currentLang} />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[var(--color-champagne)] text-[var(--color-champagne)] rounded-full hover:bg-[var(--color-champagne)] hover:text-white transition-colors font-medium"
            >
              {currentLang === 'ar' ? 'استكشف القائمة الكاملة' : 'Explore Full Menu'}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section id="branches" className="py-16 md:py-24 bg-white" aria-label={t.branches}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${currentLang === 'en' ? 'en-text' : ''}`}>
              {t.branches}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {currentLang === 'ar'
                ? 'زورونا في أحد فروعنا واستمتعوا بتجربة طعام لا تُنسى'
                : 'Visit us at one of our branches and enjoy an unforgettable dining experience'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {viewModel.branches.map((branch) => (
              <BranchContactCard key={branch.id} branch={branch as unknown as import('@/types/showcase').BranchViewModel} currentLang={currentLang} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Actions Section */}
      <ContactActions
        profile={viewModel.profile}
        contact={viewModel.contact}
        currentLang={currentLang}
      />

      {/* Mobile Contact Bar */}
      <MobileContactBar
        profile={viewModel.profile}
        contact={viewModel.contact}
        currentLang={currentLang}
      />

      {/* Spacer for mobile bar */}
      <div className="h-24 md:hidden" />
    </PageShell>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <HomePage />
    </QueryClientProvider>
  );
};

export default App;
