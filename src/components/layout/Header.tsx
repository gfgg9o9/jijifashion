import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { RaqiLogo } from '../common/RaqiLogo';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  SlidersHorizontal,
  ChevronRight,
  User,
  Truck,
  MessageCircle,
  Package
} from 'lucide-react';
import { PageRoute, ProductGender } from '../../types';

export const Header: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    totalCartCount,
    setIsCartDrawerOpen,
    setIsSearchOpen,
    setIsAccountModalOpen,
    setActiveAccountTab,
    userOrders,
    wishlist,
    selectedGender,
    setSelectedGender,
    setSelectedCategory,
    setIsWishlistFilter,
    t,
    language,
    isRTL
  } = useStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const activeDeliveriesCount = userOrders.filter(
    o => o.status === 'NEW' || o.status === 'CONFIRMED' || o.status === 'PREPARING' || o.status === 'SHIPPED'
  ).length;

  const handleNavClick = (page: PageRoute, category?: string, gender?: 'all' | ProductGender) => {
    setIsWishlistFilter(false);
    if (gender) {
      setSelectedGender(gender);
    } else if (page === 'shop' && category === 'All') {
      setSelectedGender('all');
    }
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWishlist = () => {
    setSelectedGender('all');
    setSelectedCategory('All');
    setIsWishlistFilter(true);
    setCurrentPage('shop');
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAccount = (tab: 'orders' | 'tracking' | 'profile' = 'orders') => {
    setActiveAccountTab(tab);
    setIsMobileMenuOpen(false);
    setIsAccountModalOpen(true);
  };

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#121212]/8 text-[#121212] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-4">
          {/* Left Zone: Mobile Menu Trigger + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-6">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#121212]/70 hover:text-[#121212] hover:bg-black/5 rounded-lg transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle navigation drawer"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              id="header-brand-logo-btn"
              onClick={() => handleNavClick('home')}
              className="group flex items-center cursor-pointer text-left focus:outline-none"
            >
              <RaqiLogo size="md" lightMode={true} />
            </button>
          </div>

          {/* Center Zone: Clean Desktop Navigation Links (Anti-pill, classic typography) */}
          <nav
            id="desktop-navigation"
            className="hidden lg:flex items-center gap-7 text-[12px] font-semibold uppercase tracking-[0.18em]"
          >
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('home')}
              className={`transition-colors relative py-2 cursor-pointer ${
                currentPage === 'home'
                  ? 'text-[#121212] font-bold border-b border-[#121212]'
                  : 'text-[#121212]/60 hover:text-[#121212]'
              }`}
            >
              {language === 'ar' ? 'الرئيسية' : 'Home'}
            </button>

            <button
              id="nav-link-shop-all"
              onClick={() => handleNavClick('shop', 'All', 'all')}
              className={`transition-colors relative py-2 cursor-pointer ${
                currentPage === 'shop' && selectedGender === 'all'
                  ? 'text-[#121212] font-bold border-b border-[#121212]'
                  : 'text-[#121212]/60 hover:text-[#121212]'
              }`}
            >
              {t('navShop')}
            </button>

            <button
              id="nav-link-women"
              onClick={() => handleNavClick('shop', 'All', 'women')}
              className={`transition-colors relative py-2 cursor-pointer ${
                currentPage === 'shop' && selectedGender === 'women'
                  ? 'text-[#121212] font-bold border-b border-[#121212]'
                  : 'text-[#121212]/60 hover:text-[#121212]'
              }`}
            >
              {t('navWomen')}
            </button>

            <button
              id="nav-link-men"
              onClick={() => handleNavClick('shop', 'All', 'men')}
              className={`transition-colors relative py-2 cursor-pointer ${
                currentPage === 'shop' && selectedGender === 'men'
                  ? 'text-[#121212] font-bold border-b border-[#121212]'
                  : 'text-[#121212]/60 hover:text-[#121212]'
              }`}
            >
              {t('navMen')}
            </button>

            <button
              id="nav-link-size-guide"
              onClick={() => handleNavClick('size-guide')}
              className={`transition-colors relative py-2 cursor-pointer ${
                currentPage === 'size-guide'
                  ? 'text-[#121212] font-bold border-b border-[#121212]'
                  : 'text-[#121212]/60 hover:text-[#121212]'
              }`}
            >
              {t('navSizeGuide')}
            </button>

            <button
              id="nav-link-delivery"
              onClick={() => handleNavClick('delivery-exchange')}
              className={`transition-colors relative py-2 cursor-pointer ${
                currentPage === 'delivery-exchange'
                  ? 'text-[#121212] font-bold border-b border-[#121212]'
                  : 'text-[#121212]/60 hover:text-[#121212]'
              }`}
            >
              {t('navDelivery')}
            </button>
          </nav>

          {/* Right Zone: Language Switcher, Search, Account (My Orders), Wishlist, Bag, Admin */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Multi-language Selector */}
            <div className="hidden sm:block">
              <LanguageSwitcher variant="header" />
            </div>

            {/* Search Trigger */}
            <button
              id="search-trigger-btn"
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 text-[#121212]/70 hover:text-[#121212] hover:bg-black/5 rounded-full transition-colors flex items-center gap-1.5 text-xs cursor-pointer min-w-[40px] min-h-[40px] justify-center"
              aria-label="Search jiji Fahion products"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <span className="hidden md:inline text-neutral-400 font-mono text-[10px]">⌘K</span>
            </button>

            {/* My Account & My Orders Trigger */}
            <button
              id="account-trigger-btn"
              onClick={() => handleOpenAccount('orders')}
              className="relative p-2.5 text-[#121212]/70 hover:text-[#121212] hover:bg-black/5 rounded-full transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="My Account and Orders"
              title={`${t('myAccount')} & ${t('myOrders')}`}
            >
              <User className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {activeDeliveriesCount > 0 ? (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#9E824C] ring-2 ring-white" />
              ) : userOrders.length > 0 ? (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-600 ring-2 ring-white" />
              ) : null}
            </button>

            {/* Wishlist */}
            <button
              id="wishlist-trigger-btn"
              onClick={handleOpenWishlist}
              className="relative p-2.5 text-[#121212]/70 hover:text-[#121212] hover:bg-black/5 rounded-full transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Wishlist items"
            >
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#121212] text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Bag Trigger */}
            <button
              id="cart-trigger-btn"
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2 bg-[#121212] hover:bg-[#222222] text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all duration-200 group text-[11px] font-semibold tracking-wider shadow-sm cursor-pointer ml-1"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-white/90" />
              <span>{t('cartTitle')} ({totalCartCount})</span>
            </button>

            {/* Admin Management Toggle */}
            <button
              id="admin-nav-toggle-btn"
              onClick={() => handleNavClick(currentPage === 'admin' ? 'home' : 'admin')}
              className={`hidden sm:flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                currentPage === 'admin'
                  ? 'bg-[#121212] text-white border-[#121212]'
                  : 'bg-transparent text-[#121212]/60 border-neutral-300 hover:border-black hover:text-[#121212]'
              }`}
              title="Admin Back-Office"
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>{currentPage === 'admin' ? (language === 'ar' ? 'المتجر' : 'Store') : t('navAdmin')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MOBILE LEFT SIDEBAR DRAWER (REFINED CLASSIC LUXURY DESIGN)   */}
      {/* ============================================================ */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex overflow-hidden">
          {/* Subtle Dark Backdrop */}
          <div
            id="mobile-nav-backdrop"
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
          />

          {/* Left Sliding Sidebar Panel */}
          <aside
            id="mobile-left-sidebar"
            className={`relative z-10 w-[310px] sm:w-[350px] max-w-[86vw] h-full bg-[#FAF9F6] text-[#121212] shadow-2xl flex flex-col justify-between overflow-hidden border-r border-[#121212]/10 animate-in ${
              isRTL ? 'slide-in-from-right ml-auto border-l border-r-0' : 'slide-in-from-left mr-auto border-r'
            } duration-300`}
          >
            {/* Drawer Header: Brand + Clean Close */}
            <div className="px-5 py-4 border-b border-[#121212]/8 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <RaqiLogo size="sm" lightMode={true} />
                <div className="flex flex-col">
                  <span className="text-[11px] font-serif font-bold tracking-wider text-[#121212]">
                    jiji Fahion
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-neutral-400">
                    Tunis · Atelier
                  </span>
                </div>
              </div>
              <button
                id="close-mobile-menu-btn"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Drawer Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {/* FEATURE 1: USER ACCOUNT & "MY ORDERS" HERO CARD */}
              <div
                onClick={() => handleOpenAccount('orders')}
                className="p-4 rounded-xl bg-white border border-[#121212]/10 space-y-3 cursor-pointer hover:border-[#9E824C] transition-all shadow-xs group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#121212] text-white flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-[#C8B38A]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                        {t('myOrders')} & {t('myAccount')}
                      </h4>
                      <p className="text-[11px] text-neutral-500">
                        {language === 'ar' ? 'تتبع التوصيل والطلبيات' : 'Track pending deliveries & history'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-[#121212] transition-colors" />
                </div>

                {activeDeliveriesCount > 0 ? (
                  <div className="pt-2.5 border-t border-[#121212]/6 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-[#9E824C] font-semibold">
                      <Truck className="w-3.5 h-3.5" />
                      {activeDeliveriesCount} {language === 'ar' ? 'طلبية في الطريق' : 'Active Delivery'}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-neutral-400">
                      Live Status
                    </span>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-[#121212]/6 flex items-center justify-between text-[11px] text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Package className="w-3 h-3 text-[#9E824C]" />
                      <span>{language === 'ar' ? 'دفع عند الاستلام كاش' : 'Cash on Delivery (Tunisia)'}</span>
                    </span>
                    <span className="text-[10px] font-medium text-[#121212] underline">
                      {language === 'ar' ? 'دخول' : 'View'}
                    </span>
                  </div>
                )}
              </div>

              {/* SECTION: PRIMARY NAVIGATION */}
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400 pb-2 border-b border-[#121212]/8 mb-2">
                  {language === 'ar' ? 'أقسام المتجر' : 'Collection'}
                </div>

                <button
                  id="mobile-nav-home"
                  onClick={() => handleNavClick('home')}
                  className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    currentPage === 'home'
                      ? 'bg-white text-[#121212] shadow-xs font-black'
                      : 'text-neutral-700 hover:text-black hover:bg-white/60'
                  }`}
                >
                  <span>{language === 'ar' ? 'الرئيسية' : 'Home'}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                <button
                  id="mobile-nav-collection"
                  onClick={() => handleNavClick('shop', 'All', 'all')}
                  className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    currentPage === 'shop' && selectedGender === 'all'
                      ? 'bg-white text-[#121212] shadow-xs font-black'
                      : 'text-neutral-700 hover:text-black hover:bg-white/60'
                  }`}
                >
                  <span>{t('navShop')}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1 pb-2">
                  <button
                    id="mobile-nav-women"
                    onClick={() => handleNavClick('shop', 'All', 'women')}
                    className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                      currentPage === 'shop' && selectedGender === 'women'
                        ? 'bg-[#121212] text-white border-[#121212]'
                        : 'bg-white text-[#121212] border-[#121212]/12 hover:border-[#121212]'
                    }`}
                  >
                    {t('navWomen')}
                  </button>
                  <button
                    id="mobile-nav-men"
                    onClick={() => handleNavClick('shop', 'All', 'men')}
                    className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                      currentPage === 'shop' && selectedGender === 'men'
                        ? 'bg-[#121212] text-white border-[#121212]'
                        : 'bg-white text-[#121212] border-[#121212]/12 hover:border-[#121212]'
                    }`}
                  >
                    {t('navMen')}
                  </button>
                </div>

                {/* Subcategories */}
                <div className="ps-3 pe-1 py-1 space-y-1 border-s border-[#121212]/10 ms-2">
                  <button
                    onClick={() => handleNavClick('shop', 'Blazers & Coats', 'women')}
                    className="w-full flex items-center justify-between py-2 px-2.5 rounded-md text-xs text-neutral-600 hover:text-black hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'بلايزر ومعاطف النساء' : "Women's Blazers & Coats"}</span>
                    <span className="text-[10px] font-mono text-neutral-400">149 DT</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('shop', 'Dresses & Sets', 'women')}
                    className="w-full flex items-center justify-between py-2 px-2.5 rounded-md text-xs text-neutral-600 hover:text-black hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'فساتين وأطقم النساء' : "Women's Dresses & Sets"}</span>
                    <span className="text-[10px] font-mono text-neutral-400">119 DT</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('shop', 'Overshirts', 'men')}
                    className="w-full flex items-center justify-between py-2 px-2.5 rounded-md text-xs text-neutral-600 hover:text-black hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'سورتيشات الرجال' : "Men's Overshirts"}</span>
                    <span className="text-[10px] font-mono text-neutral-400">89 DT</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('shop', 'T-Shirts', 'all')}
                    className="w-full flex items-center justify-between py-2 px-2.5 rounded-md text-xs text-neutral-600 hover:text-black hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'تريكوات بوكسي (للجنسين)' : 'Unisex Boxy Tees'}</span>
                    <span className="text-[10px] font-mono text-neutral-400">49 DT</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('shop', 'Pants', 'all')}
                    className="w-full flex items-center justify-between py-2 px-2.5 rounded-md text-xs text-neutral-600 hover:text-black hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'سراول مفصّلة' : 'Tailored & Wide Pants'}</span>
                    <span className="text-[10px] font-mono text-neutral-400">95 DT</span>
                  </button>
                </div>
              </div>

              {/* SECTION: ASSISTANCE & CUSTOMER CARE */}
              <div className="space-y-1 pt-2">
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400 pb-2 border-b border-[#121212]/8 mb-2">
                  {t('footerCustomerCare')}
                </div>

                <button
                  id="mobile-nav-size-guide"
                  onClick={() => handleNavClick('size-guide')}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg text-xs font-medium text-neutral-700 hover:text-black hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{t('navSizeGuide')}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                <button
                  id="mobile-nav-delivery"
                  onClick={() => handleNavClick('delivery-exchange')}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg text-xs font-medium text-neutral-700 hover:text-black hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{t('navDelivery')} & COD</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                <button
                  id="mobile-nav-about"
                  onClick={() => handleNavClick('about')}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg text-xs font-medium text-neutral-700 hover:text-black hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{t('navAbout')}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                <button
                  id="mobile-nav-faq"
                  onClick={() => handleNavClick('faq')}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg text-xs font-medium text-neutral-700 hover:text-black hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{t('navFaq')}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                <button
                  id="mobile-nav-contact"
                  onClick={() => handleNavClick('contact')}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg text-xs font-medium text-neutral-700 hover:text-black hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{t('navContact')}</span>
                  <ChevronRight className={`w-3.5 h-3.5 text-neutral-300 ${isRTL ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            {/* Drawer Bottom Footer (Language, WhatsApp Concierge & Admin) */}
            <div className="p-4 border-t border-[#121212]/8 bg-white space-y-2.5">
              {/* Language Selector */}
              <div className="p-2 rounded-xl bg-[#FAF9F6] border border-[#121212]/8">
                <LanguageSwitcher variant="mobile" />
              </div>

              {/* Direct WhatsApp Concierge Support */}
              <a
                href="https://wa.me/21655123456?text=Bonjour%20jiji%20Fahion%2C%20je%20souhaite%20suivre%20ma%20commande"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-black text-white py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C8B38A]" />
                <span>WhatsApp Concierge</span>
              </a>

              {/* Admin Back-Office Toggle */}
              <button
                id="mobile-nav-admin"
                onClick={() => handleNavClick('admin')}
                className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-neutral-100 text-neutral-500 hover:text-black py-2 rounded-xl text-[11px] font-medium tracking-wide transition-colors"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>{t('navAdmin')} Dashboard</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
