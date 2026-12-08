import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { addToWishlist, getWishlistIds, removeFromWishlist } from '../api/wishlistApi';
import useAuth from '../hooks/useAuth';

/** Ids of the logged-in user's saved laptops, shared by every card's heart button. */
export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [ids, setIds] = useState(() => new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    if (!isAuthenticated) { setIds(new Set()); return; }
    getWishlistIds()
      .then((list) => setIds(new Set(list.map(Number))))
      .catch(() => {})
      .finally(() => setReady(true));
  }, [isAuthenticated]);

  const isSaved = useCallback((id) => ids.has(Number(id)), [ids]);

  /** Optimistic toggle; rolls back if the request fails. */
  const toggle = useCallback(async (id) => {
    id = Number(id);
    const wasSaved = ids.has(id);
    const flip = (add) => setIds((prev) => {
      const next = new Set(prev);
      if (add) next.add(id); else next.delete(id);
      return next;
    });
    flip(!wasSaved);
    try {
      await (wasSaved ? removeFromWishlist(id) : addToWishlist(id));
    } catch (e) {
      flip(wasSaved);
      throw e;
    }
  }, [ids]);

  const value = useMemo(() => ({ isSaved, toggle, ready, count: ids.size }), [isSaved, toggle, ready, ids]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
