import { createContext, useCallback, useMemo, useState } from 'react';
import { MAX_COMPARE } from '../utils/constants';

/** Holds the (max 2) laptops the user picked for comparison, across pages. */
export const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [items, setItems] = useState([]); // [{ id, title }]

  const toggle = useCallback((laptop) => {
    setItems((prev) => {
      if (prev.some((l) => l.id === laptop.id)) return prev.filter((l) => l.id !== laptop.id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, { id: laptop.id, title: laptop.title }];
    });
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const isSelected = useCallback((id) => items.some((l) => l.id === id), [items]);

  const value = useMemo(() => ({ items, toggle, clear, isSelected }), [items, toggle, clear, isSelected]);
  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}
