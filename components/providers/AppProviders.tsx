"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import type { PriceTier } from "@/lib/products";
import { getActiveTier } from "@/lib/products";

const STORAGE_KEY = "gemora_wholesale_bag_v1";

export interface BagItem {
  key: string; // `${productId}__${color}`
  productId: string;
  slug: string;
  sku: string;
  name: string;
  image: string;
  color: string;
  quantity: number;
  packSize: number;
  moq: number;
  tiers: PriceTier[];
}

interface AddItemInput {
  productId: string;
  slug: string;
  sku: string;
  name: string;
  image: string;
  color: string;
  quantity: number;
  packSize: number;
  moq: number;
  tiers: PriceTier[];
}

interface InquiryBagContextValue {
  items: BagItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: AddItemInput, shouldOpen?: boolean) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  totalPieces: number;
  estimatedTotal: number;
}

const InquiryBagContext = createContext<InquiryBagContextValue | null>(null);

const EMPTY_BAG: BagItem[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: BagItem[] = EMPTY_BAG;

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = null;
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): BagItem[] {
  if (typeof window === "undefined") return EMPTY_BAG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_BAG;
      return EMPTY_BAG;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? (parsed as BagItem[]) : EMPTY_BAG;
    return cachedParsed;
  } catch {
    return EMPTY_BAG;
  }
}

function getServerSnapshot(): BagItem[] {
  return EMPTY_BAG;
}

function writeStorage(next: BagItem[]) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    cachedParsed = next;
  }
  emitChange();
}

export function AppProviders({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [isOpen, setIsOpen] = useState(false);

  // Close transient drawer automatically on route change (Next.js Activity safety)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((input: AddItemInput, shouldOpen = false) => {
    const key = `${input.productId}__${input.color}`;
    const current = getSnapshot();
    const existing = current.find((entry) => entry.key === key);

    let next: BagItem[];
    if (existing) {
      next = current.map((entry) =>
        entry.key === key
          ? { ...entry, quantity: entry.quantity + input.quantity }
          : entry
      );
    } else {
      next = [
        ...current,
        {
          key,
          ...input,
        },
      ];
    }
    writeStorage(next);
    if (shouldOpen) {
      setIsOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const current = getSnapshot();
    const next = current.map((entry) =>
      entry.key === key
        ? { ...entry, quantity: Math.max(entry.moq, quantity) }
        : entry
    );
    writeStorage(next);
  }, []);

  const removeItem = useCallback((key: string) => {
    const current = getSnapshot();
    writeStorage(current.filter((entry) => entry.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    writeStorage([]);
  }, []);

  const { totalPieces, estimatedTotal } = useMemo(() => {
    let pieces = 0;
    let total = 0;
    for (const item of items) {
      const tier = getActiveTier(item.tiers, item.quantity);
      pieces += item.quantity;
      total += tier.unitPrice * item.quantity;
    }
    return { totalPieces: pieces, estimatedTotal: total };
  }, [items]);

  const value = useMemo<InquiryBagContextValue>(
    () => ({
      items,
      isOpen,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      totalPieces,
      estimatedTotal,
    }),
    [
      items,
      isOpen,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      totalPieces,
      estimatedTotal,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <InquiryBagContext.Provider value={value}>
        {children}
      </InquiryBagContext.Provider>
    </MotionConfig>
  );
}

export function useInquiryBag() {
  const ctx = useContext(InquiryBagContext);
  if (!ctx) {
    throw new Error("useInquiryBag must be used inside AppProviders");
  }
  return ctx;
}
