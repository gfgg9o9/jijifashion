import React, { useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, X, ArrowRight, ArrowLeft } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, products, navigateToProduct, t, isRTL } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  // Keyboard shortcut ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProducts = products.filter(p => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.gender || 'men').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.colors || []).some(c => c.name.toLowerCase().includes(q))
    );
  });

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div
      id="search-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#121212]/60 backdrop-blur-xs flex items-start justify-center pt-12 sm:pt-24 px-4 animate-in fade-in duration-200"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        id="search-modal-container"
        className="w-full max-w-2xl bg-white border border-[#121212]/12 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-[#121212]"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#121212]/8">
          <Search className="w-5 h-5 text-[#9E824C] shrink-0" />
          <input
            ref={inputRef}
            id="search-input"
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-[#121212] placeholder-neutral-400 text-sm focus:outline-none"
          />
          {searchQuery && (
            <button
              id="clear-search-query-btn"
              onClick={() => setSearchQuery('')}
              className="text-neutral-500 hover:text-[#121212] text-xs px-2 py-1 rounded-md hover:bg-neutral-100 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            id="close-search-modal-btn"
            onClick={() => setIsSearchOpen(false)}
            className="text-neutral-400 hover:text-[#121212] p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-5 py-3 bg-[#FAF9F6] border-b border-[#121212]/8 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
          <span className="text-neutral-400 text-[10px] font-bold uppercase tracking-widest shrink-0">
            {t('searchQuickLinks')}
          </span>
          {['Blazer', 'Midi Dress', 'Overshirt', 'Boxy Tee', 'Trousers', 'Women', 'Men'].map(term => (
            <button
              key={term}
              id={`quick-term-${term.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSearchQuery(term)}
              className="px-3 py-1 bg-white border border-[#121212]/10 hover:border-[#121212] text-neutral-700 hover:text-[#121212] rounded-full transition-colors whitespace-nowrap text-xs cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4 space-y-2">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 text-sm">
              {t('searchNoResults')}
            </div>
          ) : (
            filteredProducts.map(product => (
              <div
                key={product.id}
                id={`search-result-${product.id}`}
                onClick={() => {
                  setIsSearchOpen(false);
                  navigateToProduct(product);
                }}
                className="group flex items-center justify-between p-3 rounded-xl hover:bg-[#FAF9F6] border border-transparent hover:border-[#121212]/10 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={product.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-16 object-cover rounded-lg bg-[#F4F1EA] border border-[#121212]/8 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                        {product.gender === 'women'
                          ? t('genderWomen')
                          : product.gender === 'unisex'
                          ? t('genderUnisex')
                          : t('genderMen')}{' '}
                        · {product.category}
                      </span>
                      {product.isBestSeller && (
                        <span className="text-[9px] bg-[#9E824C]/15 text-[#866D3D] px-1.5 py-0.5 rounded font-bold uppercase">
                          Best Seller
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-[#121212] font-serif group-hover:text-[#9E824C] transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-neutral-500">
                      {(product.colors || []).length} colors · Sizes: {(product.sizes || []).join(', ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 pl-2">
                  <div className="text-end">
                    <span className="text-sm font-bold text-[#121212] font-mono tabular-nums">
                      {product.price} {t('currency')}
                    </span>
                    {product.originalPrice && (
                      <span className="block text-[11px] text-neutral-400 line-through font-mono">
                        {product.originalPrice} {t('currency')}
                      </span>
                    )}
                  </div>
                  <ArrowIcon className="w-4 h-4 text-neutral-400 group-hover:text-[#121212] transition-all" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
