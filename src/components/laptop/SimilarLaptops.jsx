import { useEffect, useState } from 'react';
import { getSimilarLaptops } from '../../api/laptopApi';
import LaptopCard from './LaptopCard';

/** Product similarity detection: top 5 laptops with similar specs (cosine + Euclidean on feature vectors). */
export default function SimilarLaptops({ laptopId }) {
  const [items, setItems] = useState([]);
  useEffect(() => { getSimilarLaptops(laptopId).then(setItems).catch(() => setItems([])); }, [laptopId]);
  if (!items.length) return null;
  return (
    <section>
      <h3>Similar laptops</h3>
      <div className="grid">
        {items.map(({ laptop, score }) => (
          <LaptopCard key={laptop.id} laptop={laptop} badge={`${Math.round(score * 100)}% match`} />
        ))}
      </div>
    </section>
  );
}
