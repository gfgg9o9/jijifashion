import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, Size } from '../../types';
import { Heart, Eye, ShoppingBag, Star, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  showBadge?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, showBadge }) => {
  const {
    navigateToProduct,
    setQuickViewProduct,
    wishlist,
    toggleWishlist,
    addToCart,
    t,
    language
  } = useStore();

  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes?.[0] || 'L');
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  useEffect(() => {
    setSelectedColor(product.colors?.[0]?.name || '');
    setSelectedSize(product.sizes?.[0] || 'L');
  }, [product.id]);

  const genderLabel =
    product.gender === 'women'
      ? t('genderWomen')
      : product.gender === 'unisex'
      ? t('genderUnisex')
      : t('genderMen');

  const isWishlisted = wishlist.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedColor, selectedSize, 1, true);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigateToProduct(product)}
      className="group relative flex flex-col bg-white rounded-xl border border-[#121212]/8 hover:border-[#121212]/30 hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer text-[#121212]"
    >
      {/* Product Image Area */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F1EA]">
        <img
          src={(isHovered && product.images?.back ? product.images.back : product.images?.front) || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80'}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-104"
          loading="lazy"
        />

        {/* Minimal Quiet Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {showBadge ? (
            <span className="bg-[#121212] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-xs">
              {showBadge}
            </span>
          ) : product.isNewArrival ? (
            <span className="bg-[#121212] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-xs">
              {language === 'ar' ? 'جديد' : 'New'}
            </span>
          ) : product.isBestSeller ? (
            <span className="bg-[#9E824C] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-xs">
              {language === 'ar' ? 'الأكثر طلباً' : 'Best Seller'}
            </span>
          ) : null}
        </div>

        {/* Wishlist Heart Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={e => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-[#121212]/10 flex items-center justify-center text-[#121212] transition-all shadow-xs cursor-pointer"
          aria-label="Toggle Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#121212] text-[#121212]' : 'text-[#121212]/60 hover:text-[#121212]'
            }`}
          />
        </button>

        {/* Quick View Button (Slide up on hover) */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            id={`quick-view-btn-${product.id}`}
            onClick={e => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="flex-1 bg-[#121212] hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t('quickView')}</span>
          </button>

          <button
            id={`quick-add-btn-${product.id}`}
            onClick={handleQuickAdd}
            className="bg-white hover:bg-[#FAF9F6] text-[#121212] p-2.5 rounded-lg flex items-center justify-center transition-all shadow-md border border-[#121212]/10 cursor-pointer"
            title="Quick Add to Bag"
          >
            {isAddedRecently ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Card Body Info */}
      <div className="p-4 flex flex-col flex-1 justify-between space-y-2.5 bg-white">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-1">
            <span className="uppercase tracking-[0.16em] font-semibold truncate">
              {genderLabel} · {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-600">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              <span className="text-[#121212] font-semibold">{product.rating}</span>
              <span className="text-neutral-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="text-sm sm:text-base font-bold text-[#121212] font-serif group-hover:text-[#9E824C] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Price (Tabular Numbers) */}
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-base font-bold text-[#121212] font-mono tabular-nums">
              {product.price} {t('currency')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through font-mono tabular-nums">
                {product.originalPrice} {t('currency')}
              </span>
            )}
          </div>
        </div>

        {/* Color Swatches & Available Sizes Preview */}
        <div className="pt-2 border-t border-[#121212]/8 flex items-center justify-between">
          {/* Colors */}
          <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
            {product.colors.map(col => (
              <button
                key={col.name}
                onClick={() => setSelectedColor(col.name)}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  selectedColor === col.name
                    ? 'border-[#121212] scale-125 ring-1 ring-[#121212]'
                    : 'border-neutral-300 hover:scale-110'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
          </div>

          {/* Available Sizes preview */}
          <div className="flex items-center gap-1 text-[10px] font-mono font-medium text-neutral-500">
            {product.sizes.map(s => (
              <span
                key={s}
                className={s === selectedSize ? 'text-[#121212] font-bold' : 'text-neutral-400'}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
