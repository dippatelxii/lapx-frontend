import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { autocomplete } from '../../api/searchApi';
import useDebounce from '../../hooks/useDebounce';

/** Search box with word completion (GET /api/search/autocomplete).
 *  variant="hero" renders the large landing-page version. */
export default function SearchBar({ variant, placeholder = 'Search laptops, e.g. thinkpad i7 16gb' }) {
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
    <form className={`search-bar${variant ? ` search-bar--${variant}` : ''}`} onSubmit={(e) => { e.preventDefault(); submit(query); }}>
      {variant === 'hero' && (
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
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
