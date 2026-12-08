import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getLaptop } from '../api/laptopApi';
import OfferTable from '../components/laptop/OfferTable';
import SpecTable from '../components/laptop/SpecTable';
import SimilarLaptops from '../components/laptop/SimilarLaptops';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import useAuth from '../hooks/useAuth';
import useCompare from '../hooks/useCompare';
import useWishlist from '../hooks/useWishlist';
import useToast from '../hooks/useToast';
import { getErrorMessage } from '../utils/errors';
import { formatPrice } from '../utils/format';

export default function LaptopDetailPage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { toggle, isSelected } = useCompare();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const wishlist = useWishlist();
  const { showToast } = useToast();
  const [reload, setReload] = useState(0);
  const saved = wishlist.isSaved(id);

  useEffect(() => {
    setData(null);
    setError(null);
    getLaptop(id).then(setData).catch(setError);
  }, [id, reload]);

  const toggleSaved = () =>
    wishlist.toggle(id).catch((e) => showToast(`Couldn't update your wishlist. ${getErrorMessage(e)}`, 'error'));

  if (error) return <ErrorMessage error={error} onRetry={() => setReload((n) => n + 1)} />;
  if (!data) return <Loader />;
  const { laptop, offers } = data;
  const lowest = offers.find((o) => o.lowest);

  return (
    <>
      <h2>{laptop.title}</h2>
      {lowest && (
        <p className="lead">
          Lowest price: <strong>{formatPrice(lowest.priceCad)}</strong> at {lowest.sourceSite}
          {offers.length > 1 && <span className="muted"> · compared across {offers.length} offers</span>}
        </p>
      )}
      <div className="actions">
        {isAuthenticated
          ? <button onClick={toggleSaved}>{saved ? '♥ Saved – remove' : '♡ Save to wishlist'}</button>
          : <Link to="/login" className="button secondary">Log in to save</Link>}
        <button onClick={() => toggle(laptop)}>{isSelected(laptop.id) ? 'Remove from compare' : 'Add to compare'}</button>
        {laptop.productUrl && (
          <Link className="button secondary" to={`/tools?url=${encodeURIComponent(laptop.productUrl)}`}>Word frequency on this page</Link>
        )}
      </div>

      <h3>Where to buy</h3>
      <OfferTable offers={offers} />

      <h3>Specifications</h3>
      <SpecTable laptop={laptop} />

      <SimilarLaptops laptopId={laptop.id} />
    </>
  );
}
