import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Product,
  ProductGender,
  CartItem,
  Order,
  OrderStatus,
  OrderCustomerInfo,
  ProductReview,
  Customer,
  Coupon,
  AnalyticsMetrics,
  PageRoute,
  Size,
  OutfitLook
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
  INITIAL_REVIEWS,
  INITIAL_COUPONS,
  INITIAL_ANALYTICS,
  INITIAL_OUTFITS
} from '../data/mockData';
import {
  Language,
  TranslationDictionary,
  detectClientLanguage,
  saveUserLanguage,
  getTranslation
} from '../i18n';
import {
  db,
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  OperationType,
  logFirestoreError
} from '../lib/firebase';

interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
}

interface StoreContextType {
  // Internationalization (i18n)
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof TranslationDictionary, fallback?: string) => string;
  isRTL: boolean;
  wasAutoDetected: boolean;

  // Navigation
  currentPage: PageRoute;
  setCurrentPage: (page: PageRoute) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  navigateToProduct: (productOrSlug: Product | string) => void;
  lastConfirmedOrder: Order | null;
  currentOrder: Order | null;

  // Catalog & Product CRUD
  products: Product[];
  addProduct: (productData: Omit<Product, 'id'>) => Promise<Product>;
  updateProduct: (productId: string, updates: Partial<Product>) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  updateProductInventory: (productId: string, color: string, size: Size, newStock: number) => Promise<void>;
  isDbLoading: boolean;

  outfits: OutfitLook[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedGender: 'all' | ProductGender;
  setSelectedGender: (gender: 'all' | ProductGender) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedSort: string;
  setSelectedSort: (sort: string) => void;
  isWishlistFilter: boolean;
  setIsWishlistFilter: (val: boolean) => void;

  // Modals & Overlays
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAccountModalOpen: boolean;
  setIsAccountModalOpen: (open: boolean) => void;
  selectedOrderForTracking: Order | null;
  setSelectedOrderForTracking: (order: Order | null) => void;
  activeAccountTab: 'orders' | 'tracking' | 'profile';
  setActiveAccountTab: (tab: 'orders' | 'tracking' | 'profile') => void;
  openOrderTracker: (orderOrNumber: Order | string) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  sizeAssistantProduct: Product | null;
  setSizeAssistantProduct: (product: Product | null) => void;
  appliedRecommendedSize: { productId: string; size: Size } | null;
  setAppliedRecommendedSize: (val: { productId: string; size: Size } | null) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color: string, size: Size, quantity?: number, openDrawer?: boolean) => void;
  addOutfitToCart: (outfit: OutfitLook) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  deliveryFee: number;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  cartTotal: number;
  totalCartCount: number;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;

  // Orders & Customer Tracking
  orders: Order[];
  userOrders: Order[];
  savedProfile: OrderCustomerInfo | null;
  saveProfile: (profile: Partial<OrderCustomerInfo>) => void;
  phoneLookupQuery: string;
  setPhoneLookupQuery: (phone: string) => void;
  lookupOrders: (query: string) => Order[];
  createOrder: (customerInfo: {
    fullName: string;
    phone: string;
    governorate: string;
    city: string;
    address: string;
    notes?: string;
    whatsappOptIn?: boolean;
  }) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;
  deleteOrder: (orderId: string) => void;

  // Inventory
  updateStock: (productId: string, color: string, size: Size, newStock: number) => void;

  // Reviews
  reviews: ProductReview[];
  addReview: (review: Omit<ProductReview, 'id' | 'date'>) => void;
  approveReview: (reviewId: string) => void;
  deleteReview: (reviewId: string) => void;

  // Customers CRM
  customers: Customer[];

  // Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  toggleCouponStatus: (code: string) => void;

  // Analytics
  analytics: AnalyticsMetrics;

  // Notifications
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Quick Reset Demo
  resetToInitialData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'raqi_cart_v1',
  ORDERS: 'raqi_orders_v1',
  PRODUCTS: 'raqi_products_v1',
  REVIEWS: 'raqi_reviews_v1',
  CUSTOMERS: 'raqi_customers_v1',
  COUPONS: 'raqi_coupons_v1',
  WISHLIST: 'raqi_wishlist_v1',
  PROFILE: 'raqi_saved_profile_v1',
  USER_ORDER_IDS: 'raqi_user_order_ids_v1'
};

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map(item => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        cleaned[k] = stripUndefined(v);
      }
    }
    return cleaned as T;
  }
  return value;
}

function normalizeProductsWithGender(items: Product[]): Product[] {
  const normalized = items.map(p => ({
    ...p,
    gender: (p.gender || (p.id === 'raqi-02' ? 'unisex' : p.id.startsWith('jiji-w-') ? 'women' : 'men')) as ProductGender
  }));
  const hasWomens = normalized.some(p => p.gender === 'women');
  if (!hasWomens) {
    const existingIds = new Set(normalized.map(p => p.id));
    const missingWomens = INITIAL_PRODUCTS.filter(p => p.gender === 'women' && !existingIds.has(p.id));
    return [...normalized, ...missingWomens];
  }
  return normalized;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Internationalization state (Auto-detected from client environment or restored from preference)
  const [languageState, setLanguageState] = useState<{ language: Language; wasAutoDetected: boolean }>(() =>
    detectClientLanguage()
  );

  const language = languageState.language;
  const wasAutoDetected = languageState.wasAutoDetected;
  const isRTL = language === 'ar';

  const setLanguage = useCallback((newLang: Language) => {
    saveUserLanguage(newLang);
    setLanguageState({ language: newLang, wasAutoDetected: false });
  }, []);

  const t = useCallback(
    (key: keyof TranslationDictionary, fallback?: string): string => {
      const translated = getTranslation(language, key);
      return translated || fallback || String(key);
    },
    [language]
  );

  // Sync document root dir and lang attributes
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
      document.documentElement.lang = language;
    }
  }, [language, isRTL]);

  // Navigation state
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(INITIAL_PRODUCTS[0]);
  const [lastConfirmedOrder, setLastConfirmedOrder] = useState<Order | null>(null);

  // Modals & Drawers
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<Order | null>(null);
  const [activeAccountTab, setActiveAccountTab] = useState<'orders' | 'tracking' | 'profile'>('orders');
  const [phoneLookupQuery, setPhoneLookupQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [sizeAssistantProduct, setSizeAssistantProduct] = useState<Product | null>(null);
  const [appliedRecommendedSize, setAppliedRecommendedSize] = useState<{ productId: string; size: Size } | null>(null);

  // User's own orders & saved delivery profile
  const [userOrderIds, setUserOrderIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER_ORDER_IDS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedProfile, setSavedProfile] = useState<OrderCustomerInfo | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Orders State with initial fallback & local cache
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGender, setSelectedGender] = useState<'all' | ProductGender>('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [isWishlistFilter, setIsWishlistFilter] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Product State with Initial Fallback & Local Storage Cache
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return saved ? normalizeProductsWithGender(JSON.parse(saved)) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Firestore Realtime Synchronization & Initial Seeding
  const [isDbLoading, setIsDbLoading] = useState(true);
  const hasMigratedWomensRef = useRef(false);

  useEffect(() => {
    let unsubscribeProducts: () => void = () => {};
    let unsubscribeOrders: () => void = () => {};

    const initFirestore = async () => {
      try {
        const productsCol = collection(db, 'products');
        const ordersCol = collection(db, 'orders');

        // Set up real-time listener for products
        unsubscribeProducts = onSnapshot(
          productsCol,
          async (snapshot) => {
            if (snapshot.empty) {
              // Seed initial catalog to Firestore
              try {
                for (const prod of INITIAL_PRODUCTS) {
                  await setDoc(doc(db, 'products', prod.id), stripUndefined(prod));
                }
            } catch (seedErr) {
              logFirestoreError(seedErr, OperationType.WRITE, 'products');
            }
            setProducts(INITIAL_PRODUCTS);
          } else {
            const loadedProducts: Product[] = [];
            snapshot.forEach((docSnap) => {
              const raw = docSnap.data() as Omit<Product, 'id'>;
              const id = docSnap.id;
              const gender = (raw.gender || (id === 'raqi-02' ? 'unisex' : id.startsWith('jiji-w-') ? 'women' : 'men')) as ProductGender;
              loadedProducts.push({ id, ...raw, gender });
            });

            const hasWomens = loadedProducts.some(p => p.gender === 'women');
            if (!hasWomens && !hasMigratedWomensRef.current) {
              hasMigratedWomensRef.current = true;
              const existingIds = new Set(loadedProducts.map(p => p.id));
              const missingWomens = INITIAL_PRODUCTS.filter(
                p => p.gender === 'women' && !existingIds.has(p.id)
              );
              try {
                for (const wp of missingWomens) {
                  await setDoc(doc(db, 'products', wp.id), stripUndefined(wp));
                }
              } catch (migErr) {
                logFirestoreError(migErr, OperationType.WRITE, 'products');
              }
              setProducts([...loadedProducts, ...missingWomens]);
            } else {
              setProducts(loadedProducts);
            }
          }
          setIsDbLoading(false);
        },
        (error) => {
          logFirestoreError(error, OperationType.LIST, 'products');
          setIsDbLoading(false);
        }
      );

      // Set up real-time listener for orders
      unsubscribeOrders = onSnapshot(
        ordersCol,
        async (snapshot) => {
          if (snapshot.empty) {
            // Seed initial orders to Firestore for live testing
            try {
              for (const ord of INITIAL_ORDERS) {
                await setDoc(doc(db, 'orders', ord.id), stripUndefined(ord));
              }
            } catch (seedErr) {
              logFirestoreError(seedErr, OperationType.WRITE, 'orders');
            }
            setOrders(INITIAL_ORDERS);
          } else {
            const loadedOrders: Order[] = [];
            snapshot.forEach((docSnap) => {
              loadedOrders.push({ id: docSnap.id, ...(docSnap.data() as Omit<Order, 'id'>) });
            });
            loadedOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            setOrders(loadedOrders);
          }
        },
        (error) => {
          logFirestoreError(error, OperationType.LIST, 'orders');
        }
      );
    } catch (err) {
      logFirestoreError(err, OperationType.LIST, 'firestore_init');
      setIsDbLoading(false);
    }
    };

    initFirestore();

    return () => {
      unsubscribeProducts();
      unsubscribeOrders();
    };
  }, []);

  // CRUD Functions for Products with Firestore + Local Fallback
  const addProduct = async (productData: Omit<Product, 'id'>): Promise<Product> => {
    const newId = `jiji-${Date.now()}`;
    const newProduct: Product = stripUndefined({
      ...productData,
      id: newId
    });

    // Optimistic local update
    setProducts((prev) => [newProduct, ...prev]);

    try {
      await setDoc(doc(db, 'products', newId), newProduct);
    } catch (err) {
      logFirestoreError(err, OperationType.CREATE, `products/${newId}`);
    }

    return newProduct;
  };

  const updateProduct = async (productId: string, updates: Partial<Product>): Promise<void> => {
    const sanitizedUpdates = stripUndefined(updates);
    // Optimistic local update
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...sanitizedUpdates } : p))
    );

    try {
      await updateDoc(doc(db, 'products', productId), sanitizedUpdates as Record<string, unknown>);
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `products/${productId}`);
    }
  };

  const deleteProduct = async (productId: string): Promise<void> => {
    // Optimistic local update
    setProducts((prev) => prev.filter((p) => p.id !== productId));

    try {
      await deleteDoc(doc(db, 'products', productId));
    } catch (err) {
      logFirestoreError(err, OperationType.DELETE, `products/${productId}`);
    }
  };

  const updateProductInventory = async (
    productId: string,
    color: string,
    size: Size,
    newStock: number
  ): Promise<void> => {
    const existingProduct = products.find((p) => p.id === productId);
    if (!existingProduct) return;

    const updatedInventory = { ...(existingProduct.inventory || {}) };
    if (!updatedInventory[color]) {
      updatedInventory[color] = { S: 0, M: 0, L: 0, XL: 0, XXL: 0 };
    }
    updatedInventory[color] = {
      ...updatedInventory[color],
      [size]: Math.max(0, newStock)
    };

    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inventory: updatedInventory } : p))
    );

    try {
      await updateDoc(doc(db, 'products', productId), {
        inventory: updatedInventory
      });
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `products/${productId}`);
    }
  };

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
    } catch {
      return INITIAL_CUSTOMERS;
    }
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COUPONS);
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [analytics] = useState<AnalyticsMetrics>(INITIAL_ANALYTICS);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_ORDER_IDS, JSON.stringify(userOrderIds));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [userOrderIds]);

  useEffect(() => {
    try {
      if (savedProfile) {
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(savedProfile));
      }
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [savedProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [customers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(coupons));
    } catch (e) {
      console.warn('LocalStorage error', e);
    }
  }, [coupons]);

  // Keep selectedProduct & curated outfits synchronized with live products state
  const activeSelectedProduct = useMemo(() => {
    if (!selectedProduct) return null;
    return products.find(p => p.id === selectedProduct.id) || selectedProduct;
  }, [selectedProduct, products]);

  const liveOutfits = useMemo<OutfitLook[]>(() => {
    return INITIAL_OUTFITS.map(outfit => ({
      ...outfit,
      products: outfit.products.map(entry => ({
        ...entry,
        product: products.find(p => p.id === entry.product.id) || entry.product
      }))
    }));
  }, [products]);

  // Compute active user orders (placed on this device or matching customer phone or search query)
  const userOrders = useMemo(() => {
    const userPhoneClean = (savedProfile?.phone || '').replace(/\D/g, '');
    const lookupPhoneClean = phoneLookupQuery.replace(/\D/g, '');
    const lookupQueryUpper = phoneLookupQuery.trim().toUpperCase();

    const filtered = orders.filter(o => {
      // 1. Placed in this session / device
      if (userOrderIds.includes(o.id)) return true;
      // 2. Matches saved customer profile phone
      const orderPhoneClean = (o.customer?.phone || '').replace(/\D/g, '');
      if (userPhoneClean.length >= 4 && orderPhoneClean.includes(userPhoneClean)) return true;
      // 3. Matches active phone or order search query
      if (lookupQueryUpper && o.orderNumber.toUpperCase().includes(lookupQueryUpper)) return true;
      if (lookupPhoneClean.length >= 4 && orderPhoneClean.includes(lookupPhoneClean)) return true;
      return false;
    });

    // If user has not placed an order yet and didn't search, show recent orders so they can explore tracking
    if (filtered.length === 0 && !lookupQueryUpper && !userPhoneClean) {
      return orders.slice(0, 3);
    }
    return filtered;
  }, [orders, userOrderIds, savedProfile, phoneLookupQuery]);

  const lookupOrders = useCallback((query: string): Order[] => {
    const q = query.trim().toUpperCase();
    const phoneDigits = query.replace(/\D/g, '');
    if (!q && !phoneDigits) return [];
    return orders.filter(o => {
      const matchNum = o.orderNumber.toUpperCase().includes(q);
      const matchName = (o.customer?.fullName || o.customer?.name || '').toUpperCase().includes(q);
      const orderPhone = (o.customer?.phone || '').replace(/\D/g, '');
      const matchPhone = phoneDigits.length >= 4 && orderPhone.includes(phoneDigits);
      return matchNum || matchName || matchPhone;
    });
  }, [orders]);

  const openOrderTracker = useCallback((orderOrNumber: Order | string) => {
    let order: Order | undefined;
    if (typeof orderOrNumber === 'string') {
      order = orders.find(
        o => o.orderNumber.toUpperCase() === orderOrNumber.toUpperCase() || o.id === orderOrNumber
      );
    } else {
      order = orderOrNumber;
    }

    if (order) {
      setSelectedOrderForTracking(order);
      setActiveAccountTab('tracking');
      setIsAccountModalOpen(true);
    } else {
      showToast('Order not found', 'error');
    }
  }, [orders]);

  const saveProfile = useCallback((profile: Partial<OrderCustomerInfo>) => {
    setSavedProfile(prev => {
      const next: OrderCustomerInfo = {
        fullName: profile.fullName ?? prev?.fullName ?? '',
        phone: profile.phone ?? prev?.phone ?? '',
        governorate: profile.governorate ?? prev?.governorate ?? 'Tunis',
        city: profile.city ?? prev?.city ?? '',
        address: profile.address ?? prev?.address ?? '',
        notes: profile.notes ?? prev?.notes,
        whatsappOptIn: profile.whatsappOptIn ?? prev?.whatsappOptIn ?? true
      };
      return next;
    });
    showToast(t('saveProfileSuccess'), 'success');
  }, [t]);

  // Toast Helpers
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Navigate to product helper
  const navigateToProduct = (productOrSlug: Product | string) => {
    if (typeof productOrSlug === 'string') {
      const found = products.find(p => p.slug === productOrSlug || p.id === productOrSlug);
      if (found) {
        setSelectedProduct(found);
      }
    } else {
      setSelectedProduct(productOrSlug);
    }
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Wishlist toggle
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added to your wishlist ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  // Cart operations
  const addToCart = (
    product: Product,
    color: string,
    size: Size,
    quantity: number = 1,
    openDrawer: boolean = true
  ) => {
    const existingIndex = cart.findIndex(
      item => item.productId === product.id && item.selectedColor === color && item.selectedSize === size
    );

    if (existingIndex > -1) {
      setCart(prev => {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      });
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${color}-${size}-${Date.now()}`,
        productId: product.id,
        product,
        selectedColor: color,
        selectedSize: size,
        quantity,
        unitPrice: product.price
      };
      setCart(prev => [newItem, ...prev]);
    }

    showToast(`Added ${product.name} (${size}) to bag!`, 'success');
    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  // Add Complete Look to cart
  const addOutfitToCart = (outfit: OutfitLook) => {
    const newItems: CartItem[] = outfit.products.map(p => ({
      id: `${p.product.id}-${p.defaultColor}-${p.defaultSize}-${Math.random().toString(36).substring(2, 6)}`,
      productId: p.product.id,
      product: p.product,
      selectedColor: p.defaultColor,
      selectedSize: p.defaultSize,
      quantity: 1,
      unitPrice: Math.round(p.product.price * (1 - outfit.bundleDiscountPercent / 100))
    }));

    setCart(prev => [...newItems, ...prev]);
    showToast(`Added full "${outfit.title}" outfit (${outfit.bundleDiscountPercent}% bundle discount applied)!`, 'success');
    setIsCartDrawerOpen(true);
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  // Cart financial calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  // Free delivery over 150 DT across Tunisia, else 7 DT flat
  const deliveryFee = cartSubtotal >= 150 || cartSubtotal === 0 ? 0 : 7;

  // Coupon handling
  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const coupon = coupons.find(c => c.code === cleanCode && c.isActive);

    if (!coupon) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }

    if (coupon.minOrderAmount && cartSubtotal < coupon.minOrderAmount) {
      return {
        success: false,
        message: `Minimum order of ${coupon.minOrderAmount} DT required for code ${coupon.code}.`
      };
    }

    setAppliedCoupon(coupon);
    showToast(`Promo code ${coupon.code} applied!`, 'success');
    return { success: true, message: `Promo code ${coupon.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Promo code removed', 'info');
  };

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((cartSubtotal * appliedCoupon.discountValue) / 100);
    } else {
      discountAmount = Math.min(appliedCoupon.discountValue, cartSubtotal);
    }
  }

  const cartTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee);

  // Inventory Stock update (delegates to Firestore-backed updater)
  const updateStock = (productId: string, color: string, size: Size, newStock: number) => {
    void updateProductInventory(productId, color, size, newStock);
  };

  // Adjust inventory helper for orders (computes synchronously and persists to Firestore)
  const adjustInventoryForOrder = (order: Order, direction: 'decrement' | 'increment') => {
    const factor = direction === 'decrement' ? -1 : 1;
    const updatedProductsToSync: { id: string; inventory: Record<string, Record<Size, number>> }[] = [];

    const nextProducts = products.map(p => {
      const matchingItems = (order.items || []).filter(item => item.productId === p.id);
      if (matchingItems.length === 0) return p;

      const updatedInventory = { ...(p.inventory || {}) };
      matchingItems.forEach(item => {
        const colKey = item.color || item.selectedColor || '';
        const sizeKey = item.size || item.selectedSize;
        if (colKey && sizeKey && updatedInventory[colKey] && updatedInventory[colKey][sizeKey] !== undefined) {
          updatedInventory[colKey] = {
            ...updatedInventory[colKey],
            [sizeKey]: Math.max(0, updatedInventory[colKey][sizeKey] + factor * item.quantity)
          };
        }
      });

      updatedProductsToSync.push({ id: p.id, inventory: updatedInventory });
      return { ...p, inventory: updatedInventory };
    });

    if (updatedProductsToSync.length > 0) {
      setProducts(nextProducts);
      updatedProductsToSync.forEach(({ id, inventory }) => {
        updateDoc(doc(db, 'products', id), { inventory }).catch(err =>
          logFirestoreError(err, OperationType.UPDATE, `products/${id}`)
        );
      });
    }
  };

  // Order Placement (COD)
  const createOrder = (customerInfo: {
    fullName: string;
    phone: string;
    governorate: string;
    city: string;
    address: string;
    notes?: string;
    whatsappOptIn?: boolean;
  }): Order => {
    const orderNumber = `JIJI-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customer: {
        ...customerInfo,
        name: customerInfo.fullName
      },
      items: cart.map(item => ({
        id: item.id || `item-${Date.now()}-${Math.random()}`,
        productId: item.productId,
        productName: item.product?.name || 'jiji Fahion Piece',
        product: item.product,
        color: item.selectedColor,
        selectedColor: item.selectedColor,
        size: item.selectedSize,
        selectedSize: item.selectedSize,
        quantity: item.quantity,
        price: item.unitPrice,
        image: item.product?.images?.front || ''
      })),
      subtotal: cartSubtotal,
      deliveryFee,
      discount: discountAmount,
      discountAmount,
      couponCode: appliedCoupon?.code,
      total: cartTotal,
      paymentMethod: 'CASH_ON_DELIVERY',
      status: 'NEW',
      statusHistory: [
        {
          status: 'NEW',
          timestamp: new Date().toISOString(),
          note: 'Customer placed COD order online.'
        }
      ],
      trafficSource: 'Direct'
    };

    setOrders(prev => [newOrder, ...prev]);
    setLastConfirmedOrder(newOrder);

    // Save to userOrderIds & auto-save customer profile for 1-click fast reorders
    setUserOrderIds(prev => [newOrder.id, ...prev]);
    setSavedProfile(customerInfo);

    // Sync order to Firestore
    try {
      setDoc(doc(db, 'orders', newOrder.id), stripUndefined(newOrder)).catch(err => {
        console.warn('Could not sync new order to Firestore:', err);
      });
    } catch (e) {
      console.warn('Firestore order save error:', e);
    }

    // Update or add to Customer CRM
    setCustomers(prev => {
      const existing = prev.find(c => c.phone.replace(/\s+/g, '') === customerInfo.phone.replace(/\s+/g, ''));
      const orderedSizes = cart.map(i => i.selectedSize);
      if (existing) {
        return prev.map(c => {
          if (c.id === existing.id) {
            const nextCount = c.ordersCount + 1;
            return {
              ...c,
              name: customerInfo.fullName,
              governorate: customerInfo.governorate,
              city: customerInfo.city,
              ordersCount: nextCount,
              totalSpent: c.totalSpent + cartTotal,
              lastOrderDate: new Date().toISOString().split('T')[0],
              tier: nextCount >= 3 ? 'VIP' : 'Repeat',
              preferredSizes: Array.from(new Set([...c.preferredSizes, ...orderedSizes]))
            };
          }
          return c;
        });
      } else {
        const newCust: Customer = {
          id: `cust-${Date.now()}`,
          name: customerInfo.fullName,
          phone: customerInfo.phone,
          governorate: customerInfo.governorate,
          city: customerInfo.city,
          ordersCount: 1,
          totalSpent: cartTotal,
          lastOrderDate: new Date().toISOString().split('T')[0],
          preferredSizes: Array.from(new Set(orderedSizes)),
          tier: 'First-time'
        };
        return [newCust, ...prev];
      }
    });

    // Clear cart and redirect to order confirmation
    clearCart();
    setAppliedCoupon(null);
    setCurrentPage('order-confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return newOrder;
  };

  // Update order status (COD Lifecycle with inventory synchronization)
  const updateOrderStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    const targetOrder = orders.find(ord => ord.id === orderId);
    if (!targetOrder) return;

    const previousStatus = targetOrder.status;
    const updatedOrder: Order = {
      ...targetOrder,
      status: newStatus,
      statusHistory: [
        ...(targetOrder.statusHistory || []),
        {
          status: newStatus,
          timestamp: new Date().toISOString(),
          note: note || `Status transitioned from ${previousStatus} to ${newStatus}`
        }
      ]
    };

    setOrders(prev => prev.map(ord => (ord.id === orderId ? updatedOrder : ord)));

    // If transitioning to CONFIRMED for the first time -> decrement stock
    if (
      newStatus === 'CONFIRMED' &&
      previousStatus !== 'CONFIRMED' &&
      previousStatus !== 'PREPARING' &&
      previousStatus !== 'SHIPPED' &&
      previousStatus !== 'DELIVERED'
    ) {
      adjustInventoryForOrder(targetOrder, 'decrement');
    }

    // If transitioning to CANCELLED or RETURNED from an active state -> increment stock back
    if (
      (newStatus === 'CANCELLED' || newStatus === 'RETURNED') &&
      (previousStatus === 'CONFIRMED' || previousStatus === 'PREPARING' || previousStatus === 'SHIPPED')
    ) {
      adjustInventoryForOrder(targetOrder, 'increment');
    }

    // Sync updated status to Firestore
    updateDoc(
      doc(db, 'orders', orderId),
      stripUndefined({
        status: updatedOrder.status,
        statusHistory: updatedOrder.statusHistory
      })
    ).catch(err => logFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`));

    showToast(`Order status updated to ${newStatus}`, 'info');
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    deleteDoc(doc(db, 'orders', orderId)).catch(err =>
      logFirestoreError(err, OperationType.DELETE, `orders/${orderId}`)
    );
    showToast('Order removed from dashboard', 'info');
  };

  // Add Review
  const addReview = (reviewData: Omit<ProductReview, 'id' | 'date'>) => {
    const newRev: ProductReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now',
      status: 'approved'
    };
    setReviews(prev => [newRev, ...prev]);
    showToast('Thank you! Your verified review has been submitted.', 'success');
  };

  const approveReview = (reviewId: string) => {
    setReviews(prev =>
      prev.map(r => (r.id === reviewId ? { ...r, status: 'approved' as const } : r))
    );
    showToast('Review approved and published', 'success');
  };

  const deleteReview = (reviewId: string) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
    showToast('Review deleted', 'info');
  };

  // Add Coupon
  const addCoupon = (coupon: Coupon) => {
    setCoupons(prev => [coupon, ...prev]);
    showToast(`Coupon ${coupon.code} created!`, 'success');
  };

  const toggleCouponStatus = (code: string) => {
    setCoupons(prev =>
      prev.map(c => (c.code === code ? { ...c, isActive: !c.isActive } : c))
    );
  };

  // Reset Data Helper
  const resetToInitialData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCustomers(INITIAL_CUSTOMERS);
    setReviews(INITIAL_REVIEWS);
    setCoupons(INITIAL_COUPONS);
    setCart([]);
    setWishlist([]);
    localStorage.clear();
    showToast('Demo store data restored to initial state!', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRTL,
        wasAutoDetected,
        currentPage,
        setCurrentPage,
        selectedProduct: activeSelectedProduct,
        setSelectedProduct,
        navigateToProduct,
        lastConfirmedOrder,
        currentOrder: lastConfirmedOrder || orders[0] || null,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        updateProductInventory,
        isDbLoading,
        outfits: liveOutfits,
        searchQuery,
        setSearchQuery,
        selectedGender,
        setSelectedGender,
        selectedCategory,
        setSelectedCategory,
        selectedSort,
        setSelectedSort,
        isWishlistFilter,
        setIsWishlistFilter,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAccountModalOpen,
        setIsAccountModalOpen,
        selectedOrderForTracking,
        setSelectedOrderForTracking,
        activeAccountTab,
        setActiveAccountTab,
        openOrderTracker,
        savedProfile,
        saveProfile,
        phoneLookupQuery,
        setPhoneLookupQuery,
        userOrders,
        lookupOrders,
        quickViewProduct,
        setQuickViewProduct,
        sizeAssistantProduct,
        setSizeAssistantProduct,
        appliedRecommendedSize,
        setAppliedRecommendedSize,
        cart,
        addToCart,
        addOutfitToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        deliveryFee,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        cartTotal,
        totalCartCount,
        wishlist,
        toggleWishlist,
        orders,
        createOrder,
        updateOrderStatus,
        deleteOrder,
        updateStock,
        reviews,
        addReview,
        approveReview,
        deleteReview,
        customers,
        coupons,
        addCoupon,
        toggleCouponStatus,
        analytics,
        toasts,
        showToast,
        dismissToast,
        resetToInitialData
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
