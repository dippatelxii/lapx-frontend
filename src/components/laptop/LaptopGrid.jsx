import LaptopCard from './LaptopCard';
import EmptyState from '../common/EmptyState';

/** items: LaptopDto[] or RankedLaptopDto[] ({ laptop, score }) */
export default function LaptopGrid({ items, emptyMessage = 'No laptops found.' }) {
  if (!items?.length) return <EmptyState message={emptyMessage} />;
  return (
    <div className="grid">
      {items.map((it) =>
        it.laptop
          ? <LaptopCard key={it.laptop.id} laptop={it.laptop} badge={`relevance ${it.score}`} />
          : <LaptopCard key={it.id} laptop={it} />,
      )}
    </div>
  );
}
