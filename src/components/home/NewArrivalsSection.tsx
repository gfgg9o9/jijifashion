import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../product/ProductCard';
import { ArrowRight } from 'lucide-react';

export const NewArrivalsSection: React.FC = () => {
  const { products, setCurrentPage, setSelectedCategory, setSelectedGender, t, language } = useStore();
  const [genderTab, setGenderTab] = useState<'all' | 'women' | 'men'>('all');

  const newArrivals = products
    .filter(p => {
      if (!p.isNewArrival) return false;
      if (genderTab === 'women') return p.gender === 'women' || p.gender === 'unisex';
      if (genderTab === 'men') return p.gender === 'men' || p.gender === 'unisex';
      return true;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const handleViewAll = () => {
    setSelectedGender(genderTab);
    setSelectedCategory('All');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="new-arrivals-section" className="py-16 sm:py-24 bg-[#FAF9F6] px-4 sm:px-6 lg:px-8 border-b border-[#121212]/8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#121212]/8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-[0.25em]">
              <span>{language === 'ar' ? 'أحدث الإضافات' : 'Fresh Drops'}</span>
              <span aria-hidden="true" className="text-[#9E824C]">·</span>
              <span>{language === 'ar' ? 'رجال ونساء' : 'Men & Women'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121212] font-serif tracking-tight mt-1">
              {t('navNewArrivals')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center bg-white border border-[#121212]/10 rounded-full p-1 text-[11px] font-semibold uppercase tracking-wider">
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

            <button
              id="view-all-new-arrivals-btn"
              onClick={handleViewAll}
              className="group inline-flex items-center gap-2 text-xs font-semibold text-[#121212] hover:text-[#9E824C] uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              <span>{language === 'ar' ? 'عرض الكل' : 'View Collection'} ({products.length})</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 4 Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
