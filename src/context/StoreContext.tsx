"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CatalogProduct, POLICY_CONTENT } from "@/data/catalog";

export type PolicyKey = keyof typeof POLICY_CONTENT;

export interface BagItem {
  productId: string;
  label: string;
  size: string;
  image: string;
  surface: "dark" | "light";
  quantity: number;
}

interface StoreContextValue {
  bag: BagItem[];
  bagCount: number;
  addToBag: (product: CatalogProduct, size: string) => void;
  updateQty: (productId: string, size: string, delta: number) => void;
  removeFromBag: (productId: string, size: string) => void;
  clearBag: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  accountOpen: boolean;
  setAccountOpen: (open: boolean) => void;
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  activeProduct: CatalogProduct | null;
  setActiveProduct: (product: CatalogProduct | null) => void;
  shopFilter: "ALL" | "TOPS" | "HOODIES" | "BOTTOMS";
  setShopFilter: (filter: "ALL" | "TOPS" | "HOODIES" | "BOTTOMS") => void;
  activePolicy: PolicyKey | null;
  setActivePolicy: (policy: PolicyKey | null) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const BAG_STORAGE_KEY = "the-grizzlies-inquiry-bag-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(null);
  const [shopFilter, setShopFilter] = useState<
    "ALL" | "TOPS" | "HOODIES" | "BOTTOMS"
  >("ALL");
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBag(parsed);
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage write errors
    }
  }, [bag, hydrated]);

  const addToBag = useCallback((product: CatalogProduct, size: string) => {
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          label: product.label,
          size,
          image: product.frontImage,
          surface: product.surface,
          quantity: 1,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const updateQty = useCallback(
    (productId: string, size: string, delta: number) => {
      setBag((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeFromBag = useCallback((productId: string, size: string) => {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      bag,
      bagCount,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      searchOpen,
      setSearchOpen,
      accountOpen,
      setAccountOpen,
      bagOpen,
      setBagOpen,
      activeProduct,
      setActiveProduct,
      shopFilter,
      setShopFilter,
      activePolicy,
      setActivePolicy,
    }),
    [
      bag,
      bagCount,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      searchOpen,
      accountOpen,
      bagOpen,
      activeProduct,
      shopFilter,
      activePolicy,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
