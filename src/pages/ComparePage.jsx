import { useEffect, useState } from 'react';
import { compareLaptops, exportComparison } from '../api/compareApi';
import CompareTable from '../components/compare/CompareTable';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import Loader from '../components/common/Loader';
import useCompare from '../hooks/useCompare';
import { MAX_COMPARE } from '../utils/constants';

export default function ComparePage() {
  const { items } = useCompare();
  const ids = items.map((l) => l.id);
  const [comparison, setComparison] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (ids.length !== MAX_COMPARE) return;
    compareLaptops(ids).then(setComparison).catch(setError);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(',')]);

  if (ids.length !== MAX_COMPARE) return <EmptyState message="Select 2 laptops to compare." />;

  return (
    <>
      <h2>Compare laptops</h2>
      <div className="actions">
        <button onClick={() => exportComparison(ids, 'csv')}>Export CSV</button>
        <button onClick={() => exportComparison(ids, 'pdf')}>Export PDF</button>
      </div>
      <ErrorMessage error={error} />
      {comparison ? <CompareTable comparison={comparison} /> : <Loader />}
    </>
  );
}
