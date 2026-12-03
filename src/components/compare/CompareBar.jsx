import { Link } from 'react-router-dom';
import useCompare from '../../hooks/useCompare';
import { MAX_COMPARE } from '../../utils/constants';

/** Sticky bar showing the laptops picked for comparison. */
export default function CompareBar() {
  const { items, toggle, clear } = useCompare();
  if (!items.length) return null;
  return (
    <div className="compare-bar">
      {items.map((l) => (
        <span key={l.id} className="chip">
          {l.title.slice(0, 40)}… <button onClick={() => toggle(l)}>×</button>
        </span>
      ))}
      {items.length === MAX_COMPARE
        ? <Link to="/compare" className="button">Compare now</Link>
        : <span className="muted">Pick one more laptop</span>}
      <button onClick={clear}>Clear</button>
    </div>
  );
}
