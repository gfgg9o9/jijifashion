import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  ShieldCheck,
  Phone,
  User,
  MapPin,
  Tag,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { TUNISIAN_GOVERNORATES } from '../../data/mockData';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    deliveryFee,
    discountAmount,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    createOrder,
    savedProfile,
    setCurrentPage,
    showToast,
    t,
    language,
    isRTL
  } = useStore();

  // Form Fields (prefilled from savedProfile when available)
  const [fullName, setFullName] = useState(savedProfile?.fullName || savedProfile?.name || '');
  const [phone, setPhone] = useState(savedProfile?.phone || '');
  const [alternatePhone, setAlternatePhone] = useState(savedProfile?.alternatePhone || '');
  const [governorate, setGovernorate] = useState(savedProfile?.governorate || TUNISIAN_GOVERNORATES[0]);
  const [cityName, setCityName] = useState(savedProfile?.city || '');
  const [address, setAddress] = useState(savedProfile?.address || '');
  const [orderNotes, setOrderNotes] = useState('');
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (savedProfile) {
      setFullName(prev => prev || savedProfile.fullName || savedProfile.name || '');
      setPhone(prev => prev || savedProfile.phone || '');
      setGovernorate(prev => prev || savedProfile.governorate || TUNISIAN_GOVERNORATES[0]);
      setCityName(prev => prev || savedProfile.city || '');
      setAddress(prev => prev || savedProfile.address || '');
    }
  }, [savedProfile]);

  // If cart is empty, redirect
  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F6] font-sans text-[#121212]">
        <h2 className="text-xl font-bold mb-2 font-serif">{t('cartEmpty')}</h2>
        <p className="text-xs text-neutral-500 mb-6">{language === 'ar' ? 'سلة التسوق فارغة حالياً' : 'Your shopping bag is currently empty.'}</p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-[#121212] hover:bg-black text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
        >
          {t('cartContinueShopping')}
        </button>
      </div>
    );
  }

  // Coupon apply handler
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    const res = applyCoupon(couponCodeInput.trim());
    if (res.success) {
      showToast(res.message, 'success');
      setCouponCodeInput('');
    } else {
      showToast(res.message, 'error');
    }
  };

  // Submit COD Order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!fullName.trim() || fullName.trim().length < 3) {
      showToast(language === 'ar' ? 'الرجاء إدخال الإسم واللقب الكامل' : 'Please enter your full name.', 'error');
      return;
    }

    const cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      showToast(language === 'ar' ? 'الرجاء إدخال رقم هاتف تونسي صحيح (8 أرقام)' : 'Please enter a valid 8-digit Tunisian phone number.', 'error');
      return;
    }

    if (!cityName.trim() || cityName.trim().length < 2) {
      showToast(language === 'ar' ? 'الرجاء إدخال المدينة أو المعتمدية' : 'Please enter your city or delegation.', 'error');
      return;
    }

    if (!address.trim() || address.trim().length < 5) {
      showToast(language === 'ar' ? 'الرجاء إدخال العنوان الكامل للتوصيل' : 'Please enter your complete delivery street address.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      createOrder({
        fullName: fullName.trim(),
        phone: cleanPhone,
        governorate,
        city: cityName.trim(),
        address: address.trim(),
        notes: orderNotes.trim() || (alternatePhone ? `Alt: ${alternatePhone.trim()}` : undefined),
        whatsappOptIn: true
      });

      setIsSubmitting(false);
    } catch {
      setIsSubmitting(false);
      showToast(language === 'ar' ? 'وقع خطأ أثناء تسجيل الطلب، يرجى المحاولة ثانية.' : 'Failed to submit order. Please try again.', 'error');
    }
  };

  return (
    <div id="checkout-page" className="min-h-screen bg-[#FAF9F6] pt-8 pb-24 px-4 sm:px-6 lg:px-8 font-sans text-[#121212]">
      <div className="max-w-5xl mx-auto">
        {/* Checkout Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#121212]/10 text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-3 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#9E824C]" />
            <span>{t('badgeCod')} ({t('badgeCodDesc')})</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#121212] font-serif tracking-tight">
            {t('checkoutTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            {t('checkoutSubtitle')}
          </p>
        </div>

        {/* Form & Order Summary Layout */}
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Customer & Delivery Details Form (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Customer Info */}
            <div className="p-6 rounded-2xl bg-white border border-[#121212]/8 space-y-4 shadow-xs">
              <div className="flex items-center gap-3 pb-3 border-b border-[#121212]/8">
                <div className="w-6 h-6 rounded-full bg-[#121212] text-white flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h3 className="text-xs font-bold text-[#121212] uppercase tracking-wider font-serif">
                  {t('checkoutStep1')}
                </h3>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#121212] block mb-1.5">
                  {t('checkoutFullName')} <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <User className={`w-4 h-4 text-neutral-400 absolute ${isRTL ? 'right-3.5' : 'left-3.5'} top-3`} />
                  <input
                    id="checkout-fullname-input"
                    type="text"
                    required
                    placeholder={language === 'ar' ? 'مثال: كريم بن سالم' : 'e.g. Karim Ben Salem'}
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className={`w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl ${isRTL ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'} py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C] transition-colors`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#121212] block mb-1.5">
                    {t('checkoutPhone')} <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <Phone className={`w-4 h-4 text-neutral-400 absolute ${isRTL ? 'right-3.5' : 'left-3.5'} top-3`} />
                    <input
                      id="checkout-phone-input"
                      type="tel"
                      required
                      placeholder="55 123 456 / 98 123 456"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className={`w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C] font-mono`}
                    />
                  </div>
                  <span className="text-[10px] text-neutral-400 mt-1 block">
                    {language === 'ar' ? 'سنتصل بك لتأكيد الإرسال قبل خروج الليفرور.' : "We'll call or WhatsApp you to confirm before dispatch."}
                  </span>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#121212] block mb-1.5">
                    {t('checkoutAltPhone')}
                  </label>
                  <div className="relative">
                    <Phone className={`w-4 h-4 text-neutral-400 absolute ${isRTL ? 'right-3.5' : 'left-3.5'} top-3`} />
                    <input
                      id="checkout-alt-phone-input"
                      type="tel"
                      placeholder="Optional secondary phone"
                      value={alternatePhone}
                      onChange={e => setAlternatePhone(e.target.value)}
                      className={`w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C] font-mono`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Destination */}
            <div className="p-6 rounded-2xl bg-white border border-[#121212]/8 space-y-4 shadow-xs">
              <div className="flex items-center gap-3 pb-3 border-b border-[#121212]/8">
                <div className="w-6 h-6 rounded-full bg-[#121212] text-white flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <h3 className="text-xs font-bold text-[#121212] uppercase tracking-wider font-serif">
                  {t('checkoutStep2')}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#121212] block mb-1.5">
                    {t('checkoutGov')} <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className={`w-4 h-4 text-neutral-400 absolute ${isRTL ? 'right-3.5' : 'left-3.5'} top-3`} />
                    <select
                      id="checkout-governorate-select"
                      value={governorate}
                      onChange={e => setGovernorate(e.target.value)}
                      className={`w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C] cursor-pointer`}
                    >
                      {TUNISIAN_GOVERNORATES.map(gov => (
                        <option key={gov} value={gov}>
                          {gov}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#121212] block mb-1.5">
                    {t('checkoutCity')} <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="checkout-city-input"
                    type="text"
                    required
                    value={cityName}
                    onChange={e => setCityName(e.target.value)}
                    placeholder="e.g. La Marsa, Ennasr, Sousse Ville"
                    className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl px-4 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#121212] block mb-1.5">
                  {t('checkoutAddress')} <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="checkout-address-input"
                  rows={2}
                  required
                  placeholder={language === 'ar' ? 'الشارع، رقم العمارة أو المنزل، علامة مميزة قريبة' : 'Street name, building/residence number, landmark'}
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl px-4 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-600 block mb-1.5">
                  {t('checkoutNotes')}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Deliver afternoon after 3 PM"
                  value={orderNotes}
                  onChange={e => setOrderNotes(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-xl px-4 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#121212]/8 space-y-4 shadow-xs sticky top-24">
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-wider pb-3 border-b border-[#121212]/8 font-serif">
                {t('cartSummary')} ({cart.length})
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3 text-xs">
                    <img
                      src={item.product?.images?.front || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80'}
                      alt={item.product?.name || 'jiji Fahion Item'}
                      referrerPolicy="no-referrer"
                      className="w-12 h-14 object-cover rounded-md bg-[#FAF9F6] border border-[#121212]/6 shrink-0"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-[#121212] line-clamp-1 font-serif">{item.product?.name || 'jiji Fahion Piece'}</h4>
                      <p className="text-[11px] text-neutral-500">
                        {item.selectedColor} · {t('filterSize')} {item.selectedSize} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold font-mono tabular-nums text-[#121212]">
                      {(item.unitPrice || item.product?.price || 0) * item.quantity} {t('currency')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon Code Section */}
              <div className="pt-3 border-t border-[#121212]/8 space-y-2">
                <label className="text-xs font-semibold text-[#121212] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{t('checkoutPromoCode')}</span>
                </label>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
                    <span className="font-bold text-emerald-800 font-mono">
                      {appliedCoupon.code} (
                      {appliedCoupon.discountType === 'percentage'
                        ? `-${appliedCoupon.discountValue}%`
                        : `-${appliedCoupon.discountValue} ${t('currency')}`}
                      )
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs text-rose-600 font-bold hover:underline cursor-pointer"
                    >
                      {language === 'ar' ? 'حذف' : 'Remove'}
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      id="checkout-coupon-input"
                      type="text"
                      placeholder="JIJI10 / WELCOME5"
                      value={couponCodeInput}
                      onChange={e => setCouponCodeInput(e.target.value)}
                      className="flex-1 bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] uppercase font-mono focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="bg-[#121212] hover:bg-black text-white font-semibold px-4 py-2 rounded-lg text-xs uppercase transition-colors cursor-pointer"
                    >
                      {t('checkoutApply')}
                    </button>
                  </div>
                )}
              </div>

              {/* Totals Breakdown */}
              <div className="space-y-2 text-xs pt-3 border-t border-[#121212]/8">
                <div className="flex justify-between text-neutral-500">
                  <span>{t('cartSubtotal')}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#121212]">{cartSubtotal} {t('currency')}</span>
                </div>

                {appliedCoupon && discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>{language === 'ar' ? 'تخفيض كود البرومو' : 'Discount'} ({appliedCoupon.code})</span>
                    <span className="font-mono tabular-nums font-bold">
                      - {discountAmount} {t('currency')}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-500">
                  <span>{t('cartDelivery')}</span>
                  <span className="font-mono tabular-nums text-[#121212]">
                    {deliveryFee === 0 ? <strong className="text-emerald-700 font-semibold">{t('cartFreeDelivery')}</strong> : `${deliveryFee} ${t('currency')}`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-bold text-[#121212] pt-3 border-t border-[#121212]/8">
                  <span className="font-serif">{t('checkoutTotalDue')}</span>
                  <span className="font-mono tabular-nums text-xl">{cartTotal} {t('currency')}</span>
                </div>
              </div>

              {/* Master Confirmation CTA Button */}
              <button
                id="checkout-submit-order-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-4 px-6 rounded-xl text-xs uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>{language === 'ar' ? 'جاري تأكيد الطلب...' : 'CONFIRMING ORDER...'}</span>
                ) : (
                  <>
                    <span>{t('checkoutConfirmBtn')} — {cartTotal} {t('currency')}</span>
                    {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-neutral-500 leading-tight">
                {language === 'ar'
                  ? `بالضغط على تأكيد الطلب، توافق على استلام شحنتك ودفع ${cartTotal} د.ت نقداً عند التسليم.`
                  : `By clicking Confirm Order, you agree to receive your parcel via express courier and pay ${cartTotal} DT in cash upon delivery.`}
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
