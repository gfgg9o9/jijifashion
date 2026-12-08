import React, { useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    setCurrentPage,
    navigateToProduct,
    t,
    language,
    isRTL
  } = useStore();

  // Prevent background scrolling when cart drawer is open
  useEffect(() => {
    if (isCartDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const handleProceedCheckout = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewFullCart = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const freeDeliveryThreshold = 150;
  const freeDeliveryRemaining = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100));

  return (
    <div
      id="cart-drawer-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200"
      onClick={() => setIsCartDrawerOpen(false)}
    >
      <div
        id="cart-drawer-panel"
        className={`w-full max-w-md bg-white border-s border-[#121212]/10 h-full flex flex-col justify-between shadow-2xl animate-in ${isRTL ? 'slide-in-from-left' : 'slide-in-from-right'} duration-300 font-sans text-[#121212]`}
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-[#121212]/8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#121212]" />
            <h3 className="text-sm font-bold text-[#121212] uppercase tracking-wider font-serif">
              {t('cartTitle')} ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </h3>
          </div>
          <button
            id="close-cart-drawer-btn"
            onClick={() => setIsCartDrawerOpen(false)}
            className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-black rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="p-4 bg-[#FAF9F6] border-b border-[#121212]/8 text-xs">
          {freeDeliveryRemaining > 0 ? (
            <p className="text-neutral-600 leading-snug">
              {language === 'ar' ? (
                <>زيد <strong className="text-[#121212] font-mono font-bold">{freeDeliveryRemaining} {t('currency')}</strong> باش تتحصل على <strong className="text-[#9E824C] font-semibold">توصيل مجاني</strong> لكامل تراب الجمهورية!</>
              ) : (
                <>Add <strong className="text-[#121212] font-mono font-bold tabular-nums">{freeDeliveryRemaining} {t('currency')}</strong> more for <strong className="text-[#9E824C] font-semibold">FREE DELIVERY</strong> across Tunisia!</>
              )}
            </p>
          ) : (
            <p className="text-emerald-700 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{language === 'ar' ? 'مبروك! ربحت توصيل مجاني سريع لدارك!' : "You've unlocked FREE EXPRESS DELIVERY across Tunisia!"}</span>
            </p>
          )}
          <div className="w-full h-1 bg-neutral-200 rounded-full mt-2.5 overflow-hidden">
            <div
              className="h-full bg-[#121212] transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#FAF9F6] border border-[#121212]/10 flex items-center justify-center text-neutral-400 mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-[#121212] font-serif">{t('cartEmpty')}</h4>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                {language === 'ar'
                  ? 'تصفح مجموعة jiji Fahion للنساء والرجال واختر قطعك المفضلة.'
                  : "Explore our curated men's & women's collection and elevate your daily wardrobe."}
              </p>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  setCurrentPage('shop');
                }}
                className="bg-[#121212] hover:bg-black text-white font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
              >
                {t('cartContinueShopping')}
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.id}
                id={`cart-item-${item.id}`}
                className="flex gap-4 p-3.5 rounded-xl bg-white border border-[#121212]/8 hover:border-[#121212]/25 transition-colors shadow-2xs"
              >
                <img
                  src={item.product?.images?.front || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80'}
                  alt={item.product?.name || 'jiji Fahion Item'}
                  referrerPolicy="no-referrer"
                  onClick={() => {
                    if (item.product) {
                      setIsCartDrawerOpen(false);
                      navigateToProduct(item.product);
                    }
                  }}
                  className="w-16 h-20 object-cover rounded-lg bg-[#FAF9F6] border border-[#121212]/6 shrink-0 cursor-pointer"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4
                        onClick={() => {
                          if (item.product) {
                            setIsCartDrawerOpen(false);
                            navigateToProduct(item.product);
                          }
                        }}
                        className="text-xs font-bold text-[#121212] font-serif hover:text-[#9E824C] cursor-pointer line-clamp-1"
                      >
                        {item.product?.name || 'jiji Fahion Item'}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-rose-600 p-0.5 transition-colors cursor-pointer"
                        title={t('cartRemove')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] text-neutral-500 mt-0.5 flex items-center gap-2">
                      <span>{t('filterColor')}: <strong className="text-[#121212]">{item.selectedColor}</strong></span>
                      <span>·</span>
                      <span>{t('filterSize')}: <strong className="text-[#121212]">{item.selectedSize}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-[#121212]/15 rounded-md bg-white">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="p-1 px-2 text-neutral-600 hover:text-black cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#121212] font-mono tabular-nums">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="p-1 px-2 text-neutral-600 hover:text-black cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[#121212] font-mono tabular-nums">
                      {(item.unitPrice || item.product?.price || 0) * item.quantity} {t('currency')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout Action */}
        {cart.length > 0 && (
          <div className="p-5 sm:p-6 bg-white border-t border-[#121212]/8 space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>{t('cartSubtotal')}</span>
                <span className="font-mono tabular-nums font-semibold text-[#121212]">{cartSubtotal} {t('currency')}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>{t('cartDelivery')}</span>
                <span className="font-mono tabular-nums text-[#121212]">
                  {deliveryFee === 0 ? <strong className="text-emerald-700 uppercase font-semibold">{t('cartFreeDelivery')}</strong> : `${deliveryFee} ${t('currency')}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#121212] pt-2 border-t border-[#121212]/8">
                <span className="font-serif">{t('cartTotal')} (COD)</span>
                <span className="font-mono tabular-nums text-base">{cartTotal} {t('currency')}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
              <span>{t('badgeCod')} ({t('badgeCodDesc')})</span>
            </div>

            <div className="space-y-2">
              <button
                id="cart-drawer-checkout-btn"
                onClick={handleProceedCheckout}
                className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>{t('cartCheckout')} — {cartTotal} {t('currency')}</span>
                {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <button
                id="cart-drawer-view-bag-btn"
                onClick={handleViewFullCart}
                className="w-full text-center text-xs text-neutral-500 hover:text-black py-1 underline transition-colors cursor-pointer"
              >
                {t('cartTitle')} ({cart.length})
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
