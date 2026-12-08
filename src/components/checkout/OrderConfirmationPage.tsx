import React from 'react';
import { useStore } from '../../context/StoreContext';
import {
  CheckCircle2,
  PhoneCall,
  Truck,
  MessageCircle,
  Package,
  ArrowRight,
  ArrowLeft,
  ShieldCheck
} from 'lucide-react';

export const OrderConfirmationPage: React.FC = () => {
  const { currentOrder: storeCurrentOrder, lastConfirmedOrder, orders, setCurrentPage, openOrderTracker, language, isRTL, t } = useStore();
  const currentOrder = lastConfirmedOrder || storeCurrentOrder || orders[0];

  if (!currentOrder) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-[#FAF9F6] font-sans">
        <h2 className="text-xl font-bold text-[#121212] font-serif mb-2">No active order found</h2>
        <p className="text-xs text-neutral-500 mb-6">Looks like you haven't placed an order in this session.</p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-[#121212] hover:bg-black text-white font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider cursor-pointer shadow-xs"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  const customerName = currentOrder.customer?.fullName || currentOrder.customer?.name || 'Valued Client';
  const customerPhone = currentOrder.customer?.phone || '';
  const customerAddress = currentOrder.customer?.address || '';
  const customerCity = currentOrder.customer?.city || '';

  const whatsappMessage = `Bonjour jiji Fahion, je viens de passer la commande #${currentOrder.orderNumber}. Nom: ${customerName}, Total: ${currentOrder.total} DT.`;
  const whatsappUrl = `https://wa.me/21655123456?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div id="order-confirmation-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-8 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Success Banner Card (Classic Luxury Aesthetic) */}
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#121212]/10 text-center space-y-4 shadow-sm relative overflow-hidden">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-1">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <span className="text-xs font-semibold text-emerald-800 uppercase tracking-[0.25em]">
            Order Confirmed · Commande Validée
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#121212] font-serif tracking-tight">
            Thank you, {customerName}!
          </h1>

          <div className="inline-flex items-center gap-2 bg-[#FAF9F6] border border-[#121212]/10 px-4 py-1.5 rounded-full text-xs font-mono font-bold text-[#121212]">
            <span className="text-neutral-500 uppercase">Order Reference:</span>
            <span className="text-[#9E824C]">#{currentOrder.orderNumber}</span>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 max-w-lg mx-auto text-xs text-neutral-600 space-y-2 mt-4 text-left">
            <div className="flex items-center gap-2 font-semibold text-[#121212]">
              <PhoneCall className="w-4 h-4 text-[#9E824C]" />
              <span>Next Step: Phone Call Confirmation</span>
            </div>
            <p className="text-neutral-500 leading-relaxed text-[11px]">
              Our dispatch team will call you at <strong className="text-[#121212] font-mono">{customerPhone}</strong> to confirm your address and preferred delivery window before courier departure.
            </p>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#121212]/10 space-y-6 shadow-sm">
          <h3 className="text-xs font-bold text-[#121212] uppercase tracking-wider pb-3 border-b border-[#121212]/8 flex items-center gap-2 font-serif">
            <Package className="w-4 h-4 text-neutral-400" />
            <span>Order Summary & Delivery Destination</span>
          </h3>

          {/* Delivery Details Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 space-y-1">
              <span className="text-neutral-400 uppercase text-[10px] font-bold block tracking-wider">
                Delivery Address (Tunisia)
              </span>
              <p className="text-[#121212] font-semibold">{customerAddress}</p>
              <p className="text-neutral-500">{customerCity}, Tunisie</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 space-y-1">
              <span className="text-neutral-400 uppercase text-[10px] font-bold block tracking-wider">
                Payment on Arrival (COD Cash)
              </span>
              <p className="text-2xl font-bold text-[#121212] font-mono tabular-nums">{currentOrder.total} {t('currency')}</p>
              <p className="text-emerald-700 text-[11px] font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pay cash directly to courier at your door</span>
              </p>
            </div>
          </div>

          {/* Items Purchased List */}
          <div className="space-y-3 pt-2">
            <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
              Items ({currentOrder.items.length})
            </span>

            {(currentOrder.items || []).map((item, idx) => {
              const pName = item.productName || item.product?.name || 'jiji Fahion Item';
              const pImg = item.image || item.product?.images?.front || '';
              const pColor = item.color || item.selectedColor || '';
              const pSize = item.size || item.selectedSize || '';
              const pPrice = item.price || item.product?.price || 0;

              return (
                <div
                  key={item.id || `order-item-${idx}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F6] border border-[#121212]/6 text-xs"
                >
                  <div className="flex items-center gap-3">
                    {pImg && (
                      <img
                        src={pImg}
                        alt={pName}
                        className="w-12 h-14 object-cover rounded-md bg-white border border-[#121212]/8"
                      />
                    )}
                    <div>
                      <h4 className="font-bold text-[#121212] font-serif">{pName}</h4>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        Color: {pColor} · Size: {pSize} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold font-mono tabular-nums text-[#121212]">
                    {pPrice * item.quantity} {t('currency')}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Subtotal / Shipping / Total calculation */}
          <div className="pt-4 border-t border-[#121212]/8 space-y-2 text-xs">
            <div className="flex justify-between text-neutral-500">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums text-[#121212] font-medium">{currentOrder.subtotal} {t('currency')}</span>
            </div>
            {((currentOrder.discountAmount ?? currentOrder.discount ?? 0) > 0) && (
              <div className="flex justify-between text-emerald-700">
                <span>Coupon Discount {currentOrder.couponCode ? `(${currentOrder.couponCode})` : ''}</span>
                <span className="font-mono tabular-nums font-bold">- {currentOrder.discountAmount ?? currentOrder.discount} {t('currency')}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-500">
              <span>Delivery Fee</span>
              <span className="font-mono tabular-nums text-[#121212]">
                {currentOrder.deliveryFee === 0 ? 'FREE' : `${currentOrder.deliveryFee} ${t('currency')}`}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#121212] pt-2 border-t border-[#121212]/8">
              <span className="font-serif">Total Due upon Delivery</span>
              <span className="font-mono tabular-nums text-xl">{currentOrder.total} {t('currency')}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            id="order-confirm-track-btn"
            onClick={() => openOrderTracker(currentOrder)}
            className="flex-1 bg-[#121212] hover:bg-black text-white font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <Truck className="w-4 h-4 text-[#C8B38A]" />
            <span>{language === 'ar' ? 'تتبع مسار التوصيل في حسابي' : 'Track Delivery in My Orders'}</span>
          </button>

          <a
            id="order-confirm-whatsapp-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-white hover:bg-[#FAF9F6] text-[#121212] border border-[#121212]/15 font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-2xs"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Notify on WhatsApp</span>
          </a>

          <button
            id="order-confirm-continue-shopping-btn"
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex-1 bg-white hover:bg-[#FAF9F6] border border-[#121212]/15 text-[#121212] font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
          >
            <span>Continue Shopping</span>
            {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
