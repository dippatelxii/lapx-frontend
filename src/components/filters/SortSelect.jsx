import { SORT_OPTIONS } from '../../utils/constants';
import Icon from '../common/Icon';

export default function SortSelect({ value, onChange }) {
  return (
    <label className="sort-select">
      <span className="muted small">Sort</span>
      <span className="select-wrap">
        <select value={value ?? 'RELEVANCE'} onChange={(e) => onChange(e.target.value)}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevron" size={14} />
      </span>
    </label>
  );
}
