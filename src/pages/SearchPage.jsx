import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { search } from '../api/searchApi';
import LaptopGrid from '../components/laptop/LaptopGrid';
import Pagination from '../components/common/Pagination';
import SpellSuggestions from '../components/search/SpellSuggestions';
import SortSelect from '../components/filters/SortSelect';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { PAGE_SIZE } from '../utils/constants';

// Navigations whose search was already counted. Module-level so it survives React StrictMode's
// dev-only double run of effects, which would otherwise count every search twice.
const countedNavigations = new Set();

/** Keyword search results: inverted index + page ranking, optional price sort, pagination, spell suggestions. */
export default function SearchPage() {
  const [params, setParamsRaw] = useSearchParams();
  const location = useLocation();
  // Paging/sorting re-runs the same search: mark those navigations so they are not counted again
  const setParams = (next) => setParamsRaw(next, { state: { sameSearch: true } });
  const q = params.get('q') ?? '';
  const page = Number(params.get('page') ?? 0);
  const sort = params.get('sort') ?? 'RELEVANCE';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    setError(null);
    // Count once per real search (new query from the search bar, a link, etc.)
    const record = !location.state?.sameSearch && !countedNavigations.has(location.key);
    countedNavigations.add(location.key);
    search(q, page, PAGE_SIZE, sort, record)
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [q, page, sort, location.key, location.state]);

  const total = data?.results?.totalElements ?? 0;

  return (
    <>
      <div className="toolbar">
        <h2>Results for “{q}”</h2>
        <SortSelect value={sort} onChange={(s) => setParams({ q, sort: s, page: 0 })} />
      </div>
      <ErrorMessage error={error} />
      {loading ? <Loader /> : data && (
        <>
          <p className="muted">
            {total} laptops
            {sort === 'RELEVANCE' && total > 0 && (
              <span className="small"> · ranked by relevance: laptops containing more of your words, more often, come first</span>
            )}
          </p>
          {data.unknownWords?.length > 0 && (
            <p className="muted small">Not found in any listing: {data.unknownWords.join(', ')}</p>
          )}
          <SpellSuggestions suggestions={data.suggestions} />
          <LaptopGrid items={data.results?.content} emptyMessage="No laptops match your search." />
          <Pagination
            page={page}
            totalPages={data.results?.totalPages}
            onChange={(p) => setParams({ q, sort, page: p })}
          />
        </>
      )}
    </>
  );
}
