import Navbar from './Navbar';
import Footer from './Footer';
import CompareBar from '../compare/CompareBar';

export default function Layout({ children }) {
  return (
    <div className="app">
      <Navbar />
      <main className="container">{children}</main>
      <CompareBar />
      <Footer />
    </div>
  );
}
