import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Product,
  CartItem,
  Order,
  PromoCode,
  ShippingOption,
  ShippingAddress,
  CurrencyCode,
  CurrencyConfig,
  ToastMessage,
  FilterState,
} from '../types';
import { INITIAL_PRODUCTS, PROMO_CODES, SHIPPING_OPTIONS } from '../data/products';
import confetti from 'canvas-confetti';

export const CURRENCY_CONFIGS: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1.0 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79 },
  JPY: { code: 'JPY', symbol: '¥', rate: 155.0 },
};

export type AppRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'order-success'
  | 'orders'
  | 'wishlist'
  | 'architecture';

interface StoreContextType {
  // Navigation & Routing
  currentRoute: AppRoute;
  routeParams: Record<string, string>;
  navigate: (route: AppRoute, params?: Record<string, string>) => void;

  // Products
  products: Product[];
  isLoadingProducts: boolean;
  featuredProducts: Product[];
  trendingProducts: Product[];
  refreshProducts: () => Promise<void>;

  // Filters
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  setCategoryFilter: (category: string) => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  selectedShipping: ShippingOption;
  setSelectedShipping: (shipping: ShippingOption) => void;

  // Financial Calculations
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  taxAmount: number;
  totalAmount: number;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;

  // Wishlist
  wishlist: string[]; // Product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders
  orders: Order[];
  currentOrder: Order | null;
  placeOrder: (
    shippingAddress: ShippingAddress,
    paymentMethod: 'credit-card' | 'paypal' | 'apple-pay' | 'cod'
  ) => Promise<{ success: boolean; order?: Order; error?: string }>;
  fetchOrderById: (orderId: string) => Promise<Order | null>;

  // Quick View Modal
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // AI Shopping Assistant Drawer
  isAiAdvisorOpen: boolean;
  setIsAiAdvisorOpen: (open: boolean) => void;
  openAiAdvisorWithPrompt?: (prompt: string) => void;
  aiInitialPrompt: string;
  setAiInitialPrompt: (prompt: string) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (type: 'success' | 'info' | 'warning' | 'error', title: string, message?: string) => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Client-Side Routing State
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('home');
  const [routeParams, setRouteParams] = useState<Record<string, string>>({});

  // Sync hash routing
  const syncRouteFromHash = useCallback(() => {
    const hash = window.location.hash.replace(/^#\/?/, '') || 'home';
    const parts = hash.split('/');
    const mainRoute = parts[0] as AppRoute;

    const validRoutes: AppRoute[] = [
      'home',
      'shop',
      'product',
      'cart',
      'checkout',
      'order-success',
      'orders',
      'wishlist',
      'architecture',
    ];

    if (validRoutes.includes(mainRoute)) {
      setCurrentRoute(mainRoute);
      if (mainRoute === 'product' && parts[1]) {
        setRouteParams({ id: parts[1] });
      } else if (mainRoute === 'order-success' && parts[1]) {
        setRouteParams({ orderId: parts[1] });
      } else {
        setRouteParams({});
      }
    } else {
      setCurrentRoute('home');
      setRouteParams({});
    }
  }, []);

  useEffect(() => {
    syncRouteFromHash();
    window.addEventListener('hashchange', syncRouteFromHash);
    return () => window.removeEventListener('hashchange', syncRouteFromHash);
  }, [syncRouteFromHash]);

  const navigate = useCallback((route: AppRoute, params?: Record<string, string>) => {
    setCurrentRoute(route);
    setRouteParams(params || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let newHash = `#/${route}`;
    if (route === 'product' && params?.id) {
      newHash = `#/${route}/${params.id}`;
    } else if (route === 'order-success' && params?.orderId) {
      newHash = `#/${route}/${params.orderId}`;
    }
    window.history.pushState(null, '', newHash);
  }, []);

  // 2. Products State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(false);

  const refreshProducts = useCallback(async () => {
    try {
      setIsLoadingProducts(true);
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      }
    } catch (err) {
      console.warn('Using fallback seed products catalog:', err);
    } finally {
      setIsLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const featuredProducts = products.filter((p) => p.isFeatured);
  const trendingProducts = products.filter((p) => p.isTrending || p.rating >= 4.8);

  // 3. Filter State
  const initialFilterState: FilterState = {
    search: '',
    category: 'all',
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    inStockOnly: false,
    sortBy: 'featured',
    tags: [],
  };
  const [filterState, setFilterState] = useState<FilterState>(initialFilterState);

  const resetFilters = useCallback(() => {
    setFilterState(initialFilterState);
  }, []);

  const setCategoryFilter = useCallback((category: string) => {
    setFilterState((prev) => ({ ...prev, category }));
    navigate('shop');
  }, [navigate]);

  // 4. Cart State (Persistent via LocalStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('apex_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('apex_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const addToast = useCallback(
    (type: 'success' | 'info' | 'warning' | 'error', title: string, message?: string) => {
      const id = `toast-${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, selectedColor?: string) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && item.selectedColor === selectedColor
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          const newQty = Math.min(product.stock, updated[existingIndex].quantity + quantity);
          updated[existingIndex] = { ...updated[existingIndex], quantity: newQty };
          return updated;
        } else {
          return [...prev, { product, quantity: Math.min(product.stock, quantity), selectedColor }];
        }
      });
      addToast('success', 'Added to Cart', `${product.name} (${quantity}x)`);
    },
    [addToast]
  );

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.product.id !== productId);
      }
      return prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      addToast('info', 'Item Removed', 'Product removed from shopping cart');
    },
    [addToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Promo Code & Shipping
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [selectedShipping, setSelectedShipping] = useState<ShippingOption>(SHIPPING_OPTIONS[0]);

  const applyPromoCode = useCallback(
    (codeStr: string) => {
      const codeUpper = codeStr.trim().toUpperCase();
      const promo = PROMO_CODES.find((p) => p.code === codeUpper);
      if (!promo) {
        return { success: false, message: 'Invalid or expired promotional code' };
      }
      setAppliedPromo(promo);
      addToast('success', 'Promo Code Applied!', promo.description);
      return { success: true, message: promo.description };
    },
    [addToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    addToast('info', 'Promo Removed', 'Discount removed from checkout');
  }, [addToast]);

  // 5. Currency State
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const setCurrency = useCallback((curr: CurrencyCode) => {
    setCurrencyState(curr);
  }, []);

  const formatPrice = useCallback(
    (usdAmount: number): string => {
      const config = CURRENCY_CONFIGS[currency];
      const converted = usdAmount * config.rate;

      if (currency === 'JPY') {
        return `${config.symbol}${Math.round(converted).toLocaleString()}`;
      }
      return `${config.symbol}${converted.toFixed(2)}`;
    },
    [currency]
  );

  // Financial Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountPercent) {
      discountAmount = (subtotal * appliedPromo.discountPercent) / 100;
    } else if (appliedPromo.discountFixed) {
      discountAmount = Math.min(subtotal, appliedPromo.discountFixed);
    }
  }

  const shippingAmount = subtotal > 0 ? selectedShipping.price : 0;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount * 0.0825; // 8.25% standard tax
  const totalAmount = Math.max(0, taxableAmount + shippingAmount + taxAmount);

  // 6. Wishlist State
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('apex_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('apex_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        const product = products.find((p) => p.id === productId);
        if (exists) {
          addToast('info', 'Removed from Wishlist', product?.name);
        } else {
          addToast('success', 'Saved to Wishlist', product?.name);
        }
        return next;
      });
    },
    [products, addToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  // 7. Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('apex_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('apex_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const placeOrder = useCallback(
    async (
      shippingAddress: ShippingAddress,
      paymentMethod: 'credit-card' | 'paypal' | 'apple-pay' | 'cod'
    ) => {
      try {
        const orderPayload = {
          items: [...cart],
          subtotal,
          discount: discountAmount,
          shipping: shippingAmount,
          tax: taxAmount,
          total: totalAmount,
          currency,
          shippingAddress,
          shippingOption: selectedShipping,
          paymentMethod,
        };

        // Call backend server endpoint
        let createdOrder: Order;
        try {
          const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderPayload),
          });
          const data = await res.json();
          createdOrder = data.order;
        } catch {
          // Fallback client order generation if offline
          createdOrder = {
            id: `ord-${Date.now()}`,
            orderNumber: `APX-${Math.floor(100000 + Math.random() * 900000)}`,
            createdAt: new Date().toISOString(),
            ...orderPayload,
            status: 'processing',
            trackingNumber: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
            estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString(
              'en-US',
              { month: 'short', day: 'numeric', year: 'numeric' }
            ),
          };
        }

        setOrders((prev) => [createdOrder, ...prev]);
        setCurrentOrder(createdOrder);
        clearCart();
        setAppliedPromo(null);

        // Celebratory Confetti
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch (e) {
          console.warn(e);
        }

        addToast('success', 'Order Confirmed!', `Order #${createdOrder.orderNumber} placed successfully.`);
        navigate('order-success', { orderId: createdOrder.id });
        return { success: true, order: createdOrder };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Checkout failed';
        addToast('error', 'Checkout Error', msg);
        return { success: false, error: msg };
      }
    },
    [
      cart,
      subtotal,
      discountAmount,
      shippingAmount,
      taxAmount,
      totalAmount,
      currency,
      selectedShipping,
      clearCart,
      addToast,
      navigate,
    ]
  );

  const fetchOrderById = useCallback(
    async (orderId: string): Promise<Order | null> => {
      const local = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
      if (local) return local;
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        if (res.ok) {
          const data = await res.json();
          return data.order;
        }
      } catch (err) {
        console.error(err);
      }
      return null;
    },
    [orders]
  );

  // 8. Quick View & AI Advisor UI Modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState<boolean>(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string>('');

  const openAiAdvisorWithPrompt = useCallback((prompt: string) => {
    setAiInitialPrompt(prompt);
    setIsAiAdvisorOpen(true);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        currentRoute,
        routeParams,
        navigate,
        products,
        isLoadingProducts,
        featuredProducts,
        trendingProducts,
        refreshProducts,
        filterState,
        setFilterState,
        resetFilters,
        setCategoryFilter,
        cart,
        cartCount,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        selectedShipping,
        setSelectedShipping,
        subtotal,
        discountAmount,
        shippingAmount,
        taxAmount,
        totalAmount,
        currency,
        setCurrency,
        formatPrice,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        currentOrder,
        placeOrder,
        fetchOrderById,
        quickViewProduct,
        setQuickViewProduct,
        isAiAdvisorOpen,
        setIsAiAdvisorOpen,
        openAiAdvisorWithPrompt,
        aiInitialPrompt,
        setAiInitialPrompt,
        toasts,
        addToast,
        removeToast,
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
