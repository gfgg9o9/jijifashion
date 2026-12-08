import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../product/ProductCard';

export const BestSellersSection: React.FC = () => {
  const { products, language, t } = useStore();
  const [genderTab, setGenderTab] = useState<'all' | 'women' | 'men'>('all');

  const bestSellers = (() => {
    const pool = products.filter(p => p.isBestSeller);
    if (genderTab === 'women') {
      return pool.filter(p => p.gender === 'women' || p.gender === 'unisex').slice(0, 4);
    }
    if (genderTab === 'men') {
      return pool.filter(p => p.gender === 'men' || p.gender === 'unisex').slice(0, 4);
    }
    const womenItems = pool.filter(p => p.gender === 'women').slice(0, 2);
    const menItems = pool.filter(p => p.gender === 'men' || p.gender === 'unisex').slice(0, 2);
    const combined = [...womenItems, ...menItems];
    if (combined.length < 4) {
      const ids = new Set(combined.map(p => p.id));
      return [...combined, ...pool.filter(p => !ids.has(p.id))].slice(0, 4);
    }
    return combined;
  })();

  return (
    <section id="best-sellers-section" className="py-16 sm:py-24 bg-white border-b border-[#121212]/8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-[0.25em]">
              <span>{language === 'ar' ? 'القطع الأساسية' : 'Curated Staples'}</span>
              <span aria-hidden="true" className="text-[#9E824C]">·</span>
              <span>{language === 'ar' ? 'الأكثر طلباً' : 'Most Reordered'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121212] font-serif tracking-tight mt-1">
              {t('navBestSellers')}
            </h2>
            <p className="text-sm text-neutral-500 mt-2 leading-relaxed">
              {language === 'ar'
                ? 'أكثر القطع طلباً للرجال والنساء من حرفاء جيجي فاشن في تونس. أقمشة فاخرة وخياطة كلاسيكية متقنة تدوم طويلاً.'
                : 'The high-rotation garments for men and women most chosen across Tunisia. Natural cottons, tailored linen, and enduring silhouettes.'}
            </p>
          </div>

          <div className="inline-flex items-center bg-[#FAF9F6] border border-[#121212]/10 rounded-full p-1 text-[11px] font-semibold uppercase tracking-wider self-start md:self-auto">
            {(['all', 'women', 'men'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setGenderTab(tab)}
                className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                  genderTab === tab ? 'bg-[#121212] text-white' : 'text-neutral-500 hover:text-[#121212]'
                }`}
              >
                {tab === 'all' ? (language === 'ar' ? 'الكل' : 'All') : tab === 'women' ? t('navWomen') : t('navMen')}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} showBadge="Most Wanted" />
          ))}
        </div>
      </div>
    </section>
  );
};
