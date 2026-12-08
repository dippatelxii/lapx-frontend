import { BRANDS, CONDITIONS, CPU_FAMILIES, RAM_OPTIONS, SITES, STORAGE_OPTIONS } from '../../utils/constants';
import { formatStorage } from '../../utils/format';
import { useEffect, useState } from 'react';
import MultiSelect from './MultiSelect';
import useDebounce from '../../hooks/useDebounce';
import Icon from '../common/Icon';

const SCREEN_OPTIONS = [13, 14, 15, 16, 17];
const PRICE_PRESETS = [
  { label: '< $800', min: undefined, max: 800 },
  { label: '$800–1.5k', min: 800, max: 1500 },
  { label: '$1.5k+', min: 1500, max: undefined },
];
const FILTER_KEYS = ['q', 'minPrice', 'maxPrice', 'minRam', 'minStorage', 'storageType', 'minScreen', 'cpu', 'brand', 'site', 'condition'];

/** Number of filters in use (shown on the "Clear all" link and the mobile toggle). */
export const countActiveFilters = (f) =>
  FILTER_KEYS.filter((k) => (Array.isArray(f[k]) ? f[k].length : f[k] != null && f[k] !== '')).length;

/** Row of toggle chips; clicking the active chip clears it. */
function ChipGroup({ options, value, onChange, format = (v) => v, even = true }) {
  return (
    <div className={`chip-group${even ? ' even' : ''}`} style={{ '--cols': options.length }}>
      {options.map((o) => {
        const active = String(value) === String(o);
        return (
          <button key={o} type="button" className={`chip-btn${active ? ' active' : ''}`} onClick={() => onChange(active ? '' : o)}>
            {format(o)}
          </button>
        );
      })}
    </div>
  );
}

/** Keywords box: typing waits 400 ms before searching, so every keystroke doesn't reload the results. */
function KeywordInput({ value, onChange }) {
  const [text, setText] = useState(value ?? '');
  const debounced = useDebounce(text, 400);
  useEffect(() => { setText(value ?? ''); }, [value]);              // cleared from a chip / "Clear all"
  useEffect(() => {
    if (debounced.trim() !== (value ?? '').trim()) onChange(debounced.trim());
  }, [debounced]);   // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <label className="keyword-input">
      <Icon name="search" size={16} />
      <input
        value={text} onChange={(e) => setText(e.target.value)}
        placeholder="e.g. thinkpad t14 32gb" aria-label="Keywords"
      />
      {text && <button type="button" aria-label="Clear keywords" onClick={() => setText('')}><Icon name="close" size={14} /></button>}
    </label>
  );
}

function Section({ title, children }) {
  return (
    <div className="filter-section">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

/** Advanced multi-criteria filtering. `filters` mirrors LaptopFilterRequest on the backend. */
export default function FilterPanel({ filters, onChange, onClose }) {
  const set = (key, value) => onChange({ ...filters, [key]: value === '' ? undefined : value, page: 0 });
  const setMany = (patch) => onChange({ ...filters, ...patch, page: 0 });
  const clearAll = () => onChange({ sort: filters.sort, size: filters.size, page: 0 });
  const active = countActiveFilters(filters);

  return (
    <aside className="filters">
      <div className="filters-head">
        <h3>Filters</h3>
        {active > 0 && <button type="button" className="link-btn" onClick={clearAll}>Clear all ({active})</button>}
        {onClose && <button type="button" className="link-btn filters-close" onClick={onClose}>Done</button>}
      </div>

      <Section title="Keywords">
        <KeywordInput value={filters.q} onChange={(v) => set('q', v)} />
        <p className="muted small filter-hint">Results are ranked by relevance (inverted index + page ranking).</p>
      </Section>

      <Section title="Price (CAD)">
        <div className="price-row">
          <label className="money-input">
            <span>$</span>
            <input type="number" min="0" placeholder="Min" value={filters.minPrice ?? ''} onChange={(e) => set('minPrice', e.target.value)} />
          </label>
          <span className="muted">–</span>
          <label className="money-input">
            <span>$</span>
            <input type="number" min="0" placeholder="Max" value={filters.maxPrice ?? ''} onChange={(e) => set('maxPrice', e.target.value)} />
          </label>
        </div>
        <div className="chip-group even" style={{ '--cols': PRICE_PRESETS.length }}>
          {PRICE_PRESETS.map((p) => {
            const on = String(filters.minPrice ?? '') === String(p.min ?? '') && String(filters.maxPrice ?? '') === String(p.max ?? '');
            return (
              <button
                key={p.label} type="button" className={`chip-btn${on ? ' active' : ''}`}
                onClick={() => setMany(on ? { minPrice: undefined, maxPrice: undefined } : { minPrice: p.min, maxPrice: p.max })}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Processor">
        <MultiSelect label="Processor" options={CPU_FAMILIES} value={filters.cpu} onChange={(v) => set('cpu', v)} searchable />
      </Section>

      <Section title="Brand">
        <MultiSelect label="Brand" options={BRANDS} value={filters.brand} onChange={(v) => set('brand', v)} searchable />
      </Section>

      <Section title="Retailer">
        <MultiSelect label="Retailer" options={SITES} value={filters.site} onChange={(v) => set('site', v)} />
      </Section>

      <Section title="Minimum RAM">
        <ChipGroup options={RAM_OPTIONS} value={filters.minRam} onChange={(v) => set('minRam', v)} format={(r) => `${r}GB`} />
      </Section>

      <Section title="Minimum storage">
        <ChipGroup options={STORAGE_OPTIONS} value={filters.minStorage} onChange={(v) => set('minStorage', v)} format={(s) => formatStorage(s).replace(' ', '')} />
        <label className="switch">
          <input type="checkbox" checked={filters.storageType === 'SSD'} onChange={(e) => set('storageType', e.target.checked ? 'SSD' : '')} />
          <span className="switch-track"><span className="switch-thumb" /></span>
          SSD only
        </label>
      </Section>

      <Section title="Minimum screen size">
        <ChipGroup options={SCREEN_OPTIONS} value={filters.minScreen} onChange={(v) => set('minScreen', v)} format={(s) => `${s}"`} />
      </Section>

      <Section title="Condition">
        <ChipGroup options={CONDITIONS} value={filters.condition} onChange={(v) => set('condition', v)} even={false} />
      </Section>
    </aside>
  );
}
