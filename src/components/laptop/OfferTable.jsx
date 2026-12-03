import { formatPrice } from '../../utils/format';

/** The core LapX feature: the same laptop's price on every retailer, cheapest highlighted. */
export default function OfferTable({ offers }) {
  if (!offers?.length) return null;
  return (
    <table className="table">
      <thead>
        <tr><th>Retailer</th><th>Condition</th><th>Price</th><th /></tr>
      </thead>
      <tbody>
        {offers.map((o) => (
          <tr key={o.laptopId} className={o.lowest ? 'lowest' : ''}>
            <td>{o.sourceSite}</td>
            <td>{o.condition}</td>
            <td>{formatPrice(o.priceCad)} {o.lowest && <span className="badge">Lowest</span>}</td>
            <td><a href={o.productUrl} target="_blank" rel="noreferrer">View on site</a></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
