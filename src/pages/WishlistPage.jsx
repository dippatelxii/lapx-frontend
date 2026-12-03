import { useEffect, useState } from 'react';
import { getWishlist, removeFromWishlist } from '../api/wishlistApi';
import LaptopCard from '../components/laptop/LaptopCard';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';

export default function WishlistPage() {
  const [items, setItems] = useState(null);

  const load = () => getWishlist().then(setItems).catch(() => setItems([]));
  useEffect(() => { load(); }, []);

  if (!items) return <Loader />;
  return (
    <>
      <h2>My wishlist</h2>
      {items.length === 0 ? <EmptyState message="No saved laptops yet." /> : (
        <div className="grid">
          {items.map((l) => (
            <div key={l.id}>
              <LaptopCard laptop={l} />
              <button onClick={() => removeFromWishlist(l.id).then(load)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
