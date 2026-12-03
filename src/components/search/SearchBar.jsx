import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { autocomplete } from '../../api/searchApi';
import useDebounce from '../../hooks/useDebounce';

/** Search box with word completion (GET /api/search/autocomplete). */
export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const debounced = useDebounce(query);
  const navigate = useNavigate();

  useEffect(() => {
    // Complete the last word being typed
    const last = debounced.trim().split(/\s+/).pop();
    if (!last || last.length < 2) { setSuggestions([]); return; }
    autocomplete(last).then(setSuggestions).catch(() => setSuggestions([]));
  }, [debounced]);

  const submit = (q) => {
    if (!q.trim()) return;
    setSuggestions([]);
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const pick = (word) => {
    const words = query.trim().split(/\s+/);
    words[words.length - 1] = word;
    const q = words.join(' ');
    setQuery(q);
    submit(q);
  };

  return (
    <form className="search-bar" onSubmit={(e) => { e.preventDefault(); submit(query); }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search laptops, e.g. thinkpad i7 16gb"
        aria-label="Search laptops"
      />
      <button type="submit">Search</button>
      {suggestions.length > 0 && (
        <ul className="autocomplete">
          {suggestions.map((s) => (
            <li key={s}><button type="button" onClick={() => pick(s)}>{s}</button></li>
          ))}
        </ul>
      )}
    </form>
  );
}
