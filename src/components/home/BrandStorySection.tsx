import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight } from 'lucide-react';
import { RaqiLogo } from '../common/RaqiLogo';

export const BrandStorySection: React.FC = () => {
  const { setCurrentPage, language } = useStore();

  const handleDiscover = () => {
    setCurrentPage('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="brand-story-section" className="py-20 sm:py-28 bg-[#F4F1EA] px-4 sm:px-6 lg:px-8 border-b border-[#121212]/8">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Monogram */}
        <div className="mb-6 opacity-90">
          <RaqiLogo variant="monogram" size="lg" lightMode={true} />
        </div>

        {/* Editorial Subtitle */}
        <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-500 mb-2">
          {language === 'ar' ? 'فلسفة الأناقة الكلاسيكية' : 'Tailoring Philosophy'}
        </div>

        {/* Positioning Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#121212] font-serif leading-tight tracking-tight">
          {language === 'ar' ? 'الأناقة أسلوب حياة، وليست مجرد مظهر.' : 'Style Is an Understated Statement.'}
        </h2>

        {/* Short Statement */}
        <p className="mt-5 text-base sm:text-lg text-neutral-600 font-light leading-relaxed max-w-2xl">
          {language === 'ar'
            ? 'تأسست دار جيجي فاشن (jiji Fahion) بتونس للنساء والرجال الذين يؤمنون بأن ملابسهم يجب أن تعبر عن هويتهم الراقية. خياطة نظيفة، أقمشة طبيعية فاخرة، وتجربة شراء آمنة مع الدفع عند الاستلام.'
            : 'jiji Fahion was created in Tunisia for women and men who believe in thoughtful dressing without loud logos. Clean tailored silhouettes, enduring natural fabrics, and a transparent Cash on Delivery experience.'}
        </p>

        {/* CTA */}
        <div className="mt-8">
          <button
            id="brand-story-discover-btn"
            onClick={handleDiscover}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#121212] uppercase tracking-[0.2em] border-b border-[#121212] pb-1 hover:text-[#9E824C] hover:border-[#9E824C] transition-all cursor-pointer"
          >
            <span>{language === 'ar' ? 'اكتشف قصة الدار' : 'Discover Our Story'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
