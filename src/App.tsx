import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { NewArrivalsSection } from './components/home/NewArrivalsSection';
import { BestSellersSection } from './components/home/BestSellersSection';
import { BrandStorySection } from './components/home/BrandStorySection';
import { ShopTheLookSection } from './components/home/ShopTheLookSection';
import { WhyRaqiSection } from './components/home/WhyRaqiSection';
import { UgcInstagramSection } from './components/home/UgcInstagramSection';
import { ShopPage } from './components/shop/ShopPage';
import { ProductDetailPage } from './components/product/ProductDetailPage';
import { CartPage } from './components/cart/CartPage';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { OrderConfirmationPage } from './components/checkout/OrderConfirmationPage';
import { AboutPage } from './components/pages/AboutPage';
import { SizeGuidePage } from './components/pages/SizeGuidePage';
import { DeliveryExchangePage } from './components/pages/DeliveryExchangePage';
import { FaqPage } from './components/pages/FaqPage';
import { ContactPage } from './components/pages/ContactPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { CartDrawer } from './components/cart/CartDrawer';
import { SearchModal } from './components/common/SearchModal';
import { QuickViewModal } from './components/product/QuickViewModal';
import { SizeAssistantModal } from './components/product/SizeAssistantModal';
import { UserAccountModal } from './components/account/UserAccountModal';
import { WhatsAppFloatingButton } from './components/common/WhatsAppFloatingButton';
import { ToastContainer } from './components/common/ToastContainer';

const MainAppContent: React.FC = () => {
  const { currentPage } = useStore();

  const isAdminView = currentPage === 'admin';

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#121212] flex flex-col font-sans selection:bg-[#9E824C] selection:text-white">
      {/* Public Store Layout */}
      {!isAdminView && (
        <>
          <AnnouncementBar />
          <Header />
        </>
      )}

      {/* Main Page Routing */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection />
            <NewArrivalsSection />
            <BestSellersSection />
            <BrandStorySection />
            <ShopTheLookSection />
            <WhyRaqiSection />
            <UgcInstagramSection />
          </>
        )}

        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'product' && <ProductDetailPage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'checkout' && <CheckoutPage />}
        {currentPage === 'order-confirmation' && <OrderConfirmationPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'size-guide' && <SizeGuidePage />}
        {currentPage === 'delivery-exchange' && <DeliveryExchangePage />}
        {currentPage === 'faq' && <FaqPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>

      {!isAdminView && <Footer />}

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <SearchModal />
      <QuickViewModal />
      <SizeAssistantModal />
      <UserAccountModal />
      <WhatsAppFloatingButton />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}
