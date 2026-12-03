import { Link } from 'react-router-dom';

/** "Did you mean ...?" shown when a search finds nothing. */
export default function SpellSuggestions({ suggestions }) {
  if (!suggestions?.length) return null;
  return (
    <p className="spell">
      Did you mean:{' '}
      {suggestions.map((s, i) => (
        <span key={s}>
          {i > 0 && ', '}
          <Link to={`/search?q=${encodeURIComponent(s)}`}>{s}</Link>
        </span>
      ))}
      ?
    </p>
  );
}
