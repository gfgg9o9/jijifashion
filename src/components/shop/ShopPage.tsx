import React, { useState, useMemo, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../product/ProductCard';
import { SlidersHorizontal, ArrowUpDown, X, Check, RotateCcw } from 'lucide-react';
import { ProductCategory, ProductGender, Size } from '../../types';

export const ShopPage: React.FC = () => {
  const {
    products,
    selectedGender,
    setSelectedGender,
    selectedCategory,
    setSelectedCategory,
    selectedSort,
    setSelectedSort,
    searchQuery,
    setSearchQuery,
    wishlist,
    isWishlistFilter,
    setIsWishlistFilter,
    language,
    isRTL,
    t
  } = useStore();

  const [selectedSizeFilter, setSelectedSizeFilter] = useState<Size | null>(null);
  const [selectedColorFilter, setSelectedColorFilter] = useState<string | null>(null);
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(220);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Prevent background scrolling when mobile filter drawer is open
  useEffect(() => {
    if (isFilterDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterDrawerOpen]);

  const genderTabs: { id: 'all' | ProductGender; label: string }[] = [
    { id: 'all', label: t('genderAll') },
    { id: 'women', label: t('navWomen') },
    { id: 'men', label: t('navMen') },
    { id: 'unisex', label: t('genderUnisex') }
  ];

  const categories: ('All' | ProductCategory)[] = [
    'All',
    'Blazers & Coats',
    'Dresses & Sets',
    'Overshirts',
    'T-Shirts',
    'Pants',
    'Hoodies & Knits',
    'Jackets'
  ];

  const allSizes: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];

  const allColors = useMemo(() => {
    const baseColors = [
      { name: 'Pitch Black', hex: '#111215' },
      { name: 'Sand Camel', hex: '#C6A882' },
      { name: 'Chalk Cream', hex: '#EFECE6' },
      { name: 'Espresso Charcoal', hex: '#383330' },
      { name: 'Olive Sage', hex: '#6F7B64' },
      { name: 'Slate Gray', hex: '#4b5563' },
      { name: 'Olive Drab', hex: '#3d4a3e' },
      { name: 'Sand Beige', hex: '#d1c7bd' },
      { name: 'Off White', hex: '#f4f4f5' }
    ];
    const map = new Map<string, string>();
    baseColors.forEach(c => map.set(c.name, c.hex));
    products.forEach(p => {
      (p.colors || []).forEach(c => {
        if (!map.has(c.name)) {
          map.set(c.name, c.hex);
        }
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  // Filtering & Sorting logic
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        // Wishlist filter
        if (isWishlistFilter && !wishlist.includes(p.id)) {
          return false;
        }
        // Gender filter (Unisex pieces also surface under Men and Women collections)
        if (selectedGender === 'men' && p.gender !== 'men' && p.gender !== 'unisex') {
          return false;
        }
        if (selectedGender === 'women' && p.gender !== 'women' && p.gender !== 'unisex') {
          return false;
        }
        if (selectedGender === 'unisex' && p.gender !== 'unisex') {
          return false;
        }
        // Category filter
        if (selectedCategory !== 'All' && p.category !== selectedCategory) {
          return false;
        }
        // Size filter
        if (selectedSizeFilter && !(p.sizes || []).includes(selectedSizeFilter)) {
          return false;
        }
        // Color filter
        if (
          selectedColorFilter &&
          !(p.colors || []).some(c => c.name.toLowerCase().includes(selectedColorFilter.toLowerCase()))
        ) {
          return false;
        }
        // Price filter
        if (p.price > maxPriceFilter) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchDesc = (p.description || '').toLowerCase().includes(q);
          const matchGender = (p.gender || '').toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchDesc && !matchGender) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (selectedSort === 'price-asc') return a.price - b.price;
        if (selectedSort === 'price-desc') return b.price - a.price;
        if (selectedSort === 'popular') return (b.reviewCount * b.rating) - (a.reviewCount * a.rating);
        // Default newest
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [
    products,
    wishlist,
    isWishlistFilter,
    selectedGender,
    selectedCategory,
    selectedSizeFilter,
    selectedColorFilter,
    maxPriceFilter,
    searchQuery,
    selectedSort
  ]);

  const clearAllFilters = () => {
    setSelectedGender('all');
    setSelectedCategory('All');
    setSelectedSizeFilter(null);
    setSelectedColorFilter(null);
    setMaxPriceFilter(220);
    setSearchQuery('');
    setIsWishlistFilter(false);
  };

  const hasActiveFilters =
    isWishlistFilter ||
    selectedGender !== 'all' ||
    selectedCategory !== 'All' ||
    selectedSizeFilter !== null ||
    selectedColorFilter !== null ||
    maxPriceFilter < 220 ||
    searchQuery !== '';

  const pageHeading = (() => {
    if (isWishlistFilter) {
      return language === 'ar' ? 'القطع المفضلة' : 'Saved Wishlist';
    }
    if (selectedCategory !== 'All') return selectedCategory;
    if (selectedGender === 'women') {
      return language === 'ar' ? 'مجموعة النساء' : "Women's Collection";
    }
    if (selectedGender === 'men') {
      return language === 'ar' ? 'مجموعة الرجال' : "Men's Collection";
    }
    if (selectedGender === 'unisex') {
      return language === 'ar' ? 'تصاميم للجنسين' : 'Unisex Essentials';
    }
    return language === 'ar' ? 'مجموعة الرجال والنساء' : "Men's & Women's Collection";
  })();

  return (
    <div id="shop-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-6 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Page Header (Classic Luxury Editorial) */}
        <div className="py-6 sm:py-8 border-b border-[#121212]/8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.25em]">
                {language === 'ar' ? 'تشكيلة 2026' : 'Autumn / Winter 2026'}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#121212] font-serif tracking-tight mt-1">
                {pageHeading}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-xl">
                {language === 'ar'
                  ? `عرض ${filteredProducts.length} قطعة مصممة بعناية مع الدفع عند الاستلام كاش في كامل تراب الجمهورية.`
                  : `Showing ${filteredProducts.length} tailored garments with Cash on Delivery across Tunisia.`}
              </p>
            </div>

            {/* Sort & Mobile Filter Trigger Buttons */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <button
                id="toggle-filter-drawer-btn"
                onClick={() => setIsFilterDrawerOpen(!isFilterDrawerOpen)}
                className="lg:hidden flex items-center gap-2 bg-white border border-[#121212]/15 text-[#121212] text-xs font-semibold px-4 py-2.5 rounded-full shadow-xs cursor-pointer min-h-[44px]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#9E824C]" />
                <span>Filters {hasActiveFilters && '(Active)'}</span>
              </button>

              <div className="flex items-center gap-2 bg-white border border-[#121212]/12 px-3 py-2 rounded-full text-xs shadow-xs min-h-[44px]">
                <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
                <select
                  id="sort-select"
                  value={selectedSort}
                  onChange={e => setSelectedSort(e.target.value)}
                  aria-label="Sort products"
                  className="bg-transparent text-[#121212] font-medium focus:outline-none cursor-pointer text-xs pr-2"
                >
                  <option value="newest">
                    {language === 'ar' ? 'الأحدث أولاً' : 'Newest First'}
                  </option>
                  <option value="popular">
                    {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                  </option>
                  <option value="price-asc">
                    {language === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}
                  </option>
                  <option value="price-desc">
                    {language === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Gender Collection Selector Tabs (Men / Women / Unisex / All) */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {genderTabs.map(tab => (
              <button
                key={tab.id}
                id={`gender-tab-${tab.id}`}
                onClick={() => {
                  setSelectedGender(tab.id);
                  setSelectedCategory('All');
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.16em] transition-all whitespace-nowrap cursor-pointer border ${
                  selectedGender === tab.id
                    ? 'bg-[#9E824C] text-white border-[#9E824C] shadow-xs'
                    : 'bg-white text-[#121212] border-[#121212]/12 hover:border-[#121212]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Category Tab Pills */}
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                id={`cat-pill-${cat.toLowerCase().replace(/[^a-z]/g, '')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer min-h-[38px] ${
                  selectedCategory === cat
                    ? 'bg-[#121212] text-white shadow-xs font-bold'
                    : 'bg-white text-neutral-600 hover:text-black border border-[#121212]/10 hover:border-[#121212]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Bar (Anti-pill clean text metadata) */}
        {hasActiveFilters && (
          <div className="py-3.5 flex items-center gap-2.5 flex-wrap border-b border-[#121212]/8 text-xs text-neutral-600">
            <span className="font-semibold text-[#121212]">Active filters:</span>
            {isWishlistFilter && (
              <span className="inline-flex items-center gap-1.5 bg-[#9E824C]/12 border border-[#9E824C]/30 text-[#866D3D] px-3 py-1 rounded-md text-xs uppercase font-semibold">
                {language === 'ar' ? 'المفضلة فقط' : 'Wishlist Only'}
                <button onClick={() => setIsWishlistFilter(false)} className="cursor-pointer">
                  <X className="w-3 h-3 text-[#866D3D] hover:text-black" />
                </button>
              </span>
            )}
            {selectedGender !== 'all' && (
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#121212]/10 text-[#121212] px-3 py-1 rounded-md text-xs uppercase font-semibold">
                Collection: {selectedGender}
                <button onClick={() => setSelectedGender('all')} className="cursor-pointer">
                  <X className="w-3 h-3 text-neutral-400 hover:text-black" />
                </button>
              </span>
            )}
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#121212]/10 text-[#121212] px-3 py-1 rounded-md text-xs">
                Category: {selectedCategory}
                <button onClick={() => setSelectedCategory('All')} className="cursor-pointer">
                  <X className="w-3 h-3 text-neutral-400 hover:text-black" />
                </button>
              </span>
            )}
            {selectedSizeFilter && (
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#121212]/10 text-[#121212] px-3 py-1 rounded-md text-xs">
                Size: {selectedSizeFilter}
                <button onClick={() => setSelectedSizeFilter(null)} className="cursor-pointer">
                  <X className="w-3 h-3 text-neutral-400 hover:text-black" />
                </button>
              </span>
            )}
            {selectedColorFilter && (
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#121212]/10 text-[#121212] px-3 py-1 rounded-md text-xs">
                Color: {selectedColorFilter}
                <button onClick={() => setSelectedColorFilter(null)} className="cursor-pointer">
                  <X className="w-3 h-3 text-neutral-400 hover:text-black" />
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 bg-white border border-[#121212]/10 text-[#121212] px-3 py-1 rounded-md text-xs">
                Search: "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="cursor-pointer">
                  <X className="w-3 h-3 text-neutral-400 hover:text-black" />
                </button>
              </span>
            )}
            <button
              id="clear-all-filters-btn"
              onClick={clearAllFilters}
              className="text-xs text-[#9E824C] hover:text-[#866D3D] hover:underline flex items-center gap-1 ml-2 cursor-pointer font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset all</span>
            </button>
          </div>
        )}

        {/* Catalog Main Layout (Classic Left Sidebar + Product Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
          {/* Desktop Left Filter Sidebar (Refined classic luxury) */}
          <aside className="hidden lg:block space-y-7 lg:pe-6 lg:border-e border-[#121212]/8">
            {/* Gender Filter */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em]">
                {language === 'ar' ? 'المجموعة' : 'Collection'}
              </h3>
              <div className="grid grid-cols-2 gap-1.5">
                {genderTabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedGender(tab.id)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border text-center ${
                      selectedGender === tab.id
                        ? 'bg-[#121212] text-white border-[#121212]'
                        : 'bg-white text-neutral-600 border-[#121212]/10 hover:border-black hover:text-[#121212]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-3 pt-4 border-t border-[#121212]/8">
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em]">
                {language === 'ar' ? 'النوع' : 'Categories'}
              </h3>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex items-center justify-between py-1.5 px-2 rounded-md text-xs transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'font-bold text-[#121212] bg-white shadow-2xs'
                        : 'text-neutral-500 hover:text-black hover:bg-white/60'
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <Check className="w-3.5 h-3.5 text-[#9E824C]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div className="space-y-3 pt-4 border-t border-[#121212]/8">
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em]">
                {language === 'ar' ? 'المقاس' : 'Size'}
              </h3>
              <div className="grid grid-cols-5 gap-1.5">
                {allSizes.map(sz => (
                  <button
                    key={sz}
                    id={`sidebar-size-${sz}`}
                    onClick={() =>
                      setSelectedSizeFilter(selectedSizeFilter === sz ? null : sz)
                    }
                    className={`py-2 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
                      selectedSizeFilter === sz
                        ? 'bg-[#121212] text-white border-[#121212]'
                        : 'bg-white text-neutral-600 border-[#121212]/10 hover:border-black hover:text-[#121212]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="space-y-3 pt-4 border-t border-[#121212]/8">
              <h3 className="text-xs font-bold text-[#121212] uppercase tracking-[0.2em]">
                {language === 'ar' ? 'اللون' : 'Color Palette'}
              </h3>
              <div className="space-y-1.5">
                {allColors.map(c => (
                  <button
                    key={c.name}
                    onClick={() =>
                      setSelectedColorFilter(selectedColorFilter === c.name ? null : c.name)
                    }
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      selectedColorFilter === c.name
                        ? 'bg-white text-[#121212] font-bold shadow-2xs'
                        : 'text-neutral-600 hover:bg-white/60 hover:text-black'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-neutral-300 shadow-2xs"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </div>
                    {selectedColorFilter === c.name && <Check className="w-3.5 h-3.5 text-[#9E824C]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-3 pt-4 border-t border-[#121212]/8">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#121212] uppercase tracking-wider">{language === 'ar' ? 'السعر الأقصى' : 'Max Price'}</span>
                <span className="font-mono text-[#9E824C] font-bold">{maxPriceFilter} DT</span>
              </div>
              <input
                id="price-range-slider"
                type="range"
                min="40"
                max="220"
                step="5"
                value={maxPriceFilter}
                onChange={e => setMaxPriceFilter(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#121212]"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>40 DT</span>
                <span>220 DT</span>
              </div>
            </div>

            {/* Cash on Delivery Trust Box */}
            <div className="p-4 rounded-xl bg-white border border-[#121212]/8 text-xs text-neutral-600 space-y-1.5 shadow-xs">
              <span className="text-[#121212] font-bold block text-[11px] uppercase tracking-wider font-serif">
                {language === 'ar' ? 'دفع عند الاستلام مضمون' : 'Cash on Delivery Guaranteed'}
              </span>
              <p className="text-[11px] leading-relaxed text-neutral-500">
                {language === 'ar'
                  ? 'افحص ملابسك عند وصول الليفرور إلى بابك. لا يطلب أي دفع مسبق.'
                  : 'Inspect your garments upon arrival anywhere in Tunisia. No upfront card payment required.'}
              </p>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white border border-dashed border-[#121212]/15 rounded-2xl p-8 shadow-xs">
                <h3 className="text-lg font-bold text-[#121212] font-serif mb-2">
                  {language === 'ar' ? 'لم يتم العثور على قطع' : 'No garments found'}
                </h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-6">
                  {language === 'ar'
                    ? 'جرب إعادة ضبط الفلاتر أو البحث بكلمات أخرى لاكتشاف المجموعة الكاملة.'
                    : 'Try clearing your active filters or search keyword to explore our full collection.'}
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-[#121212] hover:bg-black text-white font-semibold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider cursor-pointer shadow-xs"
                >
                  {language === 'ar' ? 'إعادة ضبط كل الفلاتر' : 'Reset All Filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MOBILE FILTER SIDEBAR DRAWER (OFF-CANVAS WITH BACKDROP)      */}
      {/* ============================================================ */}
      {isFilterDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex overflow-hidden">
          {/* Backdrop */}
          <div
            id="mobile-filter-backdrop"
            onClick={() => setIsFilterDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
          />

          {/* Left Sliding Sidebar Panel */}
          <aside
            id="mobile-filter-drawer"
            className={`relative z-10 w-[310px] sm:w-[350px] max-w-[86vw] h-full bg-[#FAF9F6] text-[#121212] shadow-2xl flex flex-col justify-between overflow-hidden border-r border-[#121212]/10 animate-in ${
              isRTL ? 'slide-in-from-right ml-auto border-l border-r-0' : 'slide-in-from-left mr-auto border-r'
            } duration-300`}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#121212]/8 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#9E824C]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                  {language === 'ar' ? 'فلاتر المجموعة' : 'Garment Filters'}
                </h3>
                {hasActiveFilters && (
                  <span className="text-[10px] bg-[#9E824C] text-white px-2 py-0.5 rounded-full font-bold">
                    Active
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-black rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Controls Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {/* Gender Filter */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                  {language === 'ar' ? 'المجموعة' : 'Collection'}
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {genderTabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedGender(tab.id)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[38px] border ${
                        selectedGender === tab.id
                          ? 'bg-[#121212] text-white border-[#121212] font-bold'
                          : 'bg-white text-neutral-600 border-[#121212]/10 hover:border-black'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="space-y-2.5 pt-3 border-t border-[#121212]/8">
                <h4 className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                  {language === 'ar' ? 'النوع' : 'Category'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[38px] ${
                        selectedCategory === cat
                          ? 'bg-[#121212] text-white font-bold'
                          : 'bg-white text-neutral-600 border border-[#121212]/10 hover:border-black'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="space-y-2.5 pt-3 border-t border-[#121212]/8">
                <h4 className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                  {language === 'ar' ? 'المقاس' : 'Size'}
                </h4>
                <div className="grid grid-cols-5 gap-1.5">
                  {allSizes.map(sz => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSizeFilter(selectedSizeFilter === sz ? null : sz)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer min-h-[44px] flex items-center justify-center ${
                        selectedSizeFilter === sz
                          ? 'bg-[#121212] text-white border-[#121212]'
                          : 'bg-white text-neutral-700 border-[#121212]/10 hover:border-black'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="space-y-2.5 pt-3 border-t border-[#121212]/8">
                <h4 className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                  {language === 'ar' ? 'اللون' : 'Color'}
                </h4>
                <div className="space-y-1.5">
                  {allColors.map(c => (
                    <button
                      key={c.name}
                      onClick={() =>
                        setSelectedColorFilter(selectedColorFilter === c.name ? null : c.name)
                      }
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-xs transition-colors cursor-pointer min-h-[40px] ${
                        selectedColorFilter === c.name
                          ? 'bg-white text-[#121212] font-bold shadow-2xs'
                          : 'text-neutral-600 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-neutral-300"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </div>
                      {selectedColorFilter === c.name && <Check className="w-3.5 h-3.5 text-[#9E824C]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-2.5 pt-3 border-t border-[#121212]/8">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#121212] uppercase tracking-wider">{language === 'ar' ? 'السعر الأقصى' : 'Max Price'}</span>
                  <span className="font-mono text-[#9E824C] font-bold">{maxPriceFilter} DT</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="220"
                  step="5"
                  value={maxPriceFilter}
                  onChange={e => setMaxPriceFilter(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#121212]"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                  <span>40 DT</span>
                  <span>220 DT</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-[#121212]/8 bg-white flex gap-2">
              <button
                onClick={clearAllFilters}
                className="flex-1 bg-[#FAF9F6] hover:bg-neutral-200 text-neutral-700 font-semibold py-2.5 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer border border-[#121212]/10"
              >
                Reset
              </button>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="flex-1 bg-[#121212] hover:bg-black text-white font-semibold py-2.5 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
              >
                Show ({filteredProducts.length})
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
