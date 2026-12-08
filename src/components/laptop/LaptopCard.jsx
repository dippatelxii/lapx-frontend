import { Link, useLocation, useNavigate } from 'react-router-dom';
import { formatPrice, formatStorage } from '../../utils/format';
import useCompare from '../../hooks/useCompare';
import useWishlist from '../../hooks/useWishlist';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { getErrorMessage } from '../../utils/errors';
import { MAX_COMPARE } from '../../utils/constants';
import Icon from '../common/Icon';
import RelevanceBadge from './RelevanceBadge';

/**
 * badge: optional small label, e.g. "94% match" (similar laptops)
 * relevance: { score, matchedTerms, queryTerms } from page ranking, shown as a badge when keywords were searched
 */
export default function LaptopCard({ laptop, badge, relevance }) {
  const { toggle, isSelected, items: compareItems } = useCompare();
  const { showToast } = useToast();
  const wishlist = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const saved = wishlist.isSaved(laptop.id);
  const comparing = isSelected(laptop.id);

  const onHeart = () => {
    if (!isAuthenticated) { navigate('/login', { state: { from: location } }); return; }
    wishlist.toggle(laptop.id).catch((e) => showToast(`Couldn't update your wishlist. ${getErrorMessage(e)}`, 'error'));
  };

  const specs = [
    laptop.cpuModel,
    laptop.ramGb && `${laptop.ramGb} GB RAM`,
    laptop.storageGb && formatStorage(laptop.storageGb),
    laptop.screenIn && `${laptop.screenIn}"`,
  ].filter(Boolean);

  return (
    <article className={`card${comparing ? ' is-comparing' : ''}`}>
      <div className="card-top">
        <span className="store-badge">{laptop.sourceSite}</span>
        {laptop.condition && laptop.condition !== 'New' && <span className="tag">{laptop.condition}</span>}
        {badge && <span className="muted small card-badge">{badge}</span>}
      </div>

      {relevance && <RelevanceBadge {...relevance} />}

      <Link to={`/laptops/${laptop.id}`} className="card-title">{laptop.title}</Link>

      {specs.length > 0 && (
        <ul className="spec-chips">
          {specs.map((s) => <li key={s}>{s}</li>)}
        </ul>
      )}

      <div className="card-price-row">
        <strong className="card-price">{formatPrice(laptop.priceCad)}</strong>
        <Link to={`/laptops/${laptop.id}`} className="card-link">View offers <Icon name="arrow" size={14} /></Link>
      </div>

      <div className="card-footer">
        <div className="card-actions">
          <button
            type="button"
            className={`heart-btn${saved ? ' is-saved' : ''}`}
            onClick={onHeart}
            aria-pressed={saved}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            title={isAuthenticated ? (saved ? 'Remove from wishlist' : 'Save to wishlist') : 'Log in to save'}
          >
            <Icon name="heart" filled={saved} />
          </button>
          <button
            type="button"
            className={`compare-btn${comparing ? ' is-active' : ''}`}
            onClick={() => {
              if (!comparing && compareItems.length >= MAX_COMPARE) {
                showToast(`You can compare ${MAX_COMPARE} laptops at a time. Remove one first.`, 'info');
                return;
              }
              toggle(laptop);
            }}
            aria-pressed={comparing}
          >
            <Icon name={comparing ? 'check' : 'compare'} size={16} /> {comparing ? 'Comparing' : 'Compare'}
          </button>
        </div>
      </div>
    </article>
  );
}
