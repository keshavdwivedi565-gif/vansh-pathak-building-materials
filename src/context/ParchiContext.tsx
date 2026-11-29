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

export interface SavedSlipRecord {
  id: string;
  title: string;
  savedAt: string;
  items: ParchiItem[];
}

interface ParchiContextValue {
  items: ParchiItem[];
  savedSlips: SavedSlipRecord[];
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<ParchiItem, 'quantity'> & { quantity?: number }) => void;
  addItemsBulk: (incoming: Array<Omit<ParchiItem, 'quantity'> & { quantity?: number }>) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateUnit: (id: string, unit: string) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  saveCurrentSlip: (title: string) => boolean;
  loadSavedSlip: (savedId: string) => void;
  deleteSavedSlip: (savedId: string) => void;
  totalItemsCount: number;
}

const STORAGE_KEY = 'vpbm_requirement_slip_v1';
const SAVED_SLIPS_KEY = 'vpbm_saved_slips_v1';

const ParchiContext = createContext<ParchiContextValue | undefined>(undefined);

function mergeItemIntoList(
  prev: ParchiItem[],
  incoming: Omit<ParchiItem, 'quantity'> & { quantity?: number }
): ParchiItem[] {
  const qtyToAdd = incoming.quantity && incoming.quantity > 0 ? incoming.quantity : 1;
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
}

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

  const [savedSlips, setSavedSlips] = useState<SavedSlipRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_SLIPS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_SLIPS_KEY, JSON.stringify(savedSlips));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedSlips]);

  const addItem: ParchiContextValue['addItem'] = (incoming) => {
    setItems((prev) => mergeItemIntoList(prev, incoming));
  };

  const addItemsBulk: ParchiContextValue['addItemsBulk'] = (incomingList) => {
    setItems((prev) => incomingList.reduce((acc, item) => mergeItemIntoList(acc, item), prev));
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

  const saveCurrentSlip = (rawTitle: string): boolean => {
    const title = rawTitle.trim();
    if (!title || items.length === 0) return false;
    const record: SavedSlipRecord = {
      id: `slip_${Date.now()}`,
      title,
      savedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
      }),
      items: items.map((it) => ({ ...it })),
    };
    setSavedSlips((prev) => [record, ...prev].slice(0, 8));
    return true;
  };

  const loadSavedSlip = (savedId: string) => {
    const found = savedSlips.find((s) => s.id === savedId);
    if (!found) return;
    setItems(found.items.map((it) => ({ ...it })));
  };

  const deleteSavedSlip = (savedId: string) => {
    setSavedSlips((prev) => prev.filter((s) => s.id !== savedId));
  };

  return (
    <ParchiContext.Provider
      value={{
        items,
        savedSlips,
        drawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        addItem,
        addItemsBulk,
        updateQuantity,
        updateUnit,
        removeItem,
        clearItems,
        saveCurrentSlip,
        loadSavedSlip,
        deleteSavedSlip,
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
