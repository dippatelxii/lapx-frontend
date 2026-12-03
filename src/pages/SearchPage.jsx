import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { search } from '../api/searchApi';
import LaptopGrid from '../components/laptop/LaptopGrid';
import Pagination from '../components/common/Pagination';
import SpellSuggestions from '../components/search/SpellSuggestions';
import SortSelect from '../components/filters/SortSelect';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { PAGE_SIZE } from '../utils/constants';

/** Keyword search results: inverted index + page ranking, optional price sort, pagination, spell suggestions. */
export default function SearchPage() {
  const [params, setParams] = useSearchParams();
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
    search(q, page, PAGE_SIZE, sort)
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [q, page, sort]);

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
          <p className="muted">{total} laptops</p>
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
