import LaptopCard from './LaptopCard';
import EmptyState from '../common/EmptyState';

/** items: LaptopDto[] or RankedLaptopDto[] ({ laptop, score, matchedTerms, queryTerms }) */
export default function LaptopGrid({ items, emptyMessage = 'No laptops found.' }) {
  if (!items?.length) return <EmptyState message={emptyMessage} />;
  return (
    <div className="grid">
      {items.map((it) =>
        it.laptop
          ? <LaptopCard key={it.laptop.id} laptop={it.laptop} relevance={it.queryTerms ? it : null} />
          : <LaptopCard key={it.id} laptop={it} />,
      )}
    </div>
  );
}
