import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { clearSearchHistory, getRecentlyViewed, getSearchHistory } from '../api/historyApi';
import LaptopGrid from '../components/laptop/LaptopGrid';
import EmptyState from '../components/common/EmptyState';

/** Search history + recently viewed laptops for the logged-in user. */
export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    getSearchHistory().then(setHistory).catch(() => {});
    getRecentlyViewed().then(setRecent).catch(() => {});
  }, []);

  return (
    <>
      <h2>Search history</h2>
      {history.length === 0 ? <EmptyState message="No searches yet." /> : (
        <>
          <ul>
            {history.map((h) => (
              <li key={h.id}>
                <Link to={`/search?q=${encodeURIComponent(h.query)}`}>{h.query}</Link>{' '}
                <span className="muted">{new Date(h.searchedAt).toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => clearSearchHistory().then(() => setHistory([]))}>Clear history</button>
        </>
      )}

      <h2>Recently viewed</h2>
      <LaptopGrid items={recent} />
    </>
  );
}
