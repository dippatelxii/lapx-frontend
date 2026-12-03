import { Link } from 'react-router-dom';
import PopularSearches from '../components/search/PopularSearches';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Find the lowest price for your next laptop</h1>
        <p className="muted">One search across Canada Computers, Newegg, PC Canada and HomeGadgets.</p>
        <Link to="/laptops" className="button">Browse all laptops</Link>
      </section>
      <PopularSearches />
    </>
  );
}
