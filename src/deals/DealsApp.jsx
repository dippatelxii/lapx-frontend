import { useEffect, useState } from 'react';
import { getBestDeals, getOtherStores, searchExactPhrase } from './dealsApi';
import { formatPrice, formatStorage } from '../utils/format';

const n = (x) => (x == null ? '—' : Number(x).toLocaleString('en-CA'));

function errorText(err) {
  return err?.response?.data?.message ?? err?.message ?? 'Something went wrong';
}

function specsLine(l) {
  return [l.cpuModel, l.ramGb && `${l.ramGb} GB RAM`, l.storageGb && formatStorage(l.storageGb),
    l.screenIn && `${l.screenIn}"`].filter(Boolean).join(' · ');
}

/** Wraps every occurrence of the searched words in <mark>, using the positions the server found. */
function Highlighted({ text, positions, length }) {
  if (!positions?.length) return text;
  const parts = [];
  let last = 0;
  positions.forEach((p, i) => {
    if (p < last) return;   // overlapping match already highlighted
    parts.push(text.slice(last, p));
    parts.push(<mark key={i}>{text.slice(p, p + length)}</mark>);
    last = p + length;
  });
  parts.push(text.slice(last));
  return parts;
}

/* ---------- Other stores (same laptop elsewhere) ---------- */
function OtherStores({ laptop }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getOtherStores(laptop.id).then(setData).catch(setError);
  }, [laptop.id]);

  if (error) return <div className="stores error">{errorText(error)}</div>;
  if (!data) return <div className="stores muted">Checking other stores…</div>;

  return (
    <div className="stores">
      {data.matches.length === 0 ? (
        <p className="muted small">We couldn't find this exact laptop at another store.</p>
      ) : (
        data.matches.map((m) => {
          const diff = Number(m.laptop.priceCad) - Number(laptop.priceCad);
          return (
            <div className="store-row" key={m.laptop.id}>
              <strong>{m.laptop.sourceSite}</strong>
              <span>{formatPrice(m.laptop.priceCad)}</span>
              {diff < 0 && <span className="cheaper">Save {formatPrice(-diff)}</span>}
              {diff > 0 && <span className="pricier">{formatPrice(diff)} more</span>}
              {diff === 0 && <span className="muted">Same price</span>}
              <span className="muted small">{Math.round(m.score * 100)}% same title</span>
              {m.laptop.productUrl && <a href={m.laptop.productUrl} target="_blank" rel="noreferrer">View at store</a>}
            </div>
          );
        })
      )}
      <details className="how">
        <summary>How this works</summary>
        <p>
          We compare this laptop's title with {n(data.candidatesCompared)} listings of the same brand on other stores,
          after skipping versions with different RAM, storage or processor.
        </p>
        <p>
          The comparison uses the <strong>Longest Common Subsequence</strong> (dynamic programming): it finds the longest
          run of words both titles share in the same order, then scores it as 2 × shared ÷ (words in both titles).
          Listings scoring at least {Math.round(data.minScore * 100)}% count as the same laptop. Took {data.timeMs} ms.
        </p>
      </details>
    </div>
  );
}

/* ---------- Find an exact laptop ---------- */
function ExactSearch() {
  const [text, setText] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openStores, setOpenStores] = useState({});

  const search = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setOpenStores({});
    try {
      setData(await searchExactPhrase(text, 10));
    } catch (err) {
      setData(null);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel">
      <h2 className="section-title">Find an exact laptop</h2>
      <p className="muted small">Type the exact words you want in the title, in order. For example <em>16gb ddr5</em> or <em>thinkpad x1 carbon</em>.</p>
      <form className="inline-form" onSubmit={search}>
        <input className="grow" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. 16gb ddr5" />
        <button disabled={loading || text.trim().length < 2}>{loading ? 'Searching…' : 'Search'}</button>
      </form>

      {error && <p className="error">{errorText(error)}</p>}

      {data && (
        <>
          <p className="muted">
            {data.laptopsMatched === 0
              ? `No laptop titles contain "${data.phrase}".`
              : `${n(data.laptopsMatched)} laptops contain "${data.phrase}" · showing the ${data.results.length} cheapest`}
          </p>
          <div className="result-list">
            {data.results.map(({ laptop, positions }) => (
              <article className="result" key={laptop.id}>
                <div className="result-body">
                  <a className="result-title" href={`/laptops/${laptop.id}`}>
                    <Highlighted text={laptop.title} positions={positions} length={data.phrase.length} />
                  </a>
                  <div className="specs muted">{specsLine(laptop)}</div>
                  <div className="result-meta">
                    <strong>{formatPrice(laptop.priceCad)}</strong>
                    <span className="muted">{laptop.sourceSite}</span>
                    {laptop.condition && laptop.condition !== 'New' && <span className="tag">{laptop.condition}</span>}
                    <button className="secondary"
                      onClick={() => setOpenStores((s) => ({ ...s, [laptop.id]: !s[laptop.id] }))}>
                      {openStores[laptop.id] ? 'Hide other stores' : 'Compare prices at other stores'}
                    </button>
                  </div>
                </div>
                {openStores[laptop.id] && <OtherStores laptop={laptop} />}
              </article>
            ))}
          </div>
          <details className="how">
            <summary>How this works</summary>
            <p>
              Exact search uses the <strong>Knuth-Morris-Pratt (KMP)</strong> pattern-matching algorithm. Unlike normal
              keyword search, it keeps word order, so "16gb ddr5" does not match "ddr5 … 16gb".
            </p>
            <p>
              It checked {n(data.laptopsScanned)} titles ({n(data.charactersScanned)} characters) with{' '}
              {n(data.kmpComparisons)} character comparisons in {data.timeMs} ms. KMP never goes back in the text, so it
              needs at most 2 comparisons per character: linear time, O(n + m).
            </p>
          </details>
        </>
      )}
    </section>
  );
}

/* ---------- Best deals ---------- */
function BestDeals() {
  const [by, setBy] = useState('value');
  const [k, setK] = useState(10);
  const [minRam, setMinRam] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async (mode = by) => {
    setError(null);
    setLoading(true);
    try {
      setData(await getBestDeals({ by: mode, k, minRam, maxPrice, brand }));
    } catch (err) {
      setData(null);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(by); }, [by]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="panel">
      <h2 className="section-title">Best deals</h2>
      <p className="muted small">The top laptops across every store, ranked for you.</p>

      <div className="tabs">
        <button className={by === 'value' ? 'active' : ''} onClick={() => setBy('value')}>Best value for money</button>
        <button className={by === 'cheapest' ? 'active' : ''} onClick={() => setBy('cheapest')}>Lowest price</button>
      </div>

      <form className="inline-form" onSubmit={(e) => { e.preventDefault(); load(); }}>
        <label>Min RAM{' '}
          <select value={minRam} onChange={(e) => setMinRam(e.target.value)}>
            <option value="">Any</option>
            <option value="8">8 GB</option>
            <option value="16">16 GB</option>
            <option value="32">32 GB</option>
          </select>
        </label>
        <label>Budget up to{' '}
          <input type="number" min="0" placeholder="$" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={{ width: '6rem' }} />
        </label>
        <label>Brand{' '}
          <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="e.g. Lenovo" style={{ width: '8rem' }} />
        </label>
        <label>Show{' '}
          <select value={k} onChange={(e) => setK(Number(e.target.value))}>
            <option value={5}>Top 5</option>
            <option value={10}>Top 10</option>
            <option value={20}>Top 20</option>
          </select>
        </label>
        <button disabled={loading}>{loading ? 'Loading…' : 'Apply'}</button>
      </form>

      {by === 'value' && (
        <p className="muted small">
          Value score = how much laptop you get per $1,000: memory, storage and processor level (plus a graphics card
          if it has one), divided by price. Older processors and slower storage (hard drives) count for less.
        </p>
      )}

      {error && <p className="error">{errorText(error)}</p>}

      {data && (
        <>
          {data.deals.length === 0 && <p className="empty">No laptops match these filters.</p>}
          <div className="result-list">
            {data.deals.map(({ rank, laptop, valueScore, processorYear }) => (
              <article className="result" key={laptop.id}>
                <div className="result-head">
                  <div className="rank">{rank}</div>
                  <div className="result-body">
                    <a className="result-title" href={`/laptops/${laptop.id}`}>{laptop.title}</a>
                    <div className="specs muted">{specsLine(laptop)}</div>
                    <div className="result-meta">
                      <strong>{formatPrice(laptop.priceCad)}</strong>
                      <span className="muted">{laptop.sourceSite}</span>
                      {laptop.condition && laptop.condition !== 'New' && <span className="tag">{laptop.condition}</span>}
                      {by === 'value' && <span className="badge">Value score {valueScore}</span>}
                      {processorYear && <span className="muted small">Processor from ~{processorYear}</span>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <details className="how">
            <summary>How this works</summary>
            <p>
              We look at {n(data.laptopsScanned)} laptops and keep only the best {data.k} in a <strong>binary heap</strong>{' '}
              (a priority queue written for this project). The heap's root is the weakest of the kept laptops, so each new
              laptop is compared with it and either replaces it or is dropped. That is O(n log k) instead of O(n log n) for
              sorting everything.
            </p>
            <p>
              This search used {n(data.heapComparisons)} comparisons; sorting every laptop would need about{' '}
              {n(data.fullSortComparisonsEstimate)}. {n(data.skippedImplausibleSpecs)} listings were left out because their
              memory or storage figures could not be real (for example "512TB" typed instead of 512GB). Took {data.timeMs} ms.
            </p>
          </details>
        </>
      )}
    </section>
  );
}

export default function DealsApp() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="/" className="brand">LapX</a>
        <nav>
          <a href="/laptops">Browse</a>
          <a href="/compare">Compare</a>
          <a href="/tools">Tools</a>
        </nav>
      </header>
      <main className="container">
        <div className="deals-hero">
          <h1>Deals and price finder</h1>
          <p className="muted">Find an exact laptop, see what it costs at other stores, and browse today's best deals.</p>
        </div>
        <BestDeals />
        <ExactSearch />
      </main>
    </div>
  );
}
