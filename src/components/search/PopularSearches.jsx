import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { popularSearches } from '../../api/searchApi';

/** Search frequency: most searched terms and their counts. */
export default function PopularSearches() {
  const [items, setItems] = useState([]);
  useEffect(() => { popularSearches().then(setItems).catch(() => {}); }, []);
  if (!items.length) return null;
  return (
    <section className="home-section">
      <div className="section-head"><h2>Popular searches</h2></div>
      <ul className="chips">
        {items.map((t) => (
          <li key={t.term}>
            <Link to={`/search?q=${encodeURIComponent(t.term)}`} className="pill">
              {t.term} <span className="muted small">{t.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
