import { formatPrice } from '../../utils/format';
import { SITES } from '../../utils/constants';

/**
 * "Where to buy": every retailer LapX tracks. Retailers selling this exact laptop (same group) show their
 * price, cheapest highlighted; the rest are listed as "Not listed" so the user sees the full picture.
 */
export default function OfferTable({ offers = [] }) {
  const listedSites = new Set(offers.map((o) => o.sourceSite));
  const missing = SITES.filter((s) => !listedSites.has(s));

  return (
    <>
      <p className="muted small offer-summary">
        Listed at {listedSites.size} of {SITES.length} retailers we track
      </p>
      <table className="table offer-table">
        <thead>
          <tr><th>Retailer</th><th>Condition</th><th>Price</th><th /></tr>
        </thead>
        <tbody>
          {offers.map((o) => (
            <tr key={o.laptopId} className={o.lowest ? 'lowest' : ''}>
              <td><strong>{o.sourceSite}</strong></td>
              <td>{o.condition}</td>
              <td>{formatPrice(o.priceCad)} {o.lowest && offers.length > 1 && <span className="badge">Lowest</span>}</td>
              <td><a href={o.productUrl} target="_blank" rel="noreferrer">View on site ↗</a></td>
            </tr>
          ))}
          {missing.map((site) => (
            <tr key={site} className="missing">
              <td><strong>{site}</strong></td>
              <td colSpan={3}>Not listed at this retailer</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
