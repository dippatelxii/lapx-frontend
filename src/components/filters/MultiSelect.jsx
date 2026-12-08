import { useEffect, useRef, useState } from 'react';
import Icon from '../common/Icon';

/** Compact dropdown with checkboxes. value: string[]; searchable adds a filter box for long lists. */
export default function MultiSelect({ label, options, value = [], onChange, searchable = false }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const toggle = (o) => onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);
  const shown = q ? options.filter((o) => o.toLowerCase().includes(q.toLowerCase())) : options;

  const summary = value.length === 0 ? `Any ${label.toLowerCase()}`
    : value.length === 1 ? value[0]
    : `${value[0]} +${value.length - 1}`;

  return (
    <div className={`multiselect${open ? ' open' : ''}`} ref={ref}>
      <button
        type="button" className={`ms-trigger${value.length ? ' has-value' : ''}`}
        onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="listbox"
      >
        <span className="truncate">{summary}</span>
        {value.length > 0 && <span className="ms-count">{value.length}</span>}
        <Icon name="chevron" size={16} className="ms-chevron" />
      </button>

      {open && (
        <div className="ms-panel" role="listbox" aria-multiselectable="true">
          {searchable && (
            <input
              className="ms-search" autoFocus placeholder={`Search ${label.toLowerCase()}…`}
              value={q} onChange={(e) => setQ(e.target.value)}
            />
          )}
          <div className="ms-options">
            {shown.map((o) => (
              <label key={o} className={`ms-option${value.includes(o) ? ' checked' : ''}`}>
                <input type="checkbox" checked={value.includes(o)} onChange={() => toggle(o)} />
                <span className="ms-box"><Icon name="check" size={12} /></span>
                {o}
              </label>
            ))}
            {shown.length === 0 && <p className="muted small ms-empty">No matches</p>}
          </div>
          {value.length > 0 && (
            <button type="button" className="ms-clear" onClick={() => onChange([])}>Clear selection</button>
          )}
        </div>
      )}
    </div>
  );
}
