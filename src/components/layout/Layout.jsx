import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CompareBar from '../compare/CompareBar';
import ErrorBoundary from '../common/ErrorBoundary';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <ErrorBoundary key={pathname}>{children}</ErrorBoundary>
      </main>
      <CompareBar />
      <Footer />
    </div>
  );
}
