import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { clearSearchHistory, getRecentlyViewed, getSearchHistory } from '../api/historyApi';
import LaptopGrid from '../components/laptop/LaptopGrid';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import useToast from '../hooks/useToast';
import { getErrorMessage } from '../utils/errors';

/** Search history + recently viewed laptops for the logged-in user. */
export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState(null);
  const { showToast } = useToast();

  const load = () => {
    setError(null);
    getSearchHistory().then(setHistory).catch(setError);
    getRecentlyViewed().then(setRecent).catch(setError);
  };
  useEffect(load, []);

  const clear = () =>
    clearSearchHistory()
      .then(() => { setHistory([]); showToast('Search history cleared', 'success'); })
      .catch((e) => showToast(`Couldn't clear history. ${getErrorMessage(e)}`, 'error'));

  if (error) return <ErrorMessage error={error} onRetry={load} />;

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
          <button onClick={clear}>Clear history</button>
        </>
      )}

      <h2>Recently viewed</h2>
      <LaptopGrid items={recent} />
    </>
  );
}
