import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Star, ShoppingBag, Ruler, ArrowRight, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { Size } from '../../types';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    navigateToProduct,
    setSizeAssistantProduct,
    t,
    isRTL
  } = useStore();

  const [selectedColor, setSelectedColor] = useState<string>(
    quickViewProduct?.colors?.[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState<Size>(
    quickViewProduct?.sizes?.[0] || 'L'
  );
  const [quantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors?.[0]?.name || '');
      setSelectedSize(quickViewProduct.sizes?.[0] || 'L');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedColor || quickViewProduct.colors?.[0]?.name || '', selectedSize, quantity, true);
    setQuickViewProduct(null);
  };

  const handleFullProductView = () => {
    const p = quickViewProduct;
    setQuickViewProduct(null);
    navigateToProduct(p);
  };

  return (
    <div
      id="quick-view-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#121212]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        id="quick-view-modal-card"
        className="w-full max-w-3xl bg-white border border-[#121212]/12 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 font-sans grid grid-cols-1 md:grid-cols-2 text-[#121212] max-h-[92vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Left: Product Image */}
        <div className="relative aspect-[4/3] md:aspect-auto h-64 md:h-full bg-[#F4F1EA]">
          <img
            src={quickViewProduct.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80'}
            alt={quickViewProduct.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          {quickViewProduct.isBestSeller && (
            <span className="absolute top-4 left-4 bg-[#121212] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-xs">
              ★ Most Wanted
            </span>
          )}
        </div>

        {/* Right: Product Selection & Buy */}
        <div className="p-5 sm:p-7 flex flex-col justify-between max-h-[60vh] md:max-h-[85vh] overflow-y-auto space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                {quickViewProduct.gender === 'women'
                  ? t('genderWomen')
                  : quickViewProduct.gender === 'unisex'
                  ? t('genderUnisex')
                  : t('genderMen')}{' '}
                · {quickViewProduct.category}
              </span>
              <button
                id="close-quick-view-btn"
                onClick={() => setQuickViewProduct(null)}
                className="text-neutral-400 hover:text-[#121212] p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer"
                aria-label="Close quick view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-xl font-bold text-[#121212] mt-1 font-serif tracking-tight">
              {quickViewProduct.name}
            </h3>

            {/* Price & Rating */}
            <div className="flex items-center gap-3 mt-2 pb-3 border-b border-[#121212]/8">
              <span className="text-2xl font-bold text-[#121212] font-mono tabular-nums">
                {quickViewProduct.price} {t('currency')}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="text-sm text-neutral-400 line-through font-mono">
                  {quickViewProduct.originalPrice} {t('currency')}
                </span>
              )}
              <div className="flex items-center gap-1 text-xs text-amber-500 ml-auto">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-[#121212]">{quickViewProduct.rating ?? 5.0}</span>
                <span className="text-neutral-400">({quickViewProduct.reviewCount ?? 1})</span>
              </div>
            </div>

            {/* Color Swatches */}
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-neutral-500 uppercase tracking-wider">{t('colorLabel')}:</span>
                <span className="text-[#121212] font-semibold">{selectedColor || quickViewProduct.colors?.[0]?.name || ''}</span>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                {(quickViewProduct.colors || []).map(col => (
                  <button
                    key={col.name}
                    id={`quick-color-${col.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setSelectedColor(col.name)}
                    className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                      (selectedColor || quickViewProduct.colors?.[0]?.name) === col.name
                        ? 'border-[#121212] scale-110 ring-2 ring-[#9E824C]/40 ring-offset-2 ring-offset-white'
                        : 'border-neutral-300 hover:border-neutral-500'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  />
                ))}
              </div>
            </div>

            {/* Sizes & Find My Size trigger */}
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-neutral-500 uppercase tracking-wider">{t('sizeLabel')}:</span>
                <button
                  id="quick-view-find-size-btn"
                  onClick={() => setSizeAssistantProduct(quickViewProduct)}
                  className="text-[#121212] hover:text-[#9E824C] flex items-center gap-1 text-[11px] font-semibold underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3 h-3 text-[#9E824C]" />
                  <span>{t('findMySize')}</span>
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {(quickViewProduct.sizes || ['S', 'M', 'L', 'XL']).map(sz => (
                  <button
                    key={sz}
                    id={`quick-size-${sz}`}
                    onClick={() => setSelectedSize(sz)}
                    className={`min-h-[44px] py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#121212] text-white border-[#121212] shadow-2xs'
                        : 'bg-[#FAF9F6] text-[#121212] border-[#121212]/12 hover:border-[#121212]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Reassurances */}
            <div className="mt-4 pt-3 border-t border-[#121212]/8 flex items-center justify-between text-[11px] text-neutral-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> {t('badgeCod')}
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#9E824C]" /> {t('badgeDelivery')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            <button
              id="quick-view-add-to-bag-btn"
              onClick={handleAddToCart}
              className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-3.5 px-4 rounded-xl text-xs uppercase tracking-[0.16em] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('addToBag')} — {quickViewProduct.price} {t('currency')}</span>
            </button>

            <button
              id="quick-view-full-page-btn"
              onClick={handleFullProductView}
              className="w-full bg-[#FAF9F6] hover:bg-neutral-100 border border-[#121212]/10 text-[#121212] font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View Full Details &amp; Photos</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
