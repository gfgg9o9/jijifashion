import React from 'react';
import { useStore } from '../../context/StoreContext';
import { RaqiLogo } from '../common/RaqiLogo';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { Instagram, Facebook, ShieldCheck, Truck, RefreshCw, MessageSquare } from 'lucide-react';
import { PageRoute } from '../../types';

export const Footer: React.FC = () => {
  const { setCurrentPage, setSelectedCategory, setSelectedGender, setIsAccountModalOpen, setActiveAccountTab, t, language } = useStore();

  const handleNav = (page: PageRoute, category?: string, gender?: 'all' | 'men' | 'women' | 'unisex') => {
    if (gender) {
      setSelectedGender(gender);
    } else if (page === 'shop' && category === 'All') {
      setSelectedGender('all');
    }
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenOrders = () => {
    setActiveAccountTab('orders');
    setIsAccountModalOpen(true);
  };

  return (
    <footer id="main-footer" className="bg-white border-t border-[#121212]/8 text-[#121212] font-sans">
      {/* Brand Reassurance Bar (Classic Luxury Styling) */}
      <div className="border-b border-[#121212]/8 py-8 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#121212]/8 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#C8B38A]" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-[#121212] uppercase tracking-wider">{t('badgeCod')}</h5>
              <p className="text-[11px] text-neutral-500">{t('badgeCodDesc')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#121212]/8 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center text-white shrink-0">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-[#121212] uppercase tracking-wider">{t('badgeDelivery')}</h5>
              <p className="text-[11px] text-neutral-500">{t('badgeDeliveryDesc')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#121212]/8 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center text-white shrink-0">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-[#121212] uppercase tracking-wider">{t('badgeExchange')}</h5>
              <p className="text-[11px] text-neutral-500">{t('badgeExchangeDesc')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#121212]/8 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center text-white shrink-0">
              <MessageSquare className="w-5 h-5 text-[#C8B38A]" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                {language === 'ar' ? 'خدمة حرفاء تونسية' : 'Tunisian Support'}
              </h5>
              <p className="text-[11px] text-neutral-500">
                {language === 'ar' ? 'نصائح مباشرة على الواتساب' : 'Direct WhatsApp size & delivery advice'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <RaqiLogo size="lg" lightMode={true} />
            <p className="text-xs text-neutral-600 leading-relaxed max-w-sm pt-1">
              {t('footerAboutText')}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] font-bold text-[#121212] uppercase tracking-widest">
                {language === 'ar' ? 'المقر:' : 'Atelier:'}
              </span>
              <span className="text-xs text-neutral-600">{t('footerContactText')}</span>
            </div>
            {/* Language Switcher in Footer */}
            <div className="pt-2">
              <LanguageSwitcher variant="footer" />
            </div>
          </div>

          {/* Shop Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em] font-serif">
              {t('footerQuickLinks')}
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-600">
              <li>
                <button
                  onClick={() => handleNav('shop', 'All', 'all')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {t('navShop')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'All', 'women')}
                  className="hover:text-black transition-colors cursor-pointer font-medium text-[#121212]"
                >
                  {t('shopWomenCta')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'All', 'men')}
                  className="hover:text-black transition-colors cursor-pointer font-medium text-[#121212]"
                >
                  {t('shopMenCta')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Dresses & Sets', 'women')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {language === 'ar' ? 'فساتين وأطقم (Dresses & Sets)' : 'Dresses & Co-ord Sets'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Overshirts', 'men')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {language === 'ar' ? 'سورتيشات (Overshirts)' : 'Essential Overshirts'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Pants', 'all')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {language === 'ar' ? 'سراول مفصّلة (Pants)' : 'Tailored & Wide Pants'}
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care with My Orders */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em] font-serif">
              {t('footerCustomerCare')}
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-600">
              <li>
                <button
                  onClick={handleOpenOrders}
                  className="text-[#9E824C] font-bold hover:underline transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t('trackOrders')} & {t('myOrders')}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('size-guide')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {t('navSizeGuide')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('delivery-exchange')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {t('navDelivery')} & COD
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('faq')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {t('navFaq')}
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Socials */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em] font-serif">
              {language === 'ar' ? 'الشركة والتواصل' : 'Company'}
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-600">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {t('navAbout')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  {t('navContact')}
                </button>
              </li>
            </ul>

            <div className="pt-3 space-y-2">
              <h5 className="text-[11px] font-bold text-[#121212] uppercase tracking-widest">
                {language === 'ar' ? 'تابعنا' : 'Follow jiji Fahion'}
              </h5>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#FAF9F6] hover:bg-[#121212] border border-[#121212]/10 hover:border-black flex items-center justify-center text-[#121212] hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#FAF9F6] hover:bg-[#121212] border border-[#121212]/10 hover:border-black flex items-center justify-center text-[#121212] hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Classic Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#121212]/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <span>© 2026 {t('siteTitle')}.</span>
            <span aria-hidden="true">·</span>
            <span>All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span className="font-serif italic">{language === 'ar' ? 'تونس' : 'Tunisia'}</span>
          </div>

          <div className="flex items-center gap-6 text-[11px]">
            <button onClick={() => handleNav('delivery-exchange')} className="hover:text-black cursor-pointer">
              {t('navDelivery')}
            </button>
            <button onClick={() => handleNav('contact')} className="hover:text-black cursor-pointer">
              {t('navContact')}
            </button>
            <button onClick={handleOpenOrders} className="hover:text-black cursor-pointer font-medium text-[#121212]">
              {t('myOrders')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
