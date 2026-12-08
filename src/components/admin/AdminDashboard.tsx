import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Package,
  ShoppingBag,
  Users,
  Star,
  Tag,
  BarChart3,
  Truck,
  ArrowLeft,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  DollarSign,
  TrendingUp,
  Layers,
  Eye,
  MessageCircle,
  X,
  Edit2,
  Trash2,
  ExternalLink,
  Database
} from 'lucide-react';
import {
  Order,
  OrderStatus,
  Product
} from '../../types';
import { RaqiLogo } from '../common/RaqiLogo';
import { ProductModal } from './ProductModal';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function formatTunisiaWhatsApp(phone?: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '21655123456';
  if (digits.startsWith('00216')) return digits.slice(2);
  if (digits.startsWith('216') && digits.length > 8) return digits;
  return `216${digits}`;
}

export const AdminDashboard: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    deleteOrder,
    products,
    deleteProduct,
    updateProductInventory,
    customers,
    reviews,
    deleteReview,
    coupons,
    addCoupon,
    toggleCouponStatus,
    setCurrentPage,
    navigateToProduct,
    showToast
  } = useStore();

  const [activeAdminTab, setActiveAdminTab] = useState<
    'orders' | 'products' | 'inventory' | 'customers' | 'reviews' | 'coupons' | 'analytics' | 'cod'
  >('orders');

  // Product CRUD Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [productSearch, setProductSearch] = useState('');
  const [productGenderFilter, setProductGenderFilter] = useState<'ALL' | 'women' | 'men' | 'unisex'>('ALL');
  const [productCategoryFilter, setProductCategoryFilter] = useState('ALL');
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  // Orders State
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');
  const [selectedOrderForModal, setSelectedOrderForModal] = useState<Order | null>(null);

  // New Coupon State
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(15);
  const [newCouponMin, setNewCouponMin] = useState(0);

  // Inventory Quick Editor State
  const [selectedProductForStockId, setSelectedProductForStockId] = useState<string>(products[0]?.id || '');
  const selectedProductForStock = products.find(p => p.id === selectedProductForStockId) || products[0] || null;
  const setSelectedProductForStock = (prod: Product) => setSelectedProductForStockId(prod.id);

  // Orders Filtered
  const filteredOrders = orders.filter(o => {
    const q = orderSearch.toLowerCase().trim();
    const custName = o.customer?.fullName || o.customer?.name || '';
    const custPhone = o.customer?.phone || '';
    const custCity = o.customer?.city || '';

    const matchQ =
      !q ||
      o.orderNumber.toLowerCase().includes(q) ||
      custName.toLowerCase().includes(q) ||
      custPhone.includes(q) ||
      custCity.toLowerCase().includes(q);

    const matchStatus = orderStatusFilter === 'ALL' || o.status === orderStatusFilter;
    return matchQ && matchStatus;
  });

  // COD Metrics Calculation
  const totalOrdersCount = orders.length;
  const deliveredOrdersCount = orders.filter(o => o.status === 'DELIVERED').length;
  const confirmedOrdersCount = orders.filter(o => o.status === 'CONFIRMED' || o.status === 'PREPARING' || o.status === 'SHIPPED' || o.status === 'DELIVERED').length;
  const returnedOrdersCount = orders.filter(o => o.status === 'RETURNED').length;

  const totalRevenue = orders
    .filter(o => o.status !== 'CANCELLED' && o.status !== 'RETURNED')
    .reduce((sum, o) => sum + o.total, 0);

  const deliveredRevenue = orders
    .filter(o => o.status === 'DELIVERED')
    .reduce((sum, o) => sum + o.total, 0);

  const averageOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const deliverySuccessRate = totalOrdersCount > 0 ? Math.round((deliveredOrdersCount / totalOrdersCount) * 100) : 0;

  // Chart data for revenue
  const revenueChartData = [
    { day: 'Mon', revenue: 640, orders: 7 },
    { day: 'Tue', revenue: 980, orders: 11 },
    { day: 'Wed', revenue: 1420, orders: 15 },
    { day: 'Thu', revenue: 1150, orders: 12 },
    { day: 'Fri', revenue: 2100, orders: 22 },
    { day: 'Sat', revenue: 2890, orders: 31 },
    { day: 'Sun', revenue: 3240, orders: 36 }
  ];

  // Order status colors
  const statusBadges: Record<OrderStatus, { bg: string; text: string; label: string }> = {
    NEW: { bg: 'bg-blue-500/20 text-blue-300 border-blue-500/30', text: 'text-blue-400', label: 'New (Awaiting Call)' },
    UNCONFIRMED: { bg: 'bg-amber-500/20 text-amber-300 border-amber-500/30', text: 'text-amber-400', label: 'Unconfirmed' },
    CONFIRMED: { bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', text: 'text-emerald-400', label: 'Confirmed by Phone' },
    PREPARING: { bg: 'bg-purple-500/20 text-purple-300 border-purple-500/30', text: 'text-purple-400', label: 'Preparing Package' },
    SHIPPED: { bg: 'bg-sky-500/20 text-sky-300 border-sky-500/30', text: 'text-sky-400', label: 'With Courier' },
    DELIVERED: { bg: 'bg-emerald-500/30 text-emerald-200 border-emerald-500/50', text: 'text-emerald-300', label: 'Delivered & Paid' },
    UNREACHABLE: { bg: 'bg-rose-500/20 text-rose-300 border-rose-500/30', text: 'text-rose-400', label: 'Unreachable / No Answer' },
    CANCELLED: { bg: 'bg-neutral-800 text-neutral-400 border-neutral-700', text: 'text-neutral-500', label: 'Cancelled' },
    RETURNED: { bg: 'bg-rose-950/60 text-rose-400 border-rose-800/60', text: 'text-rose-400', label: 'Returned by Customer' }
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    addCoupon({
      code: newCouponCode.trim().toUpperCase(),
      discountType: 'percentage',
      discountValue: Number(newCouponDiscount),
      minOrderAmount: Number(newCouponMin) || 0,
      isActive: true,
      usageCount: 0
    });
    setNewCouponCode('');
    setIsAddCouponOpen(false);
  };

  return (
    <div id="admin-dashboard-page" className="min-h-screen bg-neutral-950 text-neutral-200 font-sans pb-24">
      {/* Top Admin Bar */}
      <div className="bg-neutral-900 border-b border-neutral-800 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 py-3.5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              id="admin-back-to-store-btn"
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white bg-neutral-950 hover:bg-neutral-800 border border-neutral-700 px-3 py-1.5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Store</span>
            </button>

            <div className="flex items-center gap-2">
              <RaqiLogo size="sm" />
              <span className="bg-amber-400 text-neutral-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                Admin Engine
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-neutral-400">
              Live Orders: <strong className="text-white">{orders.length}</strong>
            </span>
            <span className="hidden sm:inline text-neutral-600">•</span>
            <span className="text-emerald-400 font-mono font-bold">
              Total COD: {totalRevenue} DT
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-neutral-800 text-xs font-bold uppercase tracking-wider scrollbar-none">
          {[
            { id: 'orders', label: `Orders (${orders.length})`, icon: <Package className="w-4 h-4" /> },
            { id: 'cod', label: 'COD Pipeline', icon: <Truck className="w-4 h-4 text-emerald-400" /> },
            { id: 'products', label: `Products (${products.length})`, icon: <ShoppingBag className="w-4 h-4" /> },
            { id: 'inventory', label: 'Inventory Matrix', icon: <Layers className="w-4 h-4" /> },
            { id: 'customers', label: `Customers CRM (${customers.length})`, icon: <Users className="w-4 h-4" /> },
            { id: 'analytics', label: 'Analytics & KPIs', icon: <BarChart3 className="w-4 h-4 text-amber-400" /> },
            { id: 'coupons', label: `Coupons (${coupons.length})`, icon: <Tag className="w-4 h-4" /> },
            { id: 'reviews', label: `Reviews (${reviews.length})`, icon: <Star className="w-4 h-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              id={`admin-tab-${tab.id}`}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all whitespace-nowrap ${
                activeAdminTab === tab.id
                  ? 'bg-white text-neutral-950 font-extrabold shadow-lg shadow-white/5'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ============================================================ */}
        {/* TAB 1: ORDERS MANAGEMENT                                    */}
        {/* ============================================================ */}
        {activeAdminTab === 'orders' && (
          <div className="space-y-6 pt-6 animate-in fade-in duration-200">
            {/* Filter and Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by order #, phone, customer, city..."
                  value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                <span className="text-xs text-neutral-500 uppercase font-bold shrink-0">Status:</span>
                <select
                  value={orderStatusFilter}
                  onChange={e => setOrderStatusFilter(e.target.value)}
                  className="bg-neutral-950 border border-neutral-700 text-white text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none"
                >
                  <option value="ALL">All Statuses ({orders.length})</option>
                  <option value="NEW">New (Awaiting Call)</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="PREPARING">Preparing</option>
                  <option value="SHIPPED">Shipped</option>
                  <option value="DELIVERED">Delivered & Paid</option>
                  <option value="UNREACHABLE">Unreachable</option>
                  <option value="CANCELLED">Cancelled</option>
                  <option value="RETURNED">Returned</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto rounded-3xl bg-neutral-900 border border-neutral-800 shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-neutral-950 text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-800">
                  <tr>
                    <th className="py-4 px-5">Order #</th>
                    <th className="py-4 px-5">Customer & City</th>
                    <th className="py-4 px-5">Phone Number</th>
                    <th className="py-4 px-5">Items</th>
                    <th className="py-4 px-5">Total (COD)</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/70 text-neutral-300">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-neutral-500 text-xs">
                        No orders matching the current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map(order => (
                      <tr
                        key={order.id}
                        className="hover:bg-neutral-800/40 transition-colors cursor-pointer"
                        onClick={() => setSelectedOrderForModal(order)}
                      >
                        <td className="py-4 px-5 font-mono font-bold text-white">
                          {order.orderNumber}
                          <span className="block text-[10px] text-neutral-500 font-normal font-sans">
                            {order.createdAt.substring(0, 10)}
                          </span>
                        </td>

                        <td className="py-4 px-5">
                          <span className="font-bold text-white block">{order.customer?.fullName || order.customer?.name || 'Customer'}</span>
                          <span className="text-[11px] text-neutral-400">{order.customer?.city || ''}</span>
                        </td>

                        <td className="py-4 px-5 font-mono text-neutral-300">
                          <a
                            href={`tel:${order.customer?.phone || ''}`}
                            onClick={e => e.stopPropagation()}
                            className="hover:text-emerald-400 hover:underline flex items-center gap-1"
                          >
                            <PhoneCall className="w-3 h-3 text-emerald-400" />
                            {order.customer?.phone || ''}
                          </a>
                        </td>

                        <td className="py-4 px-5">
                          <span className="font-semibold text-white">
                            {order.items.length} item{order.items.length > 1 ? 's' : ''}
                          </span>
                          <span className="block text-[10px] text-neutral-400 truncate max-w-[150px]">
                            {order.items.map(i => `${i.productName || i.product?.name || 'Item'} (${i.size || i.selectedSize || 'L'})`).join(', ')}
                          </span>
                        </td>

                        <td className="py-4 px-5 font-mono font-black text-white text-sm">
                          {order.total} DT
                        </td>

                        <td className="py-4 px-5" onClick={e => e.stopPropagation()}>
                          <select
                            value={order.status}
                            onChange={e => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className={`text-[11px] font-bold rounded-xl px-2.5 py-1.5 border focus:outline-none cursor-pointer ${
                              (statusBadges[order.status] || statusBadges.NEW).bg
                            }`}
                          >
                            <option value="NEW" className="bg-neutral-900 text-white">NEW</option>
                            <option value="UNCONFIRMED" className="bg-neutral-900 text-white">UNCONFIRMED</option>
                            <option value="CONFIRMED" className="bg-neutral-900 text-white">CONFIRMED</option>
                            <option value="PREPARING" className="bg-neutral-900 text-white">PREPARING</option>
                            <option value="SHIPPED" className="bg-neutral-900 text-white">SHIPPED</option>
                            <option value="DELIVERED" className="bg-neutral-900 text-white">DELIVERED</option>
                            <option value="UNREACHABLE" className="bg-neutral-900 text-white">UNREACHABLE</option>
                            <option value="CANCELLED" className="bg-neutral-900 text-white">CANCELLED</option>
                            <option value="RETURNED" className="bg-neutral-900 text-white">RETURNED</option>
                          </select>
                        </td>

                        <td className="py-4 px-5 text-right" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-2">
                            <a
                              href={`https://wa.me/${formatTunisiaWhatsApp(order.customer?.phone)}?text=${encodeURIComponent(
                                `Bonjour ${order.customer?.fullName || order.customer?.name || ''}, ici jiji Fahion concernant votre commande #${order.orderNumber}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 bg-neutral-800 hover:bg-emerald-600 rounded-lg text-neutral-300 hover:text-white transition-colors"
                              title="Chat on WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>

                            <button
                              onClick={() => setSelectedOrderForModal(order)}
                              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-neutral-300 hover:text-white"
                              title="View Details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: COD PIPELINE & TUNISIA LOGISTICS                      */}
        {/* ============================================================ */}
        {activeAdminTab === 'cod' && (
          <div className="space-y-8 pt-6 animate-in fade-in duration-200">
            {/* High Level COD KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="uppercase font-bold tracking-wider">Gross Order Value</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-black text-white font-mono">{totalRevenue} DT</div>
                <p className="text-[11px] text-neutral-400">All active COD orders</p>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="uppercase font-bold tracking-wider">Delivered & Collected</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-black text-emerald-400 font-mono">{deliveredRevenue} DT</div>
                <p className="text-[11px] text-emerald-500 font-semibold">{deliveredOrdersCount} completed parcels</p>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="uppercase font-bold tracking-wider">Delivery Success Rate</span>
                  <TrendingUp className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-3xl font-black text-white font-mono">{deliverySuccessRate}%</div>
                <p className="text-[11px] text-neutral-400">Target: &gt; 85% in Tunisia</p>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="uppercase font-bold tracking-wider">Return / Refusal Rate</span>
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-3xl font-black text-rose-400 font-mono">
                  {totalOrdersCount > 0 ? Math.round((returnedOrdersCount / totalOrdersCount) * 100) : 0}%
                </div>
                <p className="text-[11px] text-neutral-400">{returnedOrdersCount} returned packages</p>
              </div>
            </div>

            {/* Visual COD Funnel Kanban */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Tunisia COD Workflow Pipeline
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Column 1: Needs Confirmation Call */}
                <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                    <span className="text-xs font-bold text-blue-400 uppercase">
                      1. Call to Confirm
                    </span>
                    <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-bold">
                      {orders.filter(o => o.status === 'NEW' || o.status === 'UNCONFIRMED').length}
                    </span>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {orders
                      .filter(o => o.status === 'NEW' || o.status === 'UNCONFIRMED')
                      .map(o => (
                        <div
                          key={o.id}
                          onClick={() => setSelectedOrderForModal(o)}
                          className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 cursor-pointer space-y-1.5"
                        >
                          <div className="flex justify-between font-bold text-white text-xs">
                            <span>{o.orderNumber}</span>
                            <span className="text-emerald-400">{o.total} DT</span>
                          </div>
                          <p className="text-[11px] text-neutral-300">{o.customer?.fullName || o.customer?.name || 'Customer'}</p>
                          <p className="text-[10px] text-neutral-500">{o.customer?.phone || ''} • {o.customer?.city || ''}</p>
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              updateOrderStatus(o.id, 'CONFIRMED');
                            }}
                            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1 px-2 rounded-lg text-[10px] uppercase"
                          >
                            Mark Confirmed
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Column 2: Confirmed & Preparing */}
                <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                    <span className="text-xs font-bold text-purple-400 uppercase">
                      2. Preparing Package
                    </span>
                    <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full font-bold">
                      {orders.filter(o => o.status === 'CONFIRMED' || o.status === 'PREPARING').length}
                    </span>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {orders
                      .filter(o => o.status === 'CONFIRMED' || o.status === 'PREPARING')
                      .map(o => (
                        <div
                          key={o.id}
                          onClick={() => setSelectedOrderForModal(o)}
                          className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 cursor-pointer space-y-1.5"
                        >
                          <div className="flex justify-between font-bold text-white text-xs">
                            <span>{o.orderNumber}</span>
                            <span className="text-emerald-400">{o.total} DT</span>
                          </div>
                          <p className="text-[11px] text-neutral-300">{o.customer?.fullName || o.customer?.name || 'Customer'}</p>
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              updateOrderStatus(o.id, 'SHIPPED');
                            }}
                            className="w-full mt-2 bg-sky-600 hover:bg-sky-500 text-white font-bold py-1 px-2 rounded-lg text-[10px] uppercase"
                          >
                            Hand to Courier
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Column 3: Out with Courier */}
                <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                    <span className="text-xs font-bold text-sky-400 uppercase">
                      3. In Transit (24-48h)
                    </span>
                    <span className="text-xs bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full font-bold">
                      {orders.filter(o => o.status === 'SHIPPED').length}
                    </span>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {orders
                      .filter(o => o.status === 'SHIPPED')
                      .map(o => (
                        <div
                          key={o.id}
                          onClick={() => setSelectedOrderForModal(o)}
                          className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 cursor-pointer space-y-1.5"
                        >
                          <div className="flex justify-between font-bold text-white text-xs">
                            <span>{o.orderNumber}</span>
                            <span className="text-emerald-400">{o.total} DT</span>
                          </div>
                          <p className="text-[11px] text-neutral-300">{o.customer?.fullName || o.customer?.name || 'Customer'} ({o.customer?.city || ''})</p>
                          <div className="flex gap-1.5 mt-2">
                            <button
                              onClick={e => {
                                e.stopPropagation();
                                updateOrderStatus(o.id, 'DELIVERED');
                              }}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1 rounded-lg text-[10px] uppercase"
                            >
                              Delivered
                            </button>
                            <button
                              onClick={e => {
                                e.stopPropagation();
                                updateOrderStatus(o.id, 'RETURNED');
                              }}
                              className="flex-1 bg-rose-900 hover:bg-rose-800 text-rose-200 font-bold py-1 rounded-lg text-[10px] uppercase"
                            >
                              Returned
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Column 4: Delivered & Paid */}
                <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                    <span className="text-xs font-bold text-emerald-400 uppercase">
                      4. Delivered & Paid
                    </span>
                    <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                      {orders.filter(o => o.status === 'DELIVERED').length}
                    </span>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {orders
                      .filter(o => o.status === 'DELIVERED')
                      .map(o => (
                        <div
                          key={o.id}
                          onClick={() => setSelectedOrderForModal(o)}
                          className="p-3 rounded-xl bg-neutral-950 border border-emerald-500/20 space-y-1"
                        >
                          <div className="flex justify-between font-bold text-white text-xs">
                            <span>{o.orderNumber}</span>
                            <span className="text-emerald-400 font-mono font-black">{o.total} DT</span>
                          </div>
                          <p className="text-[11px] text-neutral-400">{o.customer?.fullName || o.customer?.name || 'Customer'}</p>
                          <span className="inline-block text-[9px] text-emerald-400 uppercase font-bold">
                            ✓ Cash Collected
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: PRODUCTS MANAGEMENT (CRUD)                           */}
        {/* ============================================================ */}
        {activeAdminTab === 'products' && (
          <div className="space-y-6 pt-6 animate-in fade-in duration-200">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-800">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-white uppercase tracking-tight font-display">
                    Product Catalog ({products.length} Items)
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Database className="w-3 h-3" />
                    Firestore Synced
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  Full CRUD: Create, modify prices, variants, inventory, and delete items with instant sync.
                </p>
              </div>

              {/* Add New Product Trigger Button */}
              <button
                onClick={() => {
                  setProductToEdit(null);
                  setIsProductModalOpen(true);
                }}
                className="bg-[#9E824C] hover:bg-[#B2945B] text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#9E824C]/20 transition-all hover:scale-105 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-500" />
                  <input
                    type="text"
                    placeholder="Search products by name, category, or slug..."
                    value={productSearch}
                    onChange={e => setProductSearch(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600"
                  />
                </div>

                <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 rounded-2xl p-1">
                  {(['ALL', 'women', 'men', 'unisex'] as const).map(g => (
                    <button
                      key={g}
                      onClick={() => setProductGenderFilter(g)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        productGenderFilter === g
                          ? 'bg-[#9E824C] text-white'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {g === 'ALL' ? 'All' : g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {['ALL', 'Blazers & Coats', 'Dresses & Sets', 'Overshirts', 'T-Shirts', 'Pants', 'Hoodies & Knits', 'Jackets', 'Accessories'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setProductCategoryFilter(cat)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      productCategoryFilter === cat
                        ? 'bg-white text-black'
                        : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products
                .filter(p => {
                  const q = productSearch.toLowerCase().trim();
                  const matchQ =
                    !q ||
                    p.name.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    (p.gender || 'men').toLowerCase().includes(q) ||
                    p.slug.toLowerCase().includes(q);
                  const matchGender =
                    productGenderFilter === 'ALL' || (p.gender || 'men') === productGenderFilter;
                  const matchCat =
                    productCategoryFilter === 'ALL' || p.category === productCategoryFilter;
                  return matchQ && matchGender && matchCat;
                })
                .map(p => (
                  <div
                    key={p.id}
                    className="p-5 rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between space-y-4 hover:border-neutral-700 transition-all shadow-md group"
                  >
                    <div className="flex gap-4">
                      <div className="relative w-20 h-24 shrink-0 rounded-2xl overflow-hidden bg-neutral-950">
                        <img
                          src={p.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          onClick={() => navigateToProduct(p)}
                          title="View on Live Store"
                          className="absolute bottom-1.5 right-1.5 p-1 rounded-lg bg-black/70 text-white hover:bg-[#9E824C] transition-colors cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold truncate">
                            {(p.gender || 'men').toUpperCase()} · {p.category}
                          </span>
                          <span className="text-[10px] text-neutral-500 font-mono">
                            ★ {(p.rating ?? 5.0).toFixed(1)} ({p.reviewCount ?? 1})
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-white leading-tight truncate" title={p.name}>
                          {p.name}
                        </h4>

                        <div className="flex items-baseline gap-2 pt-0.5">
                          <span className="text-base font-black text-white font-mono">{p.price} DT</span>
                          {p.originalPrice && (
                            <span className="text-xs text-neutral-500 line-through font-mono">
                              {p.originalPrice} DT
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {p.isBestSeller && (
                            <span className="text-[9px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded">
                              Best Seller
                            </span>
                          )}
                          {p.isNewArrival && (
                            <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                              New
                            </span>
                          )}
                          <span className="text-[9px] bg-neutral-800 text-neutral-400 font-mono px-1.5 py-0.5 rounded">
                            {p.sizes?.join('/') || 'Free'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Bar (Edit, Delete, Stock) */}
                    <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs gap-2">
                      <div className="flex items-center gap-1.5">
                        {(p.colors || []).map(col => (
                          <span
                            key={col.name}
                            className="w-3.5 h-3.5 rounded-full border border-neutral-700"
                            style={{ backgroundColor: col.hex }}
                            title={col.name}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Edit Button */}
                        <button
                          onClick={() => {
                            setProductToEdit(p);
                            setIsProductModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5 text-[#C8B38A]" />
                          <span>Edit</span>
                        </button>

                        {/* Stock Quick Jump */}
                        <button
                          onClick={() => {
                            setSelectedProductForStock(p);
                            setActiveAdminTab('inventory');
                          }}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-emerald-400 rounded-xl font-bold text-xs transition-colors"
                        >
                          Stock
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => setDeletingProductId(p.id)}
                          className="p-1.5 bg-neutral-800 hover:bg-rose-950 text-neutral-400 hover:text-rose-400 rounded-xl transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Empty State */}
            {products.length === 0 && (
              <div className="p-12 text-center rounded-3xl bg-neutral-900 border border-neutral-800 space-y-3">
                <Package className="w-10 h-10 text-neutral-600 mx-auto" />
                <h4 className="text-base font-bold text-white">No products found</h4>
                <p className="text-xs text-neutral-400">Click &quot;Add New Product&quot; to list your first catalog item.</p>
              </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: INVENTORY MATRIX                                      */}
        {/* ============================================================ */}
        {activeAdminTab === 'inventory' && (
          <div className="space-y-6 pt-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-tight">
                  Inventory Stock Matrix by Color & Size
                </h3>
                <p className="text-xs text-neutral-400">
                  Real-time stock controls. Decrements automatically when orders are confirmed.
                </p>
              </div>

              {/* Product Selector */}
              <select
                value={selectedProductForStock?.id || products[0]?.id || ''}
                onChange={e => {
                  const found = products.find(p => p.id === e.target.value);
                  if (found) setSelectedProductForStock(found);
                }}
                className="bg-neutral-900 border border-neutral-700 text-white text-xs font-bold rounded-xl px-4 py-2.5 focus:outline-none"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.category})
                  </option>
                ))}
              </select>
            </div>

            {selectedProductForStock && (
              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-6 shadow-xl">
                <div className="flex items-center gap-4 pb-4 border-b border-neutral-800">
                  <img
                    src={selectedProductForStock.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'}
                    alt={selectedProductForStock.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-20 object-cover rounded-xl bg-neutral-950"
                  />
                  <div>
                    <h4 className="text-base font-bold text-white font-display">
                      {selectedProductForStock.name}
                    </h4>
                    <p className="text-xs text-neutral-400">
                      Unit Retail: {selectedProductForStock.price} DT • Category: {selectedProductForStock.category}
                    </p>
                  </div>
                </div>

                {/* Stock Table by Color x Size */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-950 text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-800">
                      <tr>
                        <th className="py-3.5 px-4">Color Shade</th>
                        {selectedProductForStock.sizes.map(sz => (
                          <th key={sz} className="py-3.5 px-4 text-center">
                            Size {sz}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800 text-neutral-200 font-mono">
                      {selectedProductForStock.colors.map(col => (
                        <tr key={col.name} className="hover:bg-neutral-800/30">
                          <td className="py-4 px-4 font-sans font-bold flex items-center gap-2">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-neutral-700"
                              style={{ backgroundColor: col.hex }}
                            />
                            <span>{col.name}</span>
                          </td>

                          {selectedProductForStock.sizes.map(sz => {
                            const currentQty =
                              selectedProductForStock.inventory?.[col.name]?.[sz] ?? 12;

                            return (
                              <td key={sz} className="py-4 px-4 text-center">
                                <div className="inline-flex items-center gap-1.5 bg-neutral-950 border border-neutral-800 rounded-xl p-1">
                                  <button
                                    onClick={() =>
                                      updateProductInventory(
                                        selectedProductForStock.id,
                                        col.name,
                                        sz,
                                        Math.max(0, currentQty - 1)
                                      )
                                    }
                                    className="w-6 h-6 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center font-sans font-bold"
                                  >
                                    -
                                  </button>
                                  <span
                                    className={`w-10 text-center font-bold font-mono text-xs ${
                                      currentQty === 0
                                        ? 'text-rose-500'
                                        : currentQty <= 3
                                        ? 'text-amber-400'
                                        : 'text-white'
                                    }`}
                                  >
                                    {currentQty}
                                  </span>
                                  <button
                                    onClick={() =>
                                      updateProductInventory(
                                        selectedProductForStock.id,
                                        col.name,
                                        sz,
                                        currentQty + 1
                                      )
                                    }
                                    className="w-6 h-6 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center font-sans font-bold"
                                  >
                                    +
                                  </button>
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 5: CUSTOMERS CRM                                         */}
        {/* ============================================================ */}
        {activeAdminTab === 'customers' && (
          <div className="space-y-6 pt-6 animate-in fade-in duration-200">
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-tight">
                Customer Database ({customers.length} Profiles)
              </h3>
              <p className="text-xs text-neutral-400">Order frequency, spent volume, and direct WhatsApp contact.</p>
            </div>

            <div className="overflow-x-auto rounded-3xl bg-neutral-900 border border-neutral-800 shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-neutral-950 text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-800">
                  <tr>
                    <th className="py-4 px-5">Customer Name</th>
                    <th className="py-4 px-5">Phone Number</th>
                    <th className="py-4 px-5">City</th>
                    <th className="py-4 px-5">Total Orders</th>
                    <th className="py-4 px-5">Total Spent</th>
                    <th className="py-4 px-5">Last Order</th>
                    <th className="py-4 px-5 text-right">WhatsApp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/70 text-neutral-300">
                  {customers.map(c => (
                    <tr key={c.id} className="hover:bg-neutral-800/40 transition-colors">
                      <td className="py-4 px-5 font-bold text-white flex items-center gap-2">
                        <span>{c.name}</span>
                        {c.totalSpent > 200 && (
                          <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold">
                            VIP
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 font-mono text-neutral-300">{c.phone}</td>
                      <td className="py-4 px-5">{c.city}</td>
                      <td className="py-4 px-5 font-bold">{c.ordersCount} order(s)</td>
                      <td className="py-4 px-5 font-mono font-black text-emerald-400 text-sm">
                        {c.totalSpent} DT
                      </td>
                      <td className="py-4 px-5 text-neutral-500">{c.lastOrderDate}</td>
                      <td className="py-4 px-5 text-right">
                        <a
                          href={`https://wa.me/${formatTunisiaWhatsApp(c.phone)}?text=${encodeURIComponent(
                            `Bonjour ${c.name}, merci pour votre confiance chez jiji Fahion!`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Chat</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 6: ANALYTICS & KPIS                                      */}
        {/* ============================================================ */}
        {activeAdminTab === 'analytics' && (
          <div className="space-y-8 pt-6 animate-in fade-in duration-200">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                  Total Orders
                </span>
                <div className="text-3xl font-black text-white font-mono">{totalOrdersCount}</div>
                <p className="text-[11px] text-emerald-400 font-semibold">+18% this week</p>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                  Average Order Value (AOV)
                </span>
                <div className="text-3xl font-black text-white font-mono">{averageOrderValue} DT</div>
                <p className="text-[11px] text-neutral-400">Boosted by Shop The Look</p>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                  COD Confirmation Rate
                </span>
                <div className="text-3xl font-black text-emerald-400 font-mono">
                  {totalOrdersCount > 0 ? Math.round((confirmedOrdersCount / totalOrdersCount) * 100) : 0}%
                </div>
                <p className="text-[11px] text-neutral-400">Pre-dispatch phone checks</p>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-2">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                  Weekly Revenue
                </span>
                <div className="text-3xl font-black text-amber-400 font-mono">12,420 DT</div>
                <p className="text-[11px] text-neutral-400">Meta + TikTok campaigns</p>
              </div>
            </div>

            {/* Weekly Revenue & Volume Chart */}
            <div className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-tight">
                    Weekly Sales Revenue (DT)
                  </h3>
                  <p className="text-xs text-neutral-400">Daily breakdown for Tunisia e-commerce sales</p>
                </div>
              </div>

              <div className="h-72 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                    <XAxis dataKey="day" stroke="#737373" textAnchor="middle" />
                    <YAxis stroke="#737373" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171717',
                        borderColor: '#404040',
                        borderRadius: '12px',
                        color: '#fff'
                      }}
                    />
                    <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} name="Revenue (DT)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 7: COUPONS                                               */}
        {/* ============================================================ */}
        {activeAdminTab === 'coupons' && (
          <div className="space-y-6 pt-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-tight">
                  Discount Coupons & Promo Codes
                </h3>
                <p className="text-xs text-neutral-400">Active promo codes for marketing campaigns.</p>
              </div>

              <button
                onClick={() => setIsAddCouponOpen(!isAddCouponOpen)}
                className="bg-white text-neutral-950 font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Create Coupon</span>
              </button>
            </div>

            {/* New Coupon Drawer Form */}
            {isAddCouponOpen && (
              <form
                onSubmit={handleCreateCoupon}
                className="p-6 rounded-3xl bg-neutral-900 border border-neutral-700 space-y-4 max-w-xl animate-in fade-in duration-200"
              >
                <h4 className="text-sm font-bold text-white uppercase">New Promo Code</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-neutral-400 block mb-1">Coupon Code</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. FLASH20"
                      value={newCouponCode}
                      onChange={e => setNewCouponCode(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white font-mono uppercase focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-400 block mb-1">Discount (%)</label>
                    <input
                      type="number"
                      min="5"
                      max="50"
                      required
                      value={newCouponDiscount}
                      onChange={e => setNewCouponDiscount(Number(e.target.value))}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-400 block mb-1">Min Order (DT)</label>
                    <input
                      type="number"
                      min="0"
                      value={newCouponMin}
                      onChange={e => setNewCouponMin(Number(e.target.value))}
                      className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddCouponOpen(false)}
                    className="px-4 py-2 text-xs text-neutral-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold px-5 py-2 rounded-xl text-xs uppercase"
                  >
                    Save Coupon
                  </button>
                </div>
              </form>
            )}

            {/* Coupons List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {coupons.map(coupon => (
                <div
                  key={coupon.code}
                  className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-black text-white font-mono bg-neutral-950 px-3 py-1 rounded-xl border border-neutral-700">
                      {coupon.code}
                    </span>
                    <span className="text-sm font-extrabold text-emerald-400 font-mono">
                      {coupon.discountType === 'percentage'
                        ? `-${coupon.discountValue}%`
                        : `-${coupon.discountValue} DT`}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400">
                    {(coupon.minOrderAmount || 0) > 0
                      ? `Valid on orders above ${coupon.minOrderAmount} DT`
                      : 'No minimum purchase required'}
                  </p>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
                    <span>Used {coupon.usageCount ?? 0} times</span>
                    <button
                      type="button"
                      onClick={() => {
                        toggleCouponStatus(coupon.code);
                        showToast(
                          `Coupon ${coupon.code} ${coupon.isActive ? 'deactivated' : 'activated'}.`,
                          'info'
                        );
                      }}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                        coupon.isActive
                          ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {coupon.isActive ? 'Active (Click to pause)' : 'Inactive (Click to enable)'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 8: REVIEWS MODERATION                                    */}
        {/* ============================================================ */}
        {activeAdminTab === 'reviews' && (
          <div className="space-y-6 pt-6 animate-in fade-in duration-200">
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-tight">
                Customer Reviews Moderation ({reviews.length})
              </h3>
              <p className="text-xs text-neutral-400">Manage verified feedback and customer ratings.</p>
            </div>

            <div className="space-y-4">
              {reviews.map(rev => {
                const product = products.find(p => p.id === rev.productId);
                return (
                  <div
                    key={rev.id}
                    className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-xs">{rev.author}</span>
                        <span className="text-neutral-500 text-xs">({rev.city})</span>
                        <span className="text-[10px] text-amber-400 font-bold">★ {rev.rating}/5</span>
                        <span className="text-[10px] text-neutral-500">• {rev.date}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white">{rev.title}</h4>
                      <p className="text-xs text-neutral-300 leading-relaxed max-w-2xl">{rev.comment}</p>

                      <p className="text-[11px] text-neutral-400 pt-1">
                        Product: <strong className="text-white">{product?.name || rev.productId}</strong> (Size {rev.sizeBought})
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => deleteReview(rev.id)}
                        className="p-2 bg-neutral-800 hover:bg-rose-900 text-neutral-400 hover:text-rose-200 rounded-xl text-xs font-bold transition-colors"
                        title="Delete Review"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ORDER DETAIL MODAL */}
      {selectedOrderForModal && (
        <div
          id="admin-order-detail-modal"
          className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedOrderForModal(null)}
        >
          <div
            className="w-full max-w-2xl bg-neutral-900 border border-neutral-700 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <div>
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  Order Details
                </span>
                <h3 className="text-xl font-extrabold text-white font-mono mt-0.5">
                  {selectedOrderForModal.orderNumber}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrderForModal(null)}
                className="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status Selector in Modal */}
            <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-neutral-300 uppercase">Change Status:</span>
              <select
                value={selectedOrderForModal.status}
                onChange={e => {
                  const newStatus = e.target.value as OrderStatus;
                  updateOrderStatus(selectedOrderForModal.id, newStatus);
                  setSelectedOrderForModal(prev => (prev ? { ...prev, status: newStatus } : null));
                }}
                className={`text-xs font-bold rounded-xl px-3 py-2 border focus:outline-none ${
                  (statusBadges[selectedOrderForModal.status] || statusBadges.NEW).bg
                }`}
              >
                <option value="NEW">NEW</option>
                <option value="UNCONFIRMED">UNCONFIRMED</option>
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="PREPARING">PREPARING</option>
                <option value="SHIPPED">SHIPPED</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="UNREACHABLE">UNREACHABLE</option>
                <option value="CANCELLED">CANCELLED</option>
                <option value="RETURNED">RETURNED</option>
              </select>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-1">
                <span className="text-neutral-500 font-bold uppercase text-[10px]">Customer</span>
                <p className="text-white font-bold text-sm">{selectedOrderForModal.customer?.fullName || selectedOrderForModal.customer?.name || 'Customer'}</p>
                <p className="text-neutral-300 font-mono">{selectedOrderForModal.customer?.phone || ''}</p>
                {selectedOrderForModal.customer?.alternatePhone && (
                  <p className="text-neutral-500 font-mono">Alt: {selectedOrderForModal.customer.alternatePhone}</p>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-1">
                <span className="text-neutral-500 font-bold uppercase text-[10px]">Destination</span>
                <p className="text-white font-semibold">{selectedOrderForModal.customer?.city || ''}</p>
                <p className="text-neutral-400">{selectedOrderForModal.customer?.address || ''}</p>
                {selectedOrderForModal.customer?.notes && (
                  <p className="text-amber-400 italic mt-1">Note: "{selectedOrderForModal.customer.notes}"</p>
                )}
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                Ordered Garments
              </span>
              {selectedOrderForModal.items.map((item, idx) => {
                const pName = item.productName || item.product?.name || 'jiji Fahion Item';
                const pImg = item.image || item.product?.images?.front || '';
                const pColor = item.color || item.selectedColor || '';
                const pSize = item.size || item.selectedSize || '';
                const pPrice = item.price || item.product?.price || 0;

                return (
                  <div
                    key={item.id || `modal-item-${idx}`}
                    className="flex items-center justify-between p-3 rounded-2xl bg-neutral-950 border border-neutral-800 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      {pImg && (
                        <img
                          src={pImg}
                          alt={pName}
                          className="w-12 h-14 object-cover rounded-xl bg-neutral-900"
                        />
                      )}
                      <div>
                        <h5 className="font-bold text-white">{pName}</h5>
                        <p className="text-neutral-400 text-[11px]">
                          {pColor} • Size {pSize} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-white">
                      {pPrice * item.quantity} DT
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div className="pt-3 border-t border-neutral-800 flex justify-between items-baseline text-sm">
              <span className="text-neutral-400 font-bold">Total Due from Courier:</span>
              <span className="text-2xl font-black text-white font-mono">
                {selectedOrderForModal.total} DT
              </span>
            </div>

            {/* Direct WhatsApp Call/Chat & Delete */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${selectedOrderForModal.customer?.phone || ''}`}
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Customer</span>
              </a>

              <a
                href={`https://wa.me/${formatTunisiaWhatsApp(selectedOrderForModal.customer?.phone)}?text=${encodeURIComponent(
                  `Bonjour ${selectedOrderForModal.customer?.fullName || selectedOrderForModal.customer?.name || ''}, jiji Fahion vous contacte pour confirmer la commande #${selectedOrderForModal.orderNumber}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  const idToDelete = selectedOrderForModal.id;
                  setSelectedOrderForModal(null);
                  deleteOrder(idToDelete);
                }}
                className="px-4 py-3 bg-rose-950/70 hover:bg-rose-800 border border-rose-700/40 text-rose-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                title="Delete Order"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product CRUD Modal */}
      {isProductModalOpen && (
        <ProductModal
          isOpen={isProductModalOpen}
          onClose={() => {
            setIsProductModalOpen(false);
            setProductToEdit(null);
          }}
          productToEdit={productToEdit}
        />
      )}

      {/* Delete Product Confirmation Modal */}
      {deletingProductId && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0A]/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 max-w-md w-full text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-tight">
                Delete Product
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Are you sure you want to permanently delete &ldquo;
                <span className="text-white font-semibold">
                  {products.find(p => p.id === deletingProductId)?.name || 'this item'}
                </span>
                &rdquo; from the store and Firestore database?
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeletingProductId(null)}
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (deletingProductId) {
                    const prodName = products.find(p => p.id === deletingProductId)?.name;
                    await deleteProduct(deletingProductId);
                    showToast(`Product "${prodName || ''}" deleted.`, 'info');
                    setDeletingProductId(null);
                  }
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg shadow-rose-600/20"
              >
                Delete Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
