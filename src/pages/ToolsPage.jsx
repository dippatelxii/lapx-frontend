import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchCount, wordFrequency } from '../api/searchApi';
import PopularSearches from '../components/search/PopularSearches';
import ErrorMessage from '../components/common/ErrorMessage';

/** Demonstrates the text-processing features: frequency count and search frequency. */
export default function ToolsPage() {
  const [params] = useSearchParams();

  return (
    <>
      <h2>Tools</h2>
      <WordFrequencyTool initialUrl={params.get('url') ?? ''} />
      <SearchCountTool />
    </>
  );
}

function WordFrequencyTool({ initialUrl }) {
  const [word, setWord] = useState('laptop');
  const [url, setUrl] = useState(initialUrl);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try { setResult(await wordFrequency(word, url)); } catch (err) { setError(err); } finally { setLoading(false); }
  };

  return (
    <section className="panel">
      <h3>Frequency count</h3>
      <p className="muted small">How many times a word appears on a retailer product page.</p>
      <form className="inline-form" onSubmit={submit}>
        <input value={word} onChange={(e) => setWord(e.target.value)} placeholder="word" required />
        <input className="grow" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.canadacomputers.com/en/..." required />
        <button type="submit" disabled={loading}>{loading ? 'Counting…' : 'Count'}</button>
      </form>
      <ErrorMessage error={error} />
      {result && (
        <p>
          “{result.word}” appears <strong>{result.count}</strong> time{result.count === 1 ? '' : 's'}
          <span className="muted"> ({result.totalWords} words, from the {result.source})</span>
        </p>
      )}
    </section>
  );
}

function SearchCountTool() {
  const [term, setTerm] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    try { setResult(await searchCount(term)); } catch (err) { setError(err); }
  };

  return (
    <section className="panel">
      <h3>Search frequency</h3>
      <form className="inline-form" onSubmit={submit}>
        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="a word, e.g. thinkpad" required />
        <button type="submit">How often searched?</button>
      </form>
      <ErrorMessage error={error} />
      {result && (
        <p>
          “{result.term}” has been searched <strong>{result.count}</strong> time{result.count === 1 ? '' : 's'}
          {result.lastSearched && <span className="muted"> · last {new Date(result.lastSearched).toLocaleString()}</span>}
        </p>
      )}
      <PopularSearches />
    </section>
  );
}
