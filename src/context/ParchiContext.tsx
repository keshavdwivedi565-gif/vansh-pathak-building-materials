import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { BilingualText } from '../data/businessData';

export interface ParchiItem {
  id: string;
  name: BilingualText;
  hsnCode?: string;
  quantity: number;
  unit: string;
  allowedUnits: string[];
  note?: string;
}

export interface EnquiryPreset {
  division?: string;
  productName?: string;
}

interface ParchiContextValue {
  items: ParchiItem[];
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  enquiryOpen: boolean;
  enquiryPreset: EnquiryPreset | null;
  openEnquiry: (preset?: EnquiryPreset) => void;
  closeEnquiry: () => void;
  addItem: (item: Omit<ParchiItem, 'quantity'> & { quantity?: number }) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateUnit: (id: string, unit: string) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  totalItemsCount: number;
}

const STORAGE_KEY = 'vpbm_requirement_slip_v1';

const ParchiContext = createContext<ParchiContextValue | undefined>(undefined);

export function ParchiProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ParchiItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPreset, setEnquiryPreset] = useState<EnquiryPreset | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addItem: ParchiContextValue['addItem'] = (incoming) => {
    const qtyToAdd = incoming.quantity && incoming.quantity > 0 ? incoming.quantity : 1;
    setItems((prev) => {
      const existing = prev.find((it) => it.id === incoming.id);
      if (existing) {
        return prev.map((it) =>
          it.id === incoming.id ? { ...it, quantity: it.quantity + qtyToAdd } : it
        );
      }
      return [
        ...prev,
        {
          id: incoming.id,
          name: incoming.name,
          hsnCode: incoming.hsnCode,
          quantity: qtyToAdd,
          unit: incoming.unit,
          allowedUnits: incoming.allowedUnits.length ? incoming.allowedUnits : [incoming.unit],
          note: incoming.note,
        },
      ];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((it) => it.id !== id));
      return;
    }
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, quantity } : it)));
  };

  const updateUnit = (id: string, unit: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, unit } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const clearItems = () => setItems([]);

  const openEnquiry = (preset?: EnquiryPreset) => {
    setEnquiryPreset(preset ?? null);
    setEnquiryOpen(true);
  };

  return (
    <ParchiContext.Provider
      value={{
        items,
        drawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        enquiryOpen,
        enquiryPreset,
        openEnquiry,
        closeEnquiry: () => setEnquiryOpen(false),
        addItem,
        updateQuantity,
        updateUnit,
        removeItem,
        clearItems,
        totalItemsCount: items.length,
      }}
    >
      {children}
    </ParchiContext.Provider>
  );
}

export function useParchi(): ParchiContextValue {
  const ctx = useContext(ParchiContext);
  if (!ctx) {
    throw new Error('useParchi must be used inside ParchiProvider');
  }
  return ctx;
}
