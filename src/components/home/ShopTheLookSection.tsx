import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShoppingBag, Check } from 'lucide-react';
import { Size } from '../../types';

export const ShopTheLookSection: React.FC = () => {
  const { outfits, addOutfitToCart, navigateToProduct, language, t } = useStore();
  const [activeLookGender, setActiveLookGender] = useState<'women' | 'men'>('women');

  const currentOutfit =
    outfits.find(o => o.gender === activeLookGender) || outfits[0];

  const [selectedSizes, setSelectedSizes] = useState<Record<string, Size>>({});
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const initial: Record<string, Size> = {};
    currentOutfit?.products?.forEach(item => {
      if (item?.product?.id) {
        initial[item.product.id] = item.defaultSize;
      }
    });
    setSelectedSizes(initial);
  }, [currentOutfit]);

  if (!currentOutfit || !currentOutfit.products?.length) return null;

  // Price calculations
  const rawTotal = currentOutfit.products.reduce((sum, item) => sum + (item.product?.price || 0), 0);
  const bundleDiscount = Math.round((rawTotal * currentOutfit.bundleDiscountPercent) / 100);
  const bundleTotal = rawTotal - bundleDiscount;

  const handleAddOutfit = () => {
    addOutfitToCart({
      ...currentOutfit,
      products: currentOutfit.products.map(p => ({
        ...p,
        defaultSize: selectedSizes[p.product.id] || p.defaultSize
      }))
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  return (
    <section id="shop-the-look-section" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#121212]/8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header + Women/Men Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-[0.25em] mb-2">
              <span>{language === 'ar' ? 'التنسيق الكامل' : 'Capsule Uniform'}</span>
              <span aria-hidden="true" className="text-[#9E824C]">·</span>
              <span>{language === 'ar' ? `تخفيض ${currentOutfit.bundleDiscountPercent}%` : `Save ${currentOutfit.bundleDiscountPercent}% on Bundle`}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#121212] font-serif tracking-tight">
              {language === 'ar' ? 'تنسيق جيجي فاشن' : 'The jiji Fahion Look'}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 font-light leading-relaxed">
              {language === 'ar'
                ? 'تنسيقات متكاملة للنساء والرجال للارتداء اليومي الراقي، مع تخفيض فوري 15% وتوصيل مجاني.'
                : 'Engineered as cohesive daily capsules for women and men. Tailored silhouettes curated for effortless elegance with 15% bundle savings.'}
            </p>
          </div>

          <div className="inline-flex items-center bg-white border border-[#121212]/12 rounded-full p-1 text-xs font-semibold uppercase tracking-wider self-start md:self-auto shadow-2xs">
            <button
              id="look-tab-women"
              onClick={() => setActiveLookGender('women')}
              className={`px-5 py-2 rounded-full transition-colors cursor-pointer ${
                activeLookGender === 'women' ? 'bg-[#121212] text-white' : 'text-neutral-500 hover:text-[#121212]'
              }`}
            >
              {t('navWomen')}
            </button>
            <button
              id="look-tab-men"
              onClick={() => setActiveLookGender('men')}
              className={`px-5 py-2 rounded-full transition-colors cursor-pointer ${
                activeLookGender === 'men' ? 'bg-[#121212] text-white' : 'text-neutral-500 hover:text-[#121212]'
              }`}
            >
              {t('navMen')}
            </button>
          </div>
        </div>

        {/* Outfit Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Look Photography */}
          <div className="lg:col-span-6 relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#F4F1EA] border border-[#121212]/10 shadow-lg">
            <img
              src={currentOutfit.heroImage}
              alt={currentOutfit.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-transparent" />

            {/* Tagline on image */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[10px] font-semibold text-neutral-300 uppercase tracking-widest block">
                {activeLookGender === 'women'
                  ? (language === 'ar' ? 'إطلالة النساء · 3 قطع' : "Women's 3-Piece Tailored Capsule")
                  : (language === 'ar' ? 'إطلالة الرجال · 3 قطع' : "Men's 3-Piece Tailored Capsule")}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif mt-0.5">
                {currentOutfit.tagline}
              </h3>
            </div>
          </div>

          {/* Look Breakdown & Bundle Action */}
          <div className="lg:col-span-6 space-y-5">
            {/* 3 Products Stacked List */}
            <div className="space-y-3">
              {currentOutfit.products.map(({ product, defaultColor, defaultSize }, index) => (
                <div
                  key={`${currentOutfit.id}-${product.id}`}
                  id={`bundle-item-${product.id}`}
                  className="p-4 rounded-xl bg-white border border-[#121212]/8 flex items-center justify-between gap-4 transition-all hover:border-[#121212]/25 shadow-xs"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      onClick={() => navigateToProduct(product)}
                      className="w-16 h-20 object-cover rounded-lg bg-[#FAF9F6] border border-[#121212]/6 shrink-0 cursor-pointer"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                          Piece 0{index + 1}
                        </span>
                        <span className="text-[10px] text-neutral-500">· {defaultColor}</span>
                      </div>
                      <h4
                        onClick={() => navigateToProduct(product)}
                        className="text-sm font-bold text-[#121212] font-serif hover:text-[#9E824C] cursor-pointer transition-colors mt-0.5"
                      >
                        {product.name}
                      </h4>
                      <span className="text-xs font-mono tabular-nums text-neutral-600 mt-1 block font-semibold">
                        {product.price} {t('currency')}
                      </span>
                    </div>
                  </div>

                  {/* Size Selector for this piece */}
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] text-neutral-400 uppercase font-semibold">Size</span>
                    <select
                      value={selectedSizes[product.id] || defaultSize}
                      onChange={e =>
                        setSelectedSizes(prev => ({
                          ...prev,
                          [product.id]: e.target.value as Size
                        }))
                      }
                      className="bg-[#FAF9F6] border border-[#121212]/10 text-[#121212] text-xs font-semibold rounded-md px-2.5 py-1.5 focus:outline-none focus:border-[#9E824C] cursor-pointer"
                    >
                      {product.sizes.map(s => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing & Value Proposition Card */}
            <div className="p-6 rounded-2xl bg-white border border-[#121212]/10 space-y-4 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#121212]/6 text-xs">
                <span className="text-neutral-500">Individual Pieces Subtotal:</span>
                <span className="text-neutral-400 line-through font-mono tabular-nums">{rawTotal} {t('currency')}</span>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-[#121212]/6 text-xs">
                <span className="text-[#866D3D] font-semibold">
                  Capsule Bundle Savings (15% OFF):
                </span>
                <span className="text-[#866D3D] font-mono tabular-nums font-bold">- {bundleDiscount} {t('currency')}</span>
              </div>

              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-bold text-[#121212] uppercase tracking-wider block font-serif">
                    {language === 'ar' ? 'سعر التنسيق الكامل' : 'Complete Look Price'}
                  </span>
                  <span className="text-[11px] text-emerald-700 font-medium">
                    {language === 'ar' ? 'توصيل مجاني وخلاص عند الاستلام' : 'Free Express Delivery + COD included'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-[#121212] font-mono tabular-nums">
                    {bundleTotal} {t('currency')}
                  </span>
                </div>
              </div>

              <button
                id="shop-the-look-add-bundle-btn"
                onClick={handleAddOutfit}
                className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>OUTFIT ADDED TO BAG!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>SHOP THE LOOK — {bundleTotal} {t('currency')}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
