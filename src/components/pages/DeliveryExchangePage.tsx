import React from 'react';
import { Truck, ShieldCheck, RefreshCw, MessageCircle } from 'lucide-react';
import { TUNISIAN_GOVERNORATES } from '../../data/mockData';
import { useStore } from '../../context/StoreContext';

export const DeliveryExchangePage: React.FC = () => {
  const { language } = useStore();

  return (
    <div id="delivery-exchange-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-10 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#9E824C] uppercase tracking-[0.25em] block">
            {language === 'ar' ? 'التوصيل والثقة في تونس' : 'Tunisia Logistics & Trust'}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#121212] tracking-tight font-serif">
            {language === 'ar' ? 'سياسة التوصيل والتبديل' : 'Delivery & Exchange Policy'}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto leading-relaxed">
            {language === 'ar'
              ? 'كل ما تحتاج معرفته حول التوصيل السريع، الدفع عند الاستلام كاش، وضمان التبديل السهل خلال 7 أيام.'
              : 'Everything you need to know about our fast delivery, Cash on Delivery payments, and straightforward 7-day exchange guarantee.'}
          </p>
        </div>

        {/* 3 Core Guarantee Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#121212]/10 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#121212] font-serif uppercase tracking-wider">Cash on Delivery</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Paiement à la livraison. You pay only when the delivery driver hands you your package in person.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#121212]/10 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#121212]/10 text-[#121212] flex items-center justify-center">
              <Truck className="w-5 h-5 text-[#9E824C]" />
            </div>
            <h3 className="text-sm font-bold text-[#121212] font-serif uppercase tracking-wider">24–48h Delivery</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Express door-to-door courier service across all 24 governorates of Tunisia.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#121212]/10 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#121212]/10 text-[#9E824C] flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#121212] font-serif uppercase tracking-wider">7-Day Free Exchange</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Wrong size? We send a replacement size right to your door with courier exchange.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-6">
          {/* Section 1: Delivery Rates & Timelines */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#121212]/10 space-y-4 shadow-xs">
            <h3 className="text-lg font-bold text-[#121212] font-serif tracking-tight">
              1. Delivery Timelines &amp; Fees
            </h3>
            <div className="space-y-3 text-xs text-neutral-600 leading-relaxed">
              <p>
                • <strong className="text-[#121212]">Delivery Fee:</strong> Flat rate of <strong className="text-[#121212]">7 DT</strong> across all regions. Orders equal to or exceeding <strong className="text-[#9E824C]">150 DT</strong> enjoy <strong className="text-emerald-700">FREE EXPRESS DELIVERY</strong>.
              </p>
              <p>
                • <strong className="text-[#121212]">Grand Tunis &amp; Coastal Hubs (Tunis, Ariana, Ben Arous, Manouba, Nabeul, Sousse, Monastir, Sfax, Bizerte):</strong> 24 to 48 hours.
              </p>
              <p>
                • <strong className="text-[#121212]">Interior &amp; Southern Governorates (Kairouan, Gafsa, Gabès, Medenine, Tozeur, etc.):</strong> 48 to 72 hours.
              </p>
              <p>
                • <strong className="text-[#121212]">Phone Confirmation:</strong> Our team calls each customer before sending the order to verify address availability and avoid unsuccessful delivery attempts.
              </p>
            </div>
          </div>

          {/* Section 2: 7-Day Exchange Step-by-Step */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#121212]/10 space-y-4 shadow-xs">
            <h3 className="text-lg font-bold text-[#121212] font-serif tracking-tight">
              2. How to Request a Size Exchange
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-600">
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 space-y-1.5">
                <span className="text-[#9E824C] font-bold font-mono text-xs tracking-wider">STEP 1</span>
                <h4 className="font-bold text-[#121212]">Send WhatsApp message</h4>
                <p className="text-neutral-500 text-[11px] leading-relaxed">
                  Message our support team on WhatsApp (+216 55 123 456) with your order number and desired replacement size.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 space-y-1.5">
                <span className="text-[#9E824C] font-bold font-mono text-xs tracking-wider">STEP 2</span>
                <h4 className="font-bold text-[#121212]">We prepare new item</h4>
                <p className="text-neutral-500 text-[11px] leading-relaxed">
                  We inspect and package the new size immediately and dispatch it with our courier partner.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 space-y-1.5">
                <span className="text-[#9E824C] font-bold font-mono text-xs tracking-wider">STEP 3</span>
                <h4 className="font-bold text-[#121212]">Doorstep Swap</h4>
                <p className="text-neutral-500 text-[11px] leading-relaxed">
                  The courier arrives at your door. You hand over the previous item (unworn, with original tag) and receive the new size.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Covered Governorates */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#121212]/10 space-y-4 shadow-xs">
            <h3 className="text-lg font-bold text-[#121212] font-serif tracking-tight">
              3. All 24 Tunisian Governorates Covered
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {TUNISIAN_GOVERNORATES.map(gov => (
                <span
                  key={gov}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#121212]/8 text-xs text-neutral-700 font-medium"
                >
                  ✓ {gov}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* WhatsApp Banner */}
        <div className="p-6 rounded-2xl bg-[#121212] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-serif">Have a specific question about your location?</h4>
              <p className="text-xs text-neutral-400">Our customer team is available everyday from 9 AM to 9 PM.</p>
            </div>
          </div>
          <a
            href="https://wa.me/21655123456?text=Bonjour%20jiji%20Fahion,%20j’ai%20une%20question%20sur%20la%20livraison."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider whitespace-nowrap shadow-md transition-colors"
          >
            Chat with Support
          </a>
        </div>
      </div>
    </div>
  );
};
