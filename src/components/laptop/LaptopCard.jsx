import { Link } from 'react-router-dom';
import { formatPrice, formatStorage } from '../../utils/format';
import useCompare from '../../hooks/useCompare';

/** badge: optional small label, e.g. "relevance 6" or "94% match" */
export default function LaptopCard({ laptop, badge }) {
  const { toggle, isSelected } = useCompare();
  return (
    <article className="card">
      <Link to={`/laptops/${laptop.id}`} className="card-title">{laptop.title}</Link>
      <div className="specs muted">
        {[laptop.cpuModel, laptop.ramGb && `${laptop.ramGb} GB RAM`, laptop.storageGb && formatStorage(laptop.storageGb),
          laptop.screenIn && `${laptop.screenIn}"`].filter(Boolean).join(' · ')}
      </div>
      <div className="card-footer">
        <strong>{formatPrice(laptop.priceCad)}</strong>
        <span className="muted">{laptop.sourceSite}</span>
        {laptop.condition && laptop.condition !== 'New' && <span className="tag">{laptop.condition}</span>}
        {badge && <span className="muted small">{badge}</span>}
        <label className="compare-toggle">
          <input type="checkbox" checked={isSelected(laptop.id)} onChange={() => toggle(laptop)} /> Compare
        </label>
      </div>
    </article>
  );
}
