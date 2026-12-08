import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, ShieldCheck, Sparkles, ChevronRight, ShoppingBag } from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    deliveryFee,
    discountAmount,
    cartTotal,
    setCurrentPage,
    navigateToProduct,
    t,
    language,
    isRTL
  } = useStore();

  const freeDeliveryThreshold = 150;
  const freeDeliveryRemaining = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100));

  if (cart.length === 0) {
    return (
      <div id="cart-page-empty" className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F6] text-[#121212] font-sans">
        <div className="w-20 h-20 rounded-full bg-white border border-[#121212]/10 flex items-center justify-center text-neutral-400 mb-6 shadow-xs">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-[#121212] tracking-tight font-serif">
          {t('cartEmpty')}
        </h2>
        <p className="text-sm text-neutral-500 max-w-sm mt-2 mb-8">
          {language === 'ar'
            ? 'تصفح مجموعة jiji Fahion للنساء والرجال واختر قطعك المفضلة.'
            : "Browse our tailored men's and women's collection and select your signature pieces."}
        </p>
        <button
          onClick={() => {
            setCurrentPage('shop');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-[#121212] hover:bg-black text-white font-semibold px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] shadow-sm transition-colors cursor-pointer"
        >
          {t('cartContinueShopping')}
        </button>
      </div>
    );
  }

  return (
    <div id="cart-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-8 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-6 uppercase tracking-wider">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#121212] transition-colors cursor-pointer">
            {language === 'ar' ? 'الرئيسية' : 'Home'}
          </button>
          <ChevronRight className="w-3 h-3 text-neutral-300" />
          <span className="text-[#121212] font-semibold">{t('cartTitle')}</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#121212] tracking-tight font-serif mb-8">
          {t('cartTitle')} ({cart.reduce((s, i) => s + i.quantity, 0)})
        </h1>

        {/* Free Shipping Progress Card */}
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#121212]/10 mb-8 text-xs shadow-xs">
          {freeDeliveryRemaining > 0 ? (
            <p className="text-neutral-600">
              {language === 'ar' ? (
                <>أضف <strong className="text-[#121212] font-mono">{freeDeliveryRemaining} {t('currency')}</strong> للحصول على <strong className="text-[#9E824C]">توصيل مجاني</strong> لكامل تونس.</>
              ) : (
                <>Add <strong className="text-[#121212] font-mono tabular-nums">{freeDeliveryRemaining} {t('currency')}</strong> more to unlock <strong className="text-[#9E824C]">FREE Delivery</strong> across Tunisia.</>
              )}
            </p>
          ) : (
            <p className="text-emerald-700 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{language === 'ar' ? 'مبروك! ربحت توصيل مجاني سريع لكامل تونس!' : 'You qualify for FREE EXPRESS DELIVERY in Tunisia!'}</span>
            </p>
          )}
          <div className="w-full h-1.5 bg-[#F4F1EA] rounded-full mt-2.5 overflow-hidden">
            <div
              className="h-full bg-[#121212] transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Grid: Cart Table + Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Table List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map(item => {
              const pName = item.product?.name || 'jiji Fahion Piece';
              const pImg = item.product?.images?.front || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80';
              const pPrice = item.unitPrice || item.product?.price || 0;

              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-[#121212]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={pImg}
                      alt={pName}
                      referrerPolicy="no-referrer"
                      onClick={() => item.product && navigateToProduct(item.product)}
                      className="w-20 h-24 object-cover rounded-xl bg-[#FAF9F6] border border-[#121212]/8 shrink-0 cursor-pointer"
                    />
                    <div>
                      <h3
                        onClick={() => item.product && navigateToProduct(item.product)}
                        className="text-sm sm:text-base font-bold text-[#121212] font-serif hover:text-[#9E824C] cursor-pointer transition-colors"
                      >
                        {pName}
                      </h3>
                      <p className="text-xs text-neutral-500 mt-1">
                        {t('filterColor')}: <strong className="text-[#121212]">{item.selectedColor}</strong> · {t('filterSize')}:{' '}
                        <strong className="text-[#121212]">{item.selectedSize}</strong>
                      </p>
                      <span className="text-xs font-mono text-neutral-500 block mt-1">
                        {pPrice} {t('currency')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#121212]/8">
                    {/* Quantity */}
                    <div className="flex items-center border border-[#121212]/15 rounded-lg bg-[#FAF9F6]">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="p-2 px-3 text-neutral-600 hover:text-black cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#121212] font-mono tabular-nums">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="p-2 px-3 text-neutral-600 hover:text-black cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total item price */}
                    <span className="text-base font-bold text-[#121212] font-mono tabular-nums">
                      {pPrice * item.quantity} {t('currency')}
                    </span>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-neutral-400 hover:text-rose-600 p-1.5 transition-colors cursor-pointer"
                      title={t('cartRemove')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Card */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-2xl bg-white border border-[#121212]/10 space-y-5 sticky top-28 shadow-xs">
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-wider pb-3 border-b border-[#121212]/8 font-serif">
                {t('cartSummary')}
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-neutral-500">
                  <span>{t('cartSubtotal')}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#121212]">{cartSubtotal} {t('currency')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>{t('discount')}</span>
                    <span className="font-mono tabular-nums font-bold">- {discountAmount} {t('currency')}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-500">
                  <span>{t('cartDelivery')}</span>
                  <span className="font-mono tabular-nums text-[#121212]">
                    {deliveryFee === 0 ? <strong className="text-emerald-700">{t('cartFreeDelivery')}</strong> : `${deliveryFee} ${t('currency')}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#121212] pt-3 border-t border-[#121212]/8">
                  <span className="font-serif">{t('checkoutTotalDue')}</span>
                  <span className="font-mono tabular-nums text-xl">{cartTotal} {t('currency')}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 text-xs text-neutral-600 space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-[#121212]">
                  <ShieldCheck className="w-4 h-4 text-[#9E824C]" />
                  <span>{t('badgeCod')}</span>
                </div>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  {language === 'ar'
                    ? 'بلا بطاقة بنكية. ادفع كاش للموزع عند استلام طلبك.'
                    : 'No online card needed. Pay cash directly to the courier when your order arrives.'}
                </p>
              </div>

              <button
                id="cart-page-proceed-checkout-btn"
                onClick={() => {
                  setCurrentPage('checkout');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-4 px-6 rounded-xl text-xs uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>{t('cartCheckout')}</span>
                {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
