import { SORT_OPTIONS } from '../../utils/constants';

export default function SortSelect({ value, onChange }) {
  return (
    <label>
      Sort by{' '}
      <select value={value ?? 'RELEVANCE'} onChange={(e) => onChange(e.target.value)}>
        {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
