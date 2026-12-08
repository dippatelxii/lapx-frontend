import { SORT_OPTIONS } from '../../utils/constants';
import Icon from '../common/Icon';

/** options: subset of SORT_OPTIONS (e.g. without Relevance when there are no keywords to rank) */
export default function SortSelect({ value, onChange, options = SORT_OPTIONS }) {
  return (
    <label className="sort-select">
      <span className="muted small">Sort</span>
      <span className="select-wrap">
        <select value={value ?? 'RELEVANCE'} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevron" size={14} />
      </span>
    </label>
  );
}
