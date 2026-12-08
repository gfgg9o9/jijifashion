import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  PhoneCall,
  AlertCircle,
  X,
  Search,
  Copy,
  MapPin,
  User,
  MessageCircle,
  Calendar,
  Check,
  ShieldCheck
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { TUNISIAN_GOVERNORATES } from '../../data/mockData';

export const UserAccountModal: React.FC = () => {
  const {
    isAccountModalOpen,
    setIsAccountModalOpen,
    userOrders,
    orders,
    products,
    selectedOrderForTracking,
    setSelectedOrderForTracking,
    activeAccountTab,
    setActiveAccountTab,
    savedProfile,
    saveProfile,
    phoneLookupQuery,
    setPhoneLookupQuery,
    lookupOrders,
    showToast,
    t,
    language,
    isRTL
  } = useStore();

  const [orderFilter, setOrderFilter] = useState<'ALL' | 'ACTIVE' | 'COMPLETED'>('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Profile Form state
  const [profileName, setProfileName] = useState(savedProfile?.fullName || '');
  const [profilePhone, setProfilePhone] = useState(savedProfile?.phone || '');
  const [profileGov, setProfileGov] = useState(savedProfile?.governorate || 'Tunis');
  const [profileCity, setProfileCity] = useState(savedProfile?.city || '');
  const [profileAddress, setProfileAddress] = useState(savedProfile?.address || '');

  useEffect(() => {
    if (savedProfile) {
      setProfileName(savedProfile.fullName || savedProfile.name || '');
      setProfilePhone(savedProfile.phone || '');
      setProfileGov(savedProfile.governorate || 'Tunis');
      setProfileCity(savedProfile.city || '');
      setProfileAddress(savedProfile.address || '');
    }
  }, [savedProfile]);

  if (!isAccountModalOpen) return null;

  // Active tracking order: either explicitly chosen, or first pending order, or first available order
  const trackingOrder: Order | null =
    selectedOrderForTracking ||
    userOrders.find(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED' && o.status !== 'RETURNED') ||
    userOrders[0] ||
    orders[0] ||
    null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    showToast(language === 'ar' ? `تم نسخ رقم الطلبية: ${text}` : `Order #${text} copied to clipboard`, 'info');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setPhoneLookupQuery(searchInput.trim());
    const matches = lookupOrders(searchInput.trim());
    if (matches.length > 0) {
      showToast(
        language === 'ar'
          ? `لقينا ${matches.length} طلبيات متطابقة مع بحثك!`
          : `Found ${matches.length} matching order(s)!`,
        'success'
      );
    } else {
      showToast(
        language === 'ar'
          ? 'ما لقينا حتى طلبية مطابقة للنيمرو أو الريفيرونس.'
          : 'No orders found matching that query.',
        'info'
      );
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    saveProfile({
      fullName: profileName.trim(),
      phone: profilePhone.trim(),
      governorate: profileGov,
      city: profileCity.trim(),
      address: profileAddress.trim()
    });
  };

  const handleTrackSpecificOrder = (order: Order) => {
    setSelectedOrderForTracking(order);
    setActiveAccountTab('tracking');
  };

  // Helper for delivery steps (0 to 4)
  const getDeliveryStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'NEW':
      case 'UNCONFIRMED':
        return 0; // Order Placed
      case 'CONFIRMED':
        return 1; // Phone Confirmation
      case 'PREPARING':
        return 2; // Atelier Packing
      case 'SHIPPED':
      case 'UNREACHABLE':
        return 3; // Out with Courier
      case 'DELIVERED':
        return 4; // Delivered
      case 'CANCELLED':
      case 'RETURNED':
        return -1;
      default:
        return 0;
    }
  };

  // Status badges in classic, refined tones (anti-slop, clean borders)
  const statusConfig: Record<
    OrderStatus,
    { label: string; bg: string; text: string; border: string; icon: any }
  > = {
    NEW: {
      label: t('orderStatusNew'),
      bg: 'bg-slate-100',
      text: 'text-slate-800',
      border: 'border-slate-300',
      icon: Clock
    },
    UNCONFIRMED: {
      label: language === 'ar' ? 'في انتظار مكالمة التأكيد' : 'Awaiting Phone Call',
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
      icon: PhoneCall
    },
    CONFIRMED: {
      label: t('orderStatusConfirmed'),
      bg: 'bg-stone-100',
      text: 'text-stone-800',
      border: 'border-stone-300',
      icon: PhoneCall
    },
    PREPARING: {
      label: t('orderStatusPreparing'),
      bg: 'bg-neutral-100',
      text: 'text-neutral-900',
      border: 'border-neutral-300',
      icon: Package
    },
    SHIPPED: {
      label: t('orderStatusShipped'),
      bg: 'bg-[#9E824C]/10',
      text: 'text-[#866D3D]',
      border: 'border-[#9E824C]/30',
      icon: Truck
    },
    DELIVERED: {
      label: t('orderStatusDelivered'),
      bg: 'bg-emerald-50',
      text: 'text-emerald-800',
      border: 'border-emerald-200',
      icon: CheckCircle2
    },
    UNREACHABLE: {
      label: t('orderStatusUnreachable'),
      bg: 'bg-rose-50',
      text: 'text-rose-800',
      border: 'border-rose-200',
      icon: AlertCircle
    },
    CANCELLED: {
      label: t('orderStatusCancelled'),
      bg: 'bg-neutral-100',
      text: 'text-neutral-500',
      border: 'border-neutral-200',
      icon: X
    },
    RETURNED: {
      label: t('orderStatusReturned'),
      bg: 'bg-rose-50',
      text: 'text-rose-800',
      border: 'border-rose-200',
      icon: AlertCircle
    }
  };

  const deliverySteps = [
    {
      title: language === 'ar' ? 'تم تسجيل الطلبية' : 'Order Placed',
      desc: language === 'ar' ? 'تسجيل الكوموند في السيستم' : 'Order received in atelier system',
      icon: Clock
    },
    {
      title: language === 'ar' ? 'تأكيد الهاتف' : 'Phone Confirmed',
      desc: language === 'ar' ? 'اتصال من مركز التوزيع' : 'Customer call confirmation',
      icon: PhoneCall
    },
    {
      title: language === 'ar' ? 'التجهيز والتغليف' : 'Atelier Preparation',
      desc: language === 'ar' ? 'مراقبة الجودة والتغليف الفاخر' : 'Garment inspection & packaging',
      icon: Package
    },
    {
      title: language === 'ar' ? 'مع الليفرور (في الطريق)' : 'With Courier',
      desc: language === 'ar' ? 'في الطريق إلى عنوانك بتونس' : 'Out for delivery across Tunisia',
      icon: Truck
    },
    {
      title: language === 'ar' ? 'تم التسليم وخلاص الكاش' : 'Delivered & Paid',
      desc: language === 'ar' ? 'تسليم الباكو والدفع كاش' : 'Handed over & Cash paid at door',
      icon: CheckCircle2
    }
  ];

  // Filter user orders
  const displayedOrders = userOrders.filter(o => {
    if (orderFilter === 'ACTIVE') {
      return o.status === 'NEW' || o.status === 'CONFIRMED' || o.status === 'PREPARING' || o.status === 'SHIPPED';
    }
    if (orderFilter === 'COMPLETED') {
      return o.status === 'DELIVERED';
    }
    return true;
  });

  const activeDeliveriesCount = userOrders.filter(
    o => o.status === 'NEW' || o.status === 'CONFIRMED' || o.status === 'PREPARING' || o.status === 'SHIPPED'
  ).length;

  return (
    <div
      id="user-account-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#121212]/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
      onClick={() => setIsAccountModalOpen(false)}
    >
      <div
        id="user-account-modal-panel"
        className="w-full max-w-4xl h-full sm:h-auto sm:max-h-[90vh] bg-[#FAF9F6] border-0 sm:border border-[#121212]/10 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#121212] font-sans animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Top Header (Classic luxury styling) */}
        <div className="p-5 sm:p-6 bg-white border-b border-[#121212]/8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#121212] text-white flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-[#C8B38A]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-lg sm:text-xl font-bold text-[#121212] font-serif tracking-tight">
                  {t('myAccount')} & {t('myOrders')}
                </h3>
                {activeDeliveriesCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#9E824C]/15 text-[#866D3D] border border-[#9E824C]/30">
                    <Truck className="w-3 h-3" />
                    <span>{activeDeliveriesCount} {language === 'ar' ? 'في الطريق' : 'Active'}</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">
                {language === 'ar'
                  ? 'تتبع حالة طلبياتك ومسار الليفرور مباشرة مع الخلاص عند الاستلام'
                  : 'Track pending deliveries across Tunisia & review your past orders'}
              </p>
            </div>
          </div>

          <button
            id="close-account-modal-btn"
            onClick={() => setIsAccountModalOpen(false)}
            className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-black rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Bar (Clean Segmented Controls) */}
        <div className="px-5 sm:px-6 bg-[#F4F1EA] border-b border-[#121212]/8 flex items-center justify-between overflow-x-auto gap-2 py-2.5 shrink-0 scrollbar-none">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              id="tab-btn-my-orders"
              onClick={() => setActiveAccountTab('orders')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                activeAccountTab === 'orders'
                  ? 'bg-white text-[#121212] shadow-xs font-bold'
                  : 'text-neutral-600 hover:text-black hover:bg-white/60'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>{t('myOrders')}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  activeAccountTab === 'orders' ? 'bg-neutral-100 text-neutral-800' : 'bg-neutral-200/60 text-neutral-600'
                }`}
              >
                {userOrders.length}
              </span>
            </button>

            <button
              id="tab-btn-delivery-tracker"
              onClick={() => setActiveAccountTab('tracking')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                activeAccountTab === 'tracking'
                  ? 'bg-white text-[#121212] shadow-xs font-bold'
                  : 'text-neutral-600 hover:text-black hover:bg-white/60'
              }`}
            >
              <Truck className="w-3.5 h-3.5 text-[#9E824C]" />
              <span>{t('deliveryTracker')}</span>
              {trackingOrder && (
                <span className="hidden sm:inline text-[10px] font-mono text-neutral-600 bg-white/80 border border-[#121212]/10 px-1.5 py-0.5 rounded">
                  #{trackingOrder.orderNumber}
                </span>
              )}
            </button>

            <button
              id="tab-btn-account-profile"
              onClick={() => setActiveAccountTab('profile')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                activeAccountTab === 'profile'
                  ? 'bg-white text-[#121212] shadow-xs font-bold'
                  : 'text-neutral-600 hover:text-black hover:bg-white/60'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{t('accountProfile')}</span>
            </button>
          </div>

          <span className="text-[11px] text-neutral-500 hidden md:inline font-serif italic">
            {language === 'ar' ? 'تونس • الدفع عند الاستلام كاش' : 'Tunisia · Cash on Delivery'}
          </span>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* ============================================================ */}
          {/* TAB 1: MY ORDERS LIST & STATUS TRACKING                      */}
          {/* ============================================================ */}
          {activeAccountTab === 'orders' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Lookup by Phone or Order # Bar */}
              <div className="p-4 rounded-xl bg-white border border-[#121212]/8 space-y-3 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h4 className="text-xs font-bold text-[#121212] uppercase tracking-wider flex items-center gap-2">
                      <Search className="w-3.5 h-3.5 text-[#9E824C]" />
                      <span>{t('orderLookup')}</span>
                    </h4>
                    <p className="text-[11px] text-neutral-500">{t('orderLookupDesc')}</p>
                  </div>
                  {phoneLookupQuery && (
                    <button
                      onClick={() => {
                        setPhoneLookupQuery('');
                        setSearchInput('');
                      }}
                      className="text-[11px] text-[#9E824C] hover:underline self-start sm:self-auto cursor-pointer"
                    >
                      {language === 'ar' ? 'إعادة ضبط البحث' : 'Clear search'}
                    </button>
                  )}
                </div>

                <form onSubmit={handleSearchSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-2.5 w-4 h-4 text-neutral-400`} />
                    <input
                      type="text"
                      value={searchInput}
                      onChange={e => setSearchInput(e.target.value)}
                      placeholder={t('searchByPhoneOrNumber')}
                      className={`w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg ${isRTL ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 text-xs text-[#121212] placeholder:text-neutral-400 focus:outline-none focus:border-[#9E824C] transition-colors`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#121212] hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 cursor-pointer shadow-xs"
                  >
                    {language === 'ar' ? 'بحث' : 'Lookup'}
                  </button>
                </form>
              </div>

              {/* Order Status Filters (Clean pill buttons) */}
              <div className="flex items-center justify-between gap-2 border-b border-[#121212]/8 pb-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setOrderFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      orderFilter === 'ALL'
                        ? 'bg-[#121212] text-white shadow-xs'
                        : 'text-neutral-600 hover:text-black hover:bg-white'
                    }`}
                  >
                    All ({userOrders.length})
                  </button>
                  <button
                    onClick={() => setOrderFilter('ACTIVE')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      orderFilter === 'ACTIVE'
                        ? 'bg-[#9E824C] text-white shadow-xs'
                        : 'text-neutral-600 hover:text-black hover:bg-white'
                    }`}
                  >
                    {t('activeOrders')} ({activeDeliveriesCount})
                  </button>
                  <button
                    onClick={() => setOrderFilter('COMPLETED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      orderFilter === 'COMPLETED'
                        ? 'bg-[#121212] text-white shadow-xs'
                        : 'text-neutral-600 hover:text-black hover:bg-white'
                    }`}
                  >
                    {t('pastOrders')}
                  </button>
                </div>

                <span className="text-[11px] text-neutral-400 font-mono hidden sm:inline">
                  {displayedOrders.length} order{displayedOrders.length === 1 ? '' : 's'}
                </span>
              </div>

              {/* Orders List */}
              {displayedOrders.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white border border-[#121212]/8 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#121212]/10 text-neutral-400 flex items-center justify-center mx-auto">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#121212] uppercase tracking-wider">{t('noOrdersFound')}</h4>
                    <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
                      {t('noOrdersFoundDesc')}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsAccountModalOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-[#121212] hover:bg-black text-white font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                  >
                    {t('startShopping')}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {displayedOrders.map(order => {
                    const statusInfo = statusConfig[order.status] || statusConfig.NEW;
                    const StatusIcon = statusInfo.icon;
                    const isPending =
                      order.status === 'NEW' ||
                      order.status === 'CONFIRMED' ||
                      order.status === 'PREPARING' ||
                      order.status === 'SHIPPED';

                    return (
                      <div
                        key={order.id}
                        id={`user-order-card-${order.orderNumber}`}
                        className="p-5 rounded-xl bg-white border border-[#121212]/10 hover:border-[#121212]/25 transition-all space-y-4 shadow-xs"
                      >
                        {/* Order Header: ID, Date, Status */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#121212]/6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-[#FAF9F6] border border-[#121212]/10 flex items-center justify-center shrink-0">
                              <Package className="w-4 h-4 text-[#121212]" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-[#121212]">
                                  #{order.orderNumber}
                                </span>
                                <button
                                  onClick={() => copyToClipboard(order.orderNumber, order.id)}
                                  className="text-neutral-400 hover:text-black transition-colors"
                                  title="Copy Order #"
                                >
                                  {copiedId === order.id ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                              <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(order.createdAt).toLocaleDateString(
                                  language === 'ar' ? 'ar-TN' : 'en-US',
                                  { year: 'numeric', month: 'short', day: 'numeric' }
                                )}
                              </span>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}
                            >
                              <StatusIcon className="w-3.5 h-3.5" />
                              <span>{statusInfo.label}</span>
                            </span>
                          </div>
                        </div>

                        {/* Order Items List */}
                        <div className="space-y-2.5">
                          {(order.items || []).map((item, idx) => {
                            const matchedProduct = item.product || products.find(p => p.id === item.productId);
                            const itemName = item.productName || matchedProduct?.name || 'jiji Fahion Piece';
                            const itemImage =
                              item.image ||
                              matchedProduct?.images?.front ||
                              'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80';
                            const itemSize = item.selectedSize || item.size || '-';
                            const itemColor = item.selectedColor || item.color || '-';
                            const itemPrice = Number(item.price || matchedProduct?.price || 0);

                            return (
                              <div
                                key={item.id || idx}
                                className="flex items-center justify-between gap-3 text-xs py-1"
                              >
                                <div className="flex items-center gap-3">
                                  <img
                                    src={itemImage}
                                    alt={itemName}
                                    referrerPolicy="no-referrer"
                                    className="w-12 h-14 object-cover rounded-md bg-[#FAF9F6] border border-[#121212]/8 shrink-0"
                                  />
                                  <div>
                                    <h5 className="font-bold text-[#121212] line-clamp-1">{itemName}</h5>
                                    <div className="flex items-center gap-2 text-[11px] text-neutral-500 mt-0.5">
                                      <span>Size: <strong className="text-[#121212]">{itemSize}</strong></span>
                                      <span>·</span>
                                      <span>Color: <strong className="text-[#121212]">{itemColor}</strong></span>
                                      <span>·</span>
                                      <span>Qty: <strong className="text-[#121212]">{item.quantity}</strong></span>
                                    </div>
                                  </div>
                                </div>
                                <span className="font-mono font-bold text-[#121212] shrink-0">
                                  {itemPrice * item.quantity} {t('currency')}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Order Footer: Total, Address, Quick Actions */}
                        <div className="pt-3 border-t border-[#121212]/6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-4 text-xs">
                            <div>
                              <span className="text-[11px] text-neutral-400 block uppercase tracking-wider">
                                {t('total')} (COD)
                              </span>
                              <span className="font-mono text-base font-bold text-[#121212]">
                                {order.total} {t('currency')}
                              </span>
                            </div>
                            <div className="border-l border-[#121212]/10 pl-3">
                              <span className="text-[11px] text-neutral-400 block uppercase tracking-wider">
                                {language === 'ar' ? 'العنوان' : 'Destination'}
                              </span>
                              <span className="text-neutral-700 font-medium">
                                {[order.customer?.city, order.customer?.governorate].filter(Boolean).join(', ') || 'Tunisia'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Track Delivery Button */}
                            <button
                              id={`track-order-btn-${order.orderNumber}`}
                              onClick={() => handleTrackSpecificOrder(order)}
                              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs ${
                                isPending
                                  ? 'bg-[#121212] hover:bg-black text-white'
                                  : 'bg-[#FAF9F6] hover:bg-neutral-200 text-[#121212] border border-[#121212]/10'
                              }`}
                            >
                              <Truck className="w-3.5 h-3.5 text-[#C8B38A]" />
                              <span>{t('deliveryTracker')}</span>
                            </button>

                            {/* WhatsApp Support for this order */}
                            <a
                              href={`https://wa.me/21655123456?text=${encodeURIComponent(
                                `Bonjour jiji Fahion, je vous contacte concernant ma commande #${order.orderNumber} (${order.customer?.fullName || order.customer?.name || ''})`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-neutral-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg border border-[#121212]/10 transition-colors"
                              title="Ask on WhatsApp"
                            >
                              <MessageCircle className="w-4 h-4 text-emerald-600" />
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 2: LIVE DELIVERY TRACKER (PENDING DELIVERIES IN TUNISIA) */}
          {/* ============================================================ */}
          {activeAccountTab === 'tracking' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {trackingOrder ? (
                <>
                  {/* Delivery Top Reassurance Card */}
                  <div className="p-5 rounded-xl bg-white border border-[#121212]/10 space-y-4 shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#121212]/6">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-serif font-bold uppercase tracking-wider text-neutral-400">
                            {language === 'ar' ? 'تتبع الإرسالية' : 'Shipment Tracking'}
                          </span>
                          <span className="font-mono text-xs font-bold text-[#121212] bg-[#FAF9F6] border border-[#121212]/8 px-2 py-0.5 rounded">
                            #{trackingOrder.orderNumber}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-[#121212] font-serif mt-0.5">
                          {trackingOrder.status === 'DELIVERED'
                            ? (language === 'ar' ? 'تم تسليم الباكو بنجاح' : 'Package Delivered & Paid')
                            : (language === 'ar' ? 'الباكو قيد التحضير والإرسال بتونس' : 'Delivery in Progress across Tunisia')}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        {statusConfig[trackingOrder.status] && (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusConfig[trackingOrder.status].bg} ${statusConfig[trackingOrder.status].text} ${statusConfig[trackingOrder.status].border}`}
                          >
                            <Truck className="w-3.5 h-3.5" />
                            <span>{statusConfig[trackingOrder.status].label}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Interactive 5-Step Delivery Timeline */}
                    <div className="pt-2">
                      <div className="relative">
                        {/* Connecting Line */}
                        <div className="hidden sm:block absolute top-4 left-6 right-6 h-0.5 bg-neutral-200 z-0" />
                        
                        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative z-10">
                          {deliverySteps.map((step, idx) => {
                            const currentStepIdx = getDeliveryStepIndex(trackingOrder.status);
                            const isPast = currentStepIdx > idx;
                            const isCurrent = currentStepIdx === idx;
                            const StepIcon = step.icon;

                            return (
                              <div
                                key={idx}
                                className={`flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 p-2 sm:p-0 rounded-lg ${
                                  isCurrent ? 'bg-[#9E824C]/8 sm:bg-transparent' : ''
                                }`}
                              >
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                                    isPast
                                      ? 'bg-[#121212] border-[#121212] text-white'
                                      : isCurrent
                                      ? 'bg-[#9E824C] border-[#9E824C] text-white ring-4 ring-[#9E824C]/20 shadow-xs'
                                      : 'bg-white border-neutral-300 text-neutral-400'
                                  }`}
                                >
                                  {isPast ? (
                                    <Check className="w-4 h-4 text-white" />
                                  ) : (
                                    <StepIcon className="w-4 h-4" />
                                  )}
                                </div>
                                <div>
                                  <h5
                                    className={`text-xs font-bold leading-tight ${
                                      isCurrent
                                        ? 'text-[#9E824C]'
                                        : isPast
                                        ? 'text-[#121212]'
                                        : 'text-neutral-400'
                                    }`}
                                  >
                                    {step.title}
                                  </h5>
                                  <p className="text-[10px] text-neutral-500 mt-0.5 leading-snug">
                                    {step.desc}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Live Courier Reassurance Details */}
                    <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#121212]/8 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">
                          {language === 'ar' ? 'الناقل وخدمة التوصيل' : 'Express Courier Partner'}
                        </span>
                        <span className="font-semibold text-[#121212] flex items-center gap-1.5 mt-0.5">
                          <Truck className="w-3.5 h-3.5 text-[#9E824C]" />
                          <span>Aramex / Express COD Tunisie</span>
                        </span>
                        <span className="text-[11px] text-neutral-500 block">
                          {language === 'ar' ? 'توصيل في 24-48 ساعة' : 'Delivery window: 24–48 hours'}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">
                          {language === 'ar' ? 'عنوان الاستلام' : 'Delivery Address'}
                        </span>
                        <span className="font-semibold text-[#121212] flex items-center gap-1.5 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#9E824C]" />
                          <span>{[trackingOrder.customer?.city, trackingOrder.customer?.governorate].filter(Boolean).join(', ') || 'Tunisia'}</span>
                        </span>
                        <span className="text-[11px] text-neutral-500 block">
                          {trackingOrder.customer?.address || ''}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">
                          {language === 'ar' ? 'المبلغ المستحق (كاش)' : 'Total Due upon Arrival (COD)'}
                        </span>
                        <span className="font-mono text-base font-bold text-[#121212] block mt-0.5">
                          {trackingOrder.total} {t('currency')}
                        </span>
                        <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>{language === 'ar' ? 'افحص طلبك قبل الخلاص' : 'Inspect garment before payment'}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tracking Order Items Summary */}
                  <div className="p-5 rounded-xl bg-white border border-[#121212]/10 space-y-3 shadow-xs">
                    <h4 className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                      {language === 'ar' ? 'محتويات هذا الطرد' : 'Package Contents'} ({(trackingOrder.items || []).length})
                    </h4>
                    <div className="divide-y divide-[#121212]/6">
                      {(trackingOrder.items || []).map((item, i) => {
                        const matchedProduct = item.product || products.find(p => p.id === item.productId);
                        const itemName = item.productName || matchedProduct?.name || 'jiji Fahion Piece';
                        const itemImage =
                          item.image ||
                          matchedProduct?.images?.front ||
                          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80';
                        const itemSize = item.selectedSize || item.size || '-';
                        const itemColor = item.selectedColor || item.color || '-';
                        const itemPrice = Number(item.price || matchedProduct?.price || 0);

                        return (
                          <div key={item.id || i} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-3">
                              <img
                                src={itemImage}
                                alt={itemName}
                                referrerPolicy="no-referrer"
                                className="w-10 h-12 object-cover rounded bg-[#FAF9F6] border border-[#121212]/8 shrink-0"
                              />
                              <div>
                                <h5 className="font-bold text-[#121212]">{itemName}</h5>
                                <p className="text-[11px] text-neutral-500">
                                  {itemSize} · {itemColor} · Qty: {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono font-bold text-[#121212]">
                              {itemPrice * item.quantity} {t('currency')}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Immediate WhatsApp Help for Delivery */}
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <MessageCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-[#121212]">
                          {language === 'ar' ? 'تحب تبدل وقت أو عنوان الليفرو؟' : 'Need to modify delivery time or address?'}
                        </h5>
                        <p className="text-[11px] text-neutral-500">
                          {language === 'ar'
                            ? 'تواصل معنا مباشرة عبر الواتساب وسنقوم بالتنسيق مع الليفرور فوراً'
                            : 'Our concierge is available directly on WhatsApp to coordinate with the courier'}
                        </p>
                      </div>
                    </div>
                    <a
                      href={`https://wa.me/21655123456?text=${encodeURIComponent(
                        `Bonjour jiji Fahion, je souhaite vérifier ou changer la livraison de ma commande #${trackingOrder.orderNumber}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#121212] hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WhatsApp Support</span>
                    </a>
                  </div>
                </>
              ) : (
                <div className="p-12 text-center rounded-2xl bg-white border border-[#121212]/8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#121212]/10 text-neutral-400 flex items-center justify-center mx-auto">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-[#121212] uppercase tracking-wider">
                    {language === 'ar' ? 'لا توجد إرساليات قيد التوصيل حالياً' : 'No active deliveries to track'}
                  </h4>
                  <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                    {language === 'ar'
                      ? 'عندما تقوم بطلب أي قطعة، ستظهر هنا جميع مراحل التوصيل خطوة بخطوة'
                      : 'When you place an order, live tracking steps and courier updates will appear here.'}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 3: CUSTOMER PROFILE & ADDRESS IN TUNISIA                 */}
          {/* ============================================================ */}
          {activeAccountTab === 'profile' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="p-5 sm:p-6 rounded-xl bg-white border border-[#121212]/10 space-y-5 shadow-xs">
                <div>
                  <h4 className="text-sm font-bold text-[#121212] uppercase tracking-wider font-serif">
                    {t('accountProfile')}
                  </h4>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {language === 'ar'
                      ? 'احفظ معلوماتك للتوصيل السريع دون الحاجة لإعادة إدخالها عند كل طلب'
                      : 'Save your delivery information in Tunisia for fast, 1-click Cash on Delivery'}
                  </p>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700 uppercase tracking-wider block">
                        {t('checkoutFullName')} *
                      </label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={e => setProfileName(e.target.value)}
                        placeholder="e.g. Youssef Ben Amor"
                        className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700 uppercase tracking-wider block">
                        {t('checkoutPhone')} *
                      </label>
                      <input
                        type="tel"
                        value={profilePhone}
                        onChange={e => setProfilePhone(e.target.value)}
                        placeholder="e.g. 98 123 456"
                        className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700 uppercase tracking-wider block">
                        {t('checkoutGov')} *
                      </label>
                      <select
                        value={profileGov}
                        onChange={e => setProfileGov(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C] cursor-pointer"
                      >
                        {TUNISIAN_GOVERNORATES.map(gov => (
                          <option key={gov} value={gov}>
                            {gov}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700 uppercase tracking-wider block">
                        {t('checkoutCity')} *
                      </label>
                      <input
                        type="text"
                        value={profileCity}
                        onChange={e => setProfileCity(e.target.value)}
                        placeholder="e.g. La Marsa / Ennasr"
                        className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-700 uppercase tracking-wider block">
                      {t('checkoutAddress')} *
                    </label>
                    <textarea
                      rows={2}
                      value={profileAddress}
                      onChange={e => setProfileAddress(e.target.value)}
                      placeholder="e.g. Rue des Orangers, Résidence Les Palmiers, Apt 4"
                      className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                      required
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="bg-[#121212] hover:bg-black text-white px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                    >
                      {t('saveDetails')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
