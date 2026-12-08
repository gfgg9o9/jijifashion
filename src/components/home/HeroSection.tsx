import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import heroMenWomenImg from '../../assets/images/hero_men_women_editorial_1796304162919.jpg';
import { ProductGender } from '../../types';

export const HeroSection: React.FC = () => {
  const { setCurrentPage, setSelectedCategory, setSelectedGender, t, isRTL, language } = useStore();

  const handleShopGender = (gender: 'all' | ProductGender) => {
    setSelectedGender(gender);
    setSelectedCategory('All');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#121212]"
    >
      {/* Background Image with Cinematic Editorial Filter */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMenWomenImg}
          alt="jiji Fahion Men's and Women's Fashion Editorial"
          className="w-full h-full object-cover object-[center_22%] filter brightness-[0.45] contrast-[1.08]"
        />
        {/* Layered Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-[#121212]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/60 via-transparent to-[#121212]/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 flex flex-col items-center">
        {/* Clean Editorial Kicker (Unboxed metadata with typographic separators) */}
        <div className="mb-5 flex items-center gap-2 text-white/85 text-[11px] sm:text-xs tracking-[0.25em] uppercase font-semibold">
          <span>{t('heroPretitle')}</span>
          <span aria-hidden="true" className="text-[#C8B38A]">·</span>
          <span>{language === 'ar' ? 'تونس العاصمة' : 'Tunis Atelier'}</span>
        </div>

        {/* Brand Headline (Classic Editorial Serif) */}
        <h1 className="font-serif font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.08] max-w-4xl drop-shadow-xs">
          {t('heroTitle')} <span className="italic font-normal text-[#E5D5B5]">{t('heroTitleAccent')}</span>
        </h1>

        {/* Positioning Subhead */}
        <p className="mt-5 text-sm sm:text-base md:text-lg text-neutral-200 font-light max-w-2xl leading-relaxed tracking-wide">
          {t('heroSubtitle')}
        </p>

        {/* Action CTAs: Shop Women & Shop Men */}
        <div className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            id="hero-shop-women-btn"
            onClick={() => handleShopGender('women')}
            className="w-full sm:w-auto min-w-[210px] bg-white hover:bg-[#FAF9F6] text-[#121212] font-semibold px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{t('shopWomenCta')}</span>
            {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>

          <button
            id="hero-shop-men-btn"
            onClick={() => handleShopGender('men')}
            className="w-full sm:w-auto min-w-[210px] bg-[#9E824C] hover:bg-[#8B713E] text-white font-semibold px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{t('shopMenCta')}</span>
            {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>

          <button
            id="hero-shop-collection-btn"
            onClick={() => handleShopGender('all')}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] transition-all backdrop-blur-xs cursor-pointer"
          >
            {t('heroCta')}
          </button>
        </div>

        {/* Live Reassurance Pillars in Hero (Anti-slop, clean typography) */}
        <div className="mt-14 pt-8 border-t border-white/12 grid grid-cols-2 md:grid-cols-3 gap-6 text-left w-full max-w-2xl text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#C8B38A]" />
            </div>
            <div className="leading-tight">
              <span className="text-white font-bold block uppercase tracking-wider">{t('badgeCod')}</span>
              <span className="text-neutral-300 text-[11px]">{t('badgeCodDesc')}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4 text-white" />
            </div>
            <div className="leading-tight">
              <span className="text-white font-bold block uppercase tracking-wider">{t('badgeDelivery')}</span>
              <span className="text-neutral-300 text-[11px]">{t('badgeDeliveryDesc')}</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4 text-white" />
            </div>
            <div className="leading-tight">
              <span className="text-white font-bold block uppercase tracking-wider">{t('badgeExchange')}</span>
              <span className="text-neutral-300 text-[11px]">{t('badgeExchangeDesc')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
