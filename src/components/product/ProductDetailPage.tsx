import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Star,
  Ruler,
  ShoppingBag,
  ShieldCheck,
  Play,
  Heart,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Plus
} from 'lucide-react';
import { Size } from '../../types';
import { ProductCard } from './ProductCard';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProduct,
    products,
    addToCart,
    wishlist,
    toggleWishlist,
    setSizeAssistantProduct,
    appliedRecommendedSize,
    reviews,
    addReview,
    setCurrentPage,
    setSelectedGender,
    showToast,
    language,
    isRTL,
    t
  } = useStore();

  const product = selectedProduct || products[0];
  const genderLabel =
    product.gender === 'women'
      ? t('genderWomen')
      : product.gender === 'unisex'
      ? t('genderUnisex')
      : t('genderMen');

  const safeColors = product.colors || [];
  const safeSizes = product.sizes || ['S', 'M', 'L', 'XL'];
  const safeFitInfo = product.fitInfo || {
    modelHeight: '178 cm',
    modelWeight: '70 kg',
    modelWearing: safeSizes[0] || 'M',
    fitType: 'Regular'
  };
  const safeDetails = product.details || [];
  const safeCare = product.careInstructions || ['Machine wash cold at 30°C'];

  const [activeImageKey, setActiveImageKey] = useState<keyof typeof product.images>('front');
  const [selectedColor, setSelectedColor] = useState(safeColors[0]?.name || 'Pitch Black');
  const [selectedSize, setSelectedSize] = useState<Size>(safeSizes[0] || 'L');
  const [quantity] = useState(1);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'fit' | 'care' | 'delivery'>('details');

  // Review Form State
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewFit, setReviewFit] = useState<'True to Size' | 'Runs Small' | 'Runs Large'>('True to Size');

  // Reset selected options when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name || '');
      setSelectedSize(product.sizes[0] || 'L');
      setActiveImageKey('front');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product]);

  // Sync recommended size when selected from Size Assistant Tool
  useEffect(() => {
    if (appliedRecommendedSize && appliedRecommendedSize.productId === product.id) {
      setSelectedSize(appliedRecommendedSize.size);
    }
  }, [appliedRecommendedSize, product.id]);

  const isWishlisted = wishlist.includes(product.id);

  // Available stock for selected color and size
  const currentStock = product.inventory?.[selectedColor]?.[selectedSize] ?? 12;

  // Reviews for this product
  const productReviews = reviews.filter(r => r.productId === product.id);

  // Related products (prioritize matching collection or unisex)
  const sameCollection = products.filter(
    p => p.id !== product.id && (p.gender === product.gender || p.gender === 'unisex' || product.gender === 'unisex')
  );
  const otherCollection = products.filter(
    p => p.id !== product.id && !sameCollection.some(sc => sc.id === p.id)
  );
  const relatedProducts = [...sameCollection, ...otherCollection].slice(0, 3);

  // Add to Bag
  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity, true);
  };

  // Instant Express Checkout (1-click COD)
  const handleInstantCodOrder = () => {
    addToCart(product, selectedColor, selectedSize, quantity, false);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Submit Review
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    addReview({
      productId: product.id,
      author: reviewName.trim(),
      rating: reviewRating,
      title: reviewTitle.trim() || 'Exceptional Quality',
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString(language === 'ar' ? 'ar-TN' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      verifiedPurchase: true,
      city: reviewCity.trim() || 'Tunisia',
      sizeBought: selectedSize,
      fitFeedback: reviewFit
    });

    setReviewName('');
    setReviewCity('');
    setReviewTitle('');
    setReviewComment('');
    setIsReviewFormOpen(false);
    showToast(
      language === 'ar' ? 'شكراً! تم نشر تقييمك بنجاح.' : 'Thank you! Your verified review has been posted.',
      'success'
    );
  };

  // Gallery images array
  const fallbackImg = 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=85';
  const galleryItems: { key: keyof typeof product.images; label: string; url: string }[] = [
    { key: 'front', label: 'Front View', url: product.images?.front || fallbackImg },
    { key: 'back', label: 'Back View', url: product.images?.back || product.images?.front || fallbackImg },
    { key: 'side', label: 'Side Profile', url: product.images?.side || product.images?.front || fallbackImg },
    { key: 'detail', label: 'Fabric / Details', url: product.images?.detail || product.images?.front || fallbackImg },
    { key: 'model', label: 'Model Street Look', url: product.images?.model || product.images?.front || fallbackImg }
  ];

  return (
    <div id="product-detail-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pb-28 pt-4 sm:pt-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Bar */}
        <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-6 uppercase tracking-wider flex-wrap">
          <button onClick={() => setCurrentPage('home')} className="hover:text-black transition-colors cursor-pointer">
            Home
          </button>
          {isRTL ? <ChevronLeft className="w-3 h-3 text-neutral-300" /> : <ChevronRight className="w-3 h-3 text-neutral-300" />}
          <button
            onClick={() => {
              setSelectedGender(product.gender || 'all');
              setCurrentPage('shop');
            }}
            className="hover:text-black transition-colors cursor-pointer"
          >
            {genderLabel}
          </button>
          {isRTL ? <ChevronLeft className="w-3 h-3 text-neutral-300" /> : <ChevronRight className="w-3 h-3 text-neutral-300" />}
          <button onClick={() => setCurrentPage('shop')} className="hover:text-black transition-colors cursor-pointer">
            {product.category}
          </button>
          {isRTL ? <ChevronLeft className="w-3 h-3 text-neutral-300" /> : <ChevronRight className="w-3 h-3 text-neutral-300" />}
          <span className="text-[#121212] font-semibold line-clamp-1">{product.name}</span>
        </nav>

        {/* Main Product Layout: Gallery + Purchase Engine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT: Multi-Angle Gallery & Video (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Featured Photo Frame */}
            <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#F4F1EA] border border-[#121212]/8 shadow-sm">
              <img
                src={product.images?.[activeImageKey] || product.images?.front || fallbackImg}
                alt={`${product.name} ${String(activeImageKey)} view`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-300"
              />

              {/* Minimalist Quiet Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                {product.isBestSeller && (
                  <span className="bg-[#121212] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm shadow-xs">
                    ★ Most Wanted
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="bg-white text-[#121212] border border-[#121212]/15 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm shadow-xs">
                    New Arrival
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                id="product-wishlist-toggle-btn"
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-[#121212]/10 flex items-center justify-center text-[#121212] transition-all shadow-xs cursor-pointer"
                aria-label="Wishlist"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isWishlisted ? 'fill-[#121212] text-[#121212]' : 'text-[#121212]/60 hover:text-[#121212]'
                  }`}
                />
              </button>

              {/* Video Preview Badge */}
              {product.videoUrl && (
                <button
                  id="open-product-video-btn"
                  onClick={() => setIsVideoModalOpen(true)}
                  className="absolute bottom-4 right-4 z-10 bg-[#121212]/90 hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-full backdrop-blur-xs flex items-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Watch Fit Video</span>
                </button>
              )}
            </div>

            {/* Thumbnail Gallery Strip */}
            <div className="grid grid-cols-5 gap-2.5 sm:gap-3 overflow-x-auto pb-2">
              {galleryItems.map(item => (
                <button
                  key={item.key}
                  id={`gallery-thumb-${String(item.key)}`}
                  onClick={() => setActiveImageKey(item.key)}
                  className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageKey === item.key
                      ? 'border-[#121212] scale-100 ring-1 ring-[#121212]'
                      : 'border-transparent opacity-70 hover:opacity-100 hover:border-neutral-300'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.label}
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute bottom-1 inset-x-1 text-[9px] bg-white/90 text-[#121212] rounded text-center py-0.5 font-medium truncate hidden sm:block border border-black/5">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Information & Purchase Engine (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Title, Category & Price */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                  {genderLabel} · {product.category}
                </span>
                <span className="text-xs text-neutral-600 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span>In Stock · Tunis Hub</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121212] font-serif tracking-tight mt-1">
                {product.name}
              </h1>

              {/* Price & Rating Bar */}
              <div className="flex items-center gap-4 mt-3 pb-4 border-b border-[#121212]/8">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-[#121212] font-mono tabular-nums">
                    {product.price} {t('currency')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-neutral-400 line-through font-mono tabular-nums">
                      {product.originalPrice} {t('currency')}
                    </span>
                  )}
                </div>

                <div className="h-4 w-[1px] bg-[#121212]/10" />

                <div className="flex items-center gap-1.5 text-xs text-amber-500">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= Math.round(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-neutral-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-[#121212] ml-0.5">{product.rating}</span>
                  <span className="text-neutral-400">({product.reviewCount})</span>
                </div>
              </div>
            </div>

            {/* Color Swatch Selection */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-500 uppercase tracking-wider">
                  Color: <strong className="text-[#121212] normal-case">{selectedColor}</strong>
                </span>
                <span className="text-neutral-400">{safeColors.length} shades</span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {safeColors.map(col => (
                  <button
                    key={col.name}
                    id={`color-select-${col.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setSelectedColor(col.name)}
                    className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                      selectedColor === col.name
                        ? 'border-[#121212] bg-white ring-1 ring-[#121212] shadow-2xs'
                        : 'border-[#121212]/10 hover:border-neutral-400 bg-white/60'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-neutral-300 shrink-0"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span
                      className={`text-xs transition-colors ${
                        selectedColor === col.name ? 'text-[#121212] font-bold' : 'text-neutral-600'
                      }`}
                    >
                      {col.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector + "FIND MY SIZE" Calculator Button */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-500 uppercase tracking-wider">
                  Select Size: <strong className="text-[#121212]">{selectedSize}</strong>
                </span>

                {/* The "FIND MY SIZE" assistant CTA button */}
                <button
                  id="find-my-size-trigger-btn"
                  onClick={() => setSizeAssistantProduct(product)}
                  className="group flex items-center gap-1.5 text-xs font-semibold text-[#121212] hover:text-[#9E824C] transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5 text-[#9E824C]" />
                  <span>Size Recommendation Guide</span>
                </button>
              </div>

              {/* Sizes Buttons */}
              <div className="grid grid-cols-5 gap-2">
                {safeSizes.map(sz => {
                  const stockForSz = product.inventory?.[selectedColor]?.[sz] ?? 10;
                  const isLow = stockForSz > 0 && stockForSz <= 5;
                  const isOut = stockForSz === 0;

                  return (
                    <button
                      key={sz}
                      id={`product-size-btn-${sz}`}
                      disabled={isOut}
                      onClick={() => setSelectedSize(sz)}
                      className={`relative py-3 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center cursor-pointer min-h-[44px] ${
                        selectedSize === sz
                          ? 'bg-[#121212] text-white border-[#121212] shadow-xs'
                          : isOut
                          ? 'bg-neutral-100 text-neutral-400 border-neutral-200 cursor-not-allowed opacity-50'
                          : 'bg-white text-neutral-700 border-[#121212]/10 hover:border-black'
                      }`}
                    >
                      <span>{sz}</span>
                      {isLow && (
                        <span className="text-[9px] text-amber-600 font-normal mt-0.5">
                          {stockForSz} left
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1">
                <span>
                  Model: <strong className="text-[#121212]">{safeFitInfo.modelHeight}, {safeFitInfo.modelWeight}</strong> wearing size <strong className="text-[#121212]">{safeFitInfo.modelWearing}</strong>
                </span>
                <span>{safeFitInfo.fitType} Fit</span>
              </div>
            </div>

            {/* Cash on Delivery Guarantee Box */}
            <div className="p-4 rounded-xl bg-white border border-[#121212]/10 space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#121212]">
                <ShieldCheck className="w-4 h-4 text-[#9E824C]" />
                <span className="font-serif uppercase tracking-wider">CASH ON DELIVERY (Paiement à la livraison)</span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-relaxed">
                Pay safely in cash to the courier only upon parcel arrival and inspection. Delivery across all 24 governorates in Tunisia (24–48 hours).
              </p>
            </div>

            {/* PRIMARY PURCHASE ACTIONS */}
            <div className="space-y-3 pt-2">
              {/* Main Primary CTA: "ORDER NOW — CASH ON DELIVERY" */}
              <button
                id="main-order-cod-now-btn"
                onClick={handleInstantCodOrder}
                className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-4 px-6 rounded-xl text-xs uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-3 shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <span>ORDER NOW — CASH ON DELIVERY</span>
                {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              {/* Secondary CTA: Add to Bag */}
              <button
                id="secondary-add-to-bag-btn"
                onClick={handleAddToCart}
                className="w-full bg-white hover:bg-neutral-50 border border-[#121212]/20 hover:border-black text-[#121212] font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO BAG ({product.price} {t('currency')})</span>
              </button>
            </div>

            {/* WhatsApp Size & Order Modification Advice */}
            <div className="pt-1">
              <a
                href={`https://wa.me/21655123456?text=${encodeURIComponent(
                  `Bonjour jiji Fahion, j’ai une question sur le produit: ${product.name} (${selectedColor}, Taille ${selectedSize}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-white border border-[#121212]/10 hover:border-black text-neutral-700 hover:text-black text-xs transition-colors shadow-2xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Need styling or size advice? <strong className="underline">Chat on WhatsApp</strong></span>
              </a>
            </div>

            {/* Structured Accordions / Tabs (Details, Fit, Care, Delivery) */}
            <div className="border-t border-[#121212]/8 pt-5 space-y-4">
              <div className="flex border-b border-[#121212]/8 text-xs font-semibold uppercase tracking-wider">
                {(['details', 'fit', 'care', 'delivery'] as const).map(tab => (
                  <button
                    key={tab}
                    id={`tab-btn-${tab}`}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 px-3 transition-colors relative cursor-pointer ${
                      activeTab === tab
                        ? 'text-[#121212] font-bold border-b-2 border-[#121212]'
                        : 'text-neutral-400 hover:text-black'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="text-xs text-neutral-600 leading-relaxed min-h-[90px]">
                {activeTab === 'details' && (
                  <div className="space-y-2">
                    <p className="text-neutral-700">{product.description}</p>
                    <ul className="list-disc list-inside space-y-1 text-neutral-500 pt-1">
                      {safeDetails.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'fit' && (
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-white border border-[#121212]/8 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase block font-semibold">Model Height</span>
                        <span className="text-[#121212] font-bold">{safeFitInfo.modelHeight}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase block font-semibold">Model Weight</span>
                        <span className="text-[#121212] font-bold">{safeFitInfo.modelWeight}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase block font-semibold">Wearing Size</span>
                        <span className="text-[#9E824C] font-bold">{safeFitInfo.modelWearing}</span>
                      </div>
                    </div>
                    <p className="text-neutral-500">
                      Cut with a contemporary {safeFitInfo.fitType} profile. If you prefer a tailored fit, choose your standard size. For an oversized drape, we recommend sizing up one level.
                    </p>
                  </div>
                )}

                {activeTab === 'care' && (
                  <ul className="list-disc list-inside space-y-1.5 text-neutral-500">
                    {safeCare.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                )}

                {activeTab === 'delivery' && (
                  <div className="space-y-2 text-neutral-500">
                    <p>• <strong>Tunisia Grand Tunis / Coastal:</strong> 24 to 48 hours delivery (7 DT flat or FREE on orders over 150 DT).</p>
                    <p>• <strong>Interior Governorates:</strong> 48 to 72 hours express courier delivery.</p>
                    <p>• <strong>Exchange Policy:</strong> 7-day hassle-free size exchange with home courier pickup.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* VERIFIED CUSTOMER REVIEWS SECTION */}
        <div id="product-reviews-section" className="mt-16 sm:mt-24 border-t border-[#121212]/8 pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-[0.25em]">
                Authentic Customer Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] font-serif tracking-tight mt-1">
                Customer Reviews ({productReviews.length})
              </h2>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center text-amber-500">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-base font-bold text-[#121212]">{product.rating} / 5</span>
                <span className="text-xs text-neutral-400">· Verified Tunisian Buyers</span>
              </div>
            </div>

            <button
              id="write-review-toggle-btn"
              onClick={() => setIsReviewFormOpen(!isReviewFormOpen)}
              className="bg-white hover:bg-neutral-50 border border-[#121212]/15 text-[#121212] font-semibold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors self-start md:self-auto flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </button>
          </div>

          {/* Review Submission Form Drawer */}
          {isReviewFormOpen && (
            <form
              onSubmit={handleSubmitReview}
              className="mb-10 p-6 rounded-2xl bg-white border border-[#121212]/10 space-y-4 max-w-2xl animate-in fade-in duration-200 shadow-sm"
            >
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-wider font-serif">
                Write a Verified Review for {product.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-neutral-500 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Youssef B."
                    value={reviewName}
                    onChange={e => setReviewName(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3.5 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-500 block mb-1">City / Governorate</label>
                  <input
                    type="text"
                    placeholder="e.g. Sousse or Tunis"
                    value={reviewCity}
                    onChange={e => setReviewCity(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3.5 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-neutral-500 block mb-1">Star Rating</label>
                  <select
                    value={reviewRating}
                    onChange={e => setReviewRating(Number(e.target.value))}
                    className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none cursor-pointer"
                  >
                    <option value={5}>★★★★★ (5 Stars - Exceptional)</option>
                    <option value={4}>★★★★☆ (4 Stars - Great)</option>
                    <option value={3}>★★★☆☆ (3 Stars - Average)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-neutral-500 block mb-1">Fit Feedback</label>
                  <select
                    value={reviewFit}
                    onChange={e => setReviewFit(e.target.value as any)}
                    className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3 py-2 text-xs text-[#121212] focus:outline-none cursor-pointer"
                  >
                    <option value="True to Size">True to Size (Taille normale)</option>
                    <option value="Runs Small">Runs Small (Prendre une taille au-dessus)</option>
                    <option value="Runs Large">Runs Large (Prendre une taille en-dessous)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-500 block mb-1">Review Title</label>
                <input
                  type="text"
                  placeholder="e.g. Impeccable fabric & fast 24h delivery"
                  value={reviewTitle}
                  onChange={e => setReviewTitle(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3.5 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                />
              </div>

              <div>
                <label className="text-xs text-neutral-500 block mb-1">Your Detailed Feedback</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the fabric quality, collar, buttons, and fit..."
                  value={reviewComment}
                  onChange={e => setReviewComment(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#121212]/10 rounded-lg px-3.5 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsReviewFormOpen(false)}
                  className="px-4 py-2 text-xs text-neutral-500 hover:text-black cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-black text-white font-semibold px-6 py-2 rounded-lg text-xs uppercase tracking-wider cursor-pointer shadow-xs"
                >
                  Submit Verified Review
                </button>
              </div>
            </form>
          )}

          {/* Reviews List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productReviews.length === 0 ? (
              <div className="col-span-full py-8 text-center text-neutral-400 text-xs">
                No reviews yet for this product. Be the first to review!
              </div>
            ) : (
              productReviews.map(rev => (
                <div
                  key={rev.id}
                  className="p-5 rounded-xl bg-white border border-[#121212]/8 flex flex-col justify-between space-y-4 shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-500">
                        {[1, 2, 3, 4, 5].map(s => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-neutral-400">{rev.date}</span>
                    </div>

                    <h4 className="text-sm font-bold text-[#121212] font-serif leading-snug">{rev.title}</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">{rev.comment}</p>
                  </div>

                  <div className="pt-3 border-t border-[#121212]/6 flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-semibold text-[#121212] block">{rev.author}</span>
                      <span className="text-neutral-400">{rev.city}</span>
                    </div>

                    <div className="text-right">
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium text-[10px]">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Verified
                        </span>
                      )}
                      {rev.sizeBought && (
                        <span className="block text-[10px] text-neutral-400 font-mono">
                          Size {rev.sizeBought} ({rev.fitFeedback || 'True to size'})
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        <div className="mt-16 sm:mt-24 border-t border-[#121212]/8 pt-14">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-[0.25em]">
              Complete Your Wardrobe
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#121212] font-serif tracking-tight mt-1">
              Related Pieces
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE STICKY BOTTOM BUTTON (Clean Classic Luxury) */}
      <div
        id="mobile-sticky-product-bar"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#121212]/10 p-3 flex items-center justify-between gap-3 shadow-lg"
      >
        <div className="flex flex-col pl-2">
          <span className="text-[10px] text-neutral-500 uppercase font-medium">
            {selectedSize} · {selectedColor}
          </span>
          <span className="text-lg font-bold text-[#121212] font-mono tabular-nums">
            {product.price} {t('currency')}
          </span>
        </div>

        <button
          id="mobile-sticky-order-cod-btn"
          onClick={handleInstantCodOrder}
          className="flex-1 bg-[#121212] hover:bg-black text-white font-semibold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <span>ORDER NOW (COD)</span>
          {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Video Preview Modal */}
      {isVideoModalOpen && (
        <div
          id="product-video-modal"
          className="fixed inset-0 z-50 bg-[#121212]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-[#121212]/15 rounded-2xl overflow-hidden shadow-2xl p-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3">
              <span className="text-xs font-bold text-[#121212] uppercase tracking-wider font-serif">
                {product.name} — Fabric & Fit Motion
              </span>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="text-neutral-500 hover:text-black p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-black">
              <video
                src={product.videoUrl}
                controls
                autoPlay
                loop
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
