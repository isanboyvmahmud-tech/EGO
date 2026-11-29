import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations, TranslationTree } from '../i18n/translations';
import { PERFUMES } from '../data/perfumes';
import { CartItem, Language, ThemeMode, VolumeMl } from '../types';

interface ToastState {
  id: number;
  message: string;
}

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  t: TranslationTree;
  cart: CartItem[];
  addToCart: (productId: string, volume?: VolumeMl, quantity?: number) => void;
  updateCartQuantity: (productId: string, volume: VolumeMl, quantity: number) => void;
  removeFromCart: (productId: string, volume: VolumeMl) => void;
  clearCart: () => void;
  cartCount: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toast: ToastState | null;
  showToast: (message: string) => void;
  isQrOpen: boolean;
  setQrOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  LANG: 'nafis_parfum_lang',
  THEME: 'nafis_parfum_theme',
  CART: 'nafis_parfum_cart',
  WISHLIST: 'nafis_parfum_wishlist',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    return saved === 'ru' ? 'ru' : 'uz';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });

  const [cart, setCart] = useState<CartItem[]>(() =>
    readJsonStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );

  const [wishlist, setWishlist] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );

  const [toast, setToast] = useState<ToastState | null>(null);
  const [isQrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string) => {
    setToast({ id: Date.now(), message });
  };

  const t = useMemo(() => translations[lang], [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'uz' ? 'ru' : 'uz'));

  const setTheme = (next: ThemeMode) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));

  const addToCart = (productId: string, volume: VolumeMl = 50, quantity = 1) => {
    const product = PERFUMES.find((p) => p.id === productId);
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.volume === volume
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.volume === volume
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, volume, quantity }];
    });
    if (product) {
      showToast(`${product.name[lang]} (${volume} ml) — ${t.product.addedToCart}`);
    }
  };

  const updateCartQuantity = (productId: string, volume: VolumeMl, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, volume);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.volume === volume ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string, volume: VolumeMl) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.volume === volume))
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const toggleWishlist = (productId: string) => {
    const product = PERFUMES.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      if (product) {
        showToast(
          exists
            ? `${product.name[lang]} — ${t.product.removeFromWishlist}`
            : `${product.name[lang]} — ${t.product.addToWishlist}`
        );
      }
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
        t,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        wishlist,
        toggleWishlist,
        isWishlisted,
        toast,
        showToast,
        isQrOpen,
        setQrOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
