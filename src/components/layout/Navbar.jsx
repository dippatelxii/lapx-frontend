import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import SearchBar from '../search/SearchBar';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <Link to="/" className="brand">LapX</Link>
      <SearchBar />
      <nav>
        <NavLink to="/laptops">Browse</NavLink>
        <NavLink to="/compare">Compare</NavLink>
        <NavLink to="/tools">Tools</NavLink>
        <a href="/deals.html">Deals</a>
        {isAuthenticated ? (
          <>
            <NavLink to="/wishlist">Wishlist</NavLink>
            <NavLink to="/history">History</NavLink>
            <span className="muted small">{user.email}</span>
            <button onClick={() => { logout(); navigate('/'); }}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  );
}
