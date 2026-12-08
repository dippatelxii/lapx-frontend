import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist } from '../api/wishlistApi';
import LaptopGrid from '../components/laptop/LaptopGrid';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import useWishlist from '../hooks/useWishlist';

export default function WishlistPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const { isSaved, ready } = useWishlist();

  const load = () => {
    setError(null);
    getWishlist().then(setItems).catch(setError);
  };
  useEffect(load, []);

  if (error) return <ErrorMessage error={error} onRetry={load} />;
  if (!items || !ready) return <Loader />;
  // Un-hearting a card removes it from the list right away
  const visible = items.filter((l) => isSaved(l.id));
  return (
    <>
      <div className="page-head">
        <h2>My wishlist</h2>
        <span className="muted">{visible.length} saved</span>
      </div>
      <LaptopGrid items={visible} emptyMessage="No saved laptops yet. Tap the heart on any laptop to save it." />
      {visible.length === 0 && <Link to="/laptops" className="button">Browse laptops</Link>}
    </>
  );
}
