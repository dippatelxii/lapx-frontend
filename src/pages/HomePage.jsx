import { Link } from 'react-router-dom';
import SearchBar from '../components/search/SearchBar';
import PopularSearches from '../components/search/PopularSearches';
import LaptopIllustration from '../components/home/LaptopIllustration';
import { SITES } from '../utils/constants';

const QUICK_SEARCHES = ['MacBook Air', 'ThinkPad', 'Gaming RTX', 'Ryzen 7 16GB', 'OLED'];

const STEPS = [
  { n: '1', title: 'Search once', text: 'Type a model, spec or brand. Autocomplete helps you along.' },
  { n: '2', title: 'Compare offers', text: 'We match the same laptop across every store we track.' },
  { n: '3', title: 'Buy for less', text: 'Jump straight to the store with the lowest price.' },
];

const searchLink = (q) => `/search?q=${encodeURIComponent(q)}`;

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">🇨🇦 Laptop price comparison for Canada</span>
          <h1>
            Find your next laptop <span className="gradient-text">for less.</span>
          </h1>
          <p className="hero-sub">
            One search across {SITES.slice(0, -1).join(', ')} and {SITES[SITES.length - 1]}.
          </p>

          <SearchBar variant="hero" placeholder="Try “thinkpad i7 16gb” or “macbook air m3”" />

          <div className="quick-searches">
            <span className="muted small">Trending:</span>
            {QUICK_SEARCHES.map((q) => (
              <Link key={q} to={searchLink(q)} className="pill">{q}</Link>
            ))}
          </div>

          <div className="hero-actions">
            <Link to="/laptops" className="button">Browse all laptops →</Link>
            <Link to="/compare" className="button ghost">Compare side by side</Link>
          </div>
        </div>
        <LaptopIllustration />
      </section>

      <section className="store-strip">
        <span className="muted small">Prices tracked from</span>
        {SITES.map((s) => <span key={s} className="store-name">{s}</span>)}
      </section>

      <section className="home-section steps">
        {STEPS.map((s) => (
          <div key={s.n} className="step">
            <span className="step-num">{s.n}</span>
            <div>
              <strong>{s.title}</strong>
              <p className="muted small">{s.text}</p>
            </div>
          </div>
        ))}
      </section>

      <PopularSearches />
    </div>
  );
}
