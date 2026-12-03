import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { popularSearches } from '../../api/searchApi';

/** Search frequency: most searched terms and their counts. */
export default function PopularSearches() {
  const [items, setItems] = useState([]);
  useEffect(() => { popularSearches().then(setItems).catch(() => {}); }, []);
  if (!items.length) return null;
  return (
    <section>
      <h3>Popular searches</h3>
      <ul className="chips">
        {items.map((t) => (
          <li key={t.term}>
            <Link to={`/search?q=${encodeURIComponent(t.term)}`}>{t.term}</Link> <span className="muted">({t.count})</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
