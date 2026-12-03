import { useEffect, useState } from 'react';
import { getLaptops } from '../api/laptopApi';
import FilterPanel from '../components/filters/FilterPanel';
import SortSelect from '../components/filters/SortSelect';
import LaptopGrid from '../components/laptop/LaptopGrid';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { PAGE_SIZE } from '../utils/constants';

/** Browse all laptops with multi-criteria filters, sorting and pagination. */
export default function BrowsePage() {
  const [filters, setFilters] = useState({ sort: 'PRICE_ASC', page: 0, size: PAGE_SIZE });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getLaptops(filters).then(setData).catch(setError).finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="browse">
      <FilterPanel filters={filters} onChange={setFilters} />
      <section>
        <div className="toolbar">
          <span className="muted">{data?.totalElements ?? 0} laptops</span>
          <SortSelect value={filters.sort} onChange={(sort) => setFilters({ ...filters, sort, page: 0 })} />
        </div>
        <ErrorMessage error={error} />
        {loading ? <Loader /> : <LaptopGrid items={data?.content} />}
        <Pagination
          page={filters.page}
          totalPages={data?.totalPages}
          onChange={(page) => setFilters({ ...filters, page })}
        />
      </section>
    </div>
  );
}
