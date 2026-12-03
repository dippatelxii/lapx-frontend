import { BRANDS, CONDITIONS, CPU_FAMILIES, RAM_OPTIONS, SITES, STORAGE_OPTIONS } from '../../utils/constants';
import { formatStorage } from '../../utils/format';

/** Advanced multi-criteria filtering. `filters` mirrors LaptopFilterRequest on the backend. */
export default function FilterPanel({ filters, onChange }) {
  const set = (key, value) => onChange({ ...filters, [key]: value === '' ? undefined : value, page: 0 });

  const toggleIn = (key, value) => {
    const list = filters[key] ?? [];
    set(key, list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const checkboxGroup = (key, options) =>
    options.map((o) => (
      <label key={o} className="check">
        <input type="checkbox" checked={(filters[key] ?? []).includes(o)} onChange={() => toggleIn(key, o)} /> {o}
      </label>
    ));

  return (
    <aside className="filters">
      <h4>Price (CAD)</h4>
      <div className="row">
        <input type="number" placeholder="Min" value={filters.minPrice ?? ''} onChange={(e) => set('minPrice', e.target.value)} />
        <input type="number" placeholder="Max" value={filters.maxPrice ?? ''} onChange={(e) => set('maxPrice', e.target.value)} />
      </div>

      <h4>Minimum RAM</h4>
      <select value={filters.minRam ?? ''} onChange={(e) => set('minRam', e.target.value)}>
        <option value="">Any</option>
        {RAM_OPTIONS.map((r) => <option key={r} value={r}>{r} GB+</option>)}
      </select>

      <h4>Minimum storage</h4>
      <select value={filters.minStorage ?? ''} onChange={(e) => set('minStorage', e.target.value)}>
        <option value="">Any</option>
        {STORAGE_OPTIONS.map((s) => <option key={s} value={s}>{formatStorage(s)}+</option>)}
      </select>
      <label className="check">
        <input type="checkbox" checked={filters.storageType === 'SSD'} onChange={(e) => set('storageType', e.target.checked ? 'SSD' : '')} /> SSD only
      </label>

      <h4>Minimum screen size</h4>
      <select value={filters.minScreen ?? ''} onChange={(e) => set('minScreen', e.target.value)}>
        <option value="">Any</option>
        {[13, 14, 15, 16, 17].map((s) => <option key={s} value={s}>{s}"+</option>)}
      </select>

      <h4>Processor</h4>
      {checkboxGroup('cpu', CPU_FAMILIES)}

      <h4>Brand</h4>
      {checkboxGroup('brand', BRANDS)}

      <h4>Retailer</h4>
      {checkboxGroup('site', SITES)}

      <h4>Condition</h4>
      <select value={filters.condition ?? ''} onChange={(e) => set('condition', e.target.value)}>
        <option value="">Any</option>
        {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </aside>
  );
}
