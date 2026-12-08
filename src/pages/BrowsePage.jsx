import { useEffect, useState } from 'react';
import { getLaptops } from '../api/laptopApi';
import FilterPanel, { countActiveFilters } from '../components/filters/FilterPanel';
import SortSelect from '../components/filters/SortSelect';
import LaptopGrid from '../components/laptop/LaptopGrid';
import Pagination from '../components/common/Pagination';
import ErrorMessage from '../components/common/ErrorMessage';
import Icon from '../components/common/Icon';
import { PAGE_SIZE, SORT_OPTIONS } from '../utils/constants';
import { formatPrice, formatStorage } from '../utils/format';

/** Human-readable chips for every active filter, each with its own "remove" patch. */
function activeChips(f) {
  const chips = [];
  if (f.q) chips.push({ label: `“${f.q}”`, patch: { q: undefined } });
  if (f.minPrice != null || f.maxPrice != null) {
    const label = f.minPrice != null && f.maxPrice != null ? `${formatPrice(f.minPrice)} – ${formatPrice(f.maxPrice)}`
      : f.minPrice != null ? `From ${formatPrice(f.minPrice)}` : `Up to ${formatPrice(f.maxPrice)}`;
    chips.push({ label, patch: { minPrice: undefined, maxPrice: undefined } });
  }
  ['cpu', 'brand', 'site'].forEach((k) =>
    (f[k] ?? []).forEach((v) => chips.push({ label: v, patch: { [k]: f[k].filter((x) => x !== v) } })));
  if (f.minRam) chips.push({ label: `${f.minRam} GB+ RAM`, patch: { minRam: undefined } });
  if (f.minStorage) chips.push({ label: `${formatStorage(Number(f.minStorage))}+ storage`, patch: { minStorage: undefined } });
  if (f.storageType) chips.push({ label: 'SSD only', patch: { storageType: undefined } });
  if (f.minScreen) chips.push({ label: `${f.minScreen}"+ screen`, patch: { minScreen: undefined } });
  if (f.condition) chips.push({ label: f.condition, patch: { condition: undefined } });
  return chips;
}

function SkeletonGrid() {
  return (
    <div className="grid">
      {Array.from({ length: 6 }, (_, i) => <div key={i} className="card skeleton" />)}
    </div>
  );
}

/** Browse all laptops with multi-criteria filters, sorting and pagination. */
export default function BrowsePage() {
  const [filters, setFiltersRaw] = useState({ sort: 'PRICE_ASC', page: 0, size: PAGE_SIZE });

  // Relevance only means something when there are keywords to rank:
  // typing keywords switches to Relevance, clearing them switches back to price.
  const setFilters = (next) => {
    if (next.q && !filters.q && next.sort === filters.sort) next = { ...next, sort: 'RELEVANCE' };
    if (!next.q && next.sort === 'RELEVANCE') next = { ...next, sort: 'PRICE_ASC' };
    setFiltersRaw(next);
  };
  const sortOptions = filters.q ? SORT_OPTIONS : SORT_OPTIONS.filter((o) => o.value !== 'RELEVANCE');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false); // mobile drawer

  useEffect(() => {
    setLoading(true);
    setError(null);
    getLaptops(filters).then(setData).catch(setError).finally(() => setLoading(false));
  }, [filters]);

  const chips = activeChips(filters);
  const activeCount = countActiveFilters(filters);

  return (
    <div className="browse">
      <div className={`filters-wrap${showFilters ? ' open' : ''}`}>
        <div className="filters-backdrop" onClick={() => setShowFilters(false)} />
        <FilterPanel filters={filters} onChange={setFilters} onClose={() => setShowFilters(false)} />
      </div>

      <section className="browse-results">
        <div className="toolbar">
          <div>
            <h2>{filters.q ? <>Results for “{filters.q}”</> : 'All laptops'}</h2>
            <span className="muted small">
              {loading && !data ? 'Loading…' : `${(data?.totalElements ?? 0).toLocaleString()} results`}
              {filters.q && filters.sort === 'RELEVANCE' && ' · ranked by relevance'}
            </span>
          </div>
          <div className="toolbar-right">
            <button type="button" className="button ghost filters-toggle" onClick={() => setShowFilters(true)}>
              <Icon name="filter" size={16} /> Filters{activeCount > 0 && <span className="nav-count">{activeCount}</span>}
            </button>
            <SortSelect value={filters.sort} options={sortOptions} onChange={(sort) => setFilters({ ...filters, sort, page: 0 })} />
          </div>
        </div>

        {chips.length > 0 && (
          <div className="active-filters">
            {chips.map((c) => (
              <button key={c.label} type="button" className="active-chip" onClick={() => setFilters({ ...filters, ...c.patch, page: 0 })}>
                {c.label} <Icon name="close" size={12} />
              </button>
            ))}
          </div>
        )}

        <ErrorMessage error={error} />
        <div className={loading && data ? 'is-refreshing' : ''}>
          {loading && !data ? <SkeletonGrid /> : <LaptopGrid items={data?.content} emptyMessage="No laptops match these filters. Try removing a few." />}
        </div>
        <Pagination
          page={filters.page}
          totalPages={data?.totalPages}
          onChange={(page) => { setFilters({ ...filters, page }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      </section>
    </div>
  );
}
