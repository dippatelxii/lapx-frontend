/** Search result pagination. page is 0-based (matches the backend). */
export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;

  // Window of page numbers around the current page, with first/last always shown
  const pages = new Set([0, totalPages - 1]);
  for (let p = page - 1; p <= page + 1; p++) if (p >= 0 && p < totalPages) pages.add(p);
  const sorted = [...pages].sort((a, b) => a - b);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="page-btn" disabled={page === 0} onClick={() => onChange(page - 1)}>← Prev</button>
      {sorted.map((p, i) => (
        <span key={p} className="page-group">
          {i > 0 && p - sorted[i - 1] > 1 && <span className="page-gap">…</span>}
          <button className={`page-btn num${p === page ? ' active' : ''}`} onClick={() => onChange(p)} aria-current={p === page ? 'page' : undefined}>
            {p + 1}
          </button>
        </span>
      ))}
      <button className="page-btn" disabled={page >= totalPages - 1} onClick={() => onChange(page + 1)}>Next →</button>
    </nav>
  );
}
