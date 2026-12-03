import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { findPatterns, searchCount, wordFrequency } from '../api/searchApi';
import { getCrawlSites, runCrawl } from '../api/adminApi';
import PopularSearches from '../components/search/PopularSearches';
import ErrorMessage from '../components/common/ErrorMessage';
import useAuth from '../hooks/useAuth';

const SAMPLE_TEXT =
  'HP OMEN 16.1" Core Ultra 7 155H 32GB DDR5 1TB SSD RTX 4070 Win11 Home - now $1,899.99. ' +
  'Questions? sales@example.com or 519-555-0199. https://www.canadacomputers.com/en/98/windows-laptops';

/** Demonstrates the text-processing features: frequency count, search frequency, regex patterns, crawler. */
export default function ToolsPage() {
  const [params] = useSearchParams();
  const { isAuthenticated } = useAuth();

  return (
    <>
      <h2>Tools</h2>
      <WordFrequencyTool initialUrl={params.get('url') ?? ''} />
      <SearchCountTool />
      <PatternTool />
      {isAuthenticated && <CrawlerTool />}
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

  const submit = async (e) => {
    e.preventDefault();
    setResult(await searchCount(term));
  };

  return (
    <section className="panel">
      <h3>Search frequency</h3>
      <form className="inline-form" onSubmit={submit}>
        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="a word, e.g. thinkpad" required />
        <button type="submit">How often searched?</button>
      </form>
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

function PatternTool() {
  const [text, setText] = useState(SAMPLE_TEXT);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try { setResult(await findPatterns(text)); } catch (err) { setError(err); }
  };

  return (
    <section className="panel">
      <h3>Find patterns (regular expressions)</h3>
      <form onSubmit={submit}>
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Find patterns</button>
      </form>
      <ErrorMessage error={error} />
      {result && (result.length === 0 ? <p className="muted">No patterns found.</p> : (
        <table className="table">
          <thead><tr><th>Pattern</th><th>Matches</th><th>Regex</th></tr></thead>
          <tbody>
            {result.map((p) => (
              <tr key={p.patternName}>
                <td>{p.patternName}</td>
                <td>{p.matches.join(', ')}</td>
                <td><code className="regex">{p.regex}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </section>
  );
}

function CrawlerTool() {
  const [sites, setSites] = useState([]);
  const [site, setSite] = useState('');
  const [maxPages, setMaxPages] = useState(20);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => { getCrawlSites().then(setSites).catch(() => {}); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setRunning(true);
    setError(null);
    setResults(null);
    try { setResults(await runCrawl(site, maxPages)); } catch (err) { setError(err); } finally { setRunning(false); }
  };

  return (
    <section className="panel">
      <h3>Web crawler</h3>
      <p className="muted small">
        Fetches product pages (≈1 per second, obeying robots.txt), updates prices of known listings and adds new ones,
        then rebuilds the search index.
      </p>
      <form className="inline-form" onSubmit={submit}>
        <select value={site} onChange={(e) => setSite(e.target.value)}>
          <option value="">All sites</option>
          {sites.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <label>Max pages <input type="number" min={1} max={200} value={maxPages} onChange={(e) => setMaxPages(Number(e.target.value))} /></label>
        <button type="submit" disabled={running}>{running ? 'Crawling…' : 'Run crawler'}</button>
      </form>
      <ErrorMessage error={error} />
      {results && (
        <table className="table">
          <thead><tr><th>Site</th><th>Pages</th><th>Products</th><th>Saved</th><th>Result</th></tr></thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.site}>
                <td>{r.site}</td><td>{r.pagesVisited}</td><td>{r.productsParsed}</td><td>{r.saved}</td>
                <td className={r.blocked ? 'error' : ''}>{r.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
