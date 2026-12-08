import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import useWishlist from '../../hooks/useWishlist';
import useCompare from '../../hooks/useCompare';
import SearchBar from '../search/SearchBar';
import Icon from '../common/Icon';

function NavItem({ to, icon, children, count }) {
  return (
    <NavLink to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
      <Icon name={icon} size={17} />
      <span>{children}</span>
      {count > 0 && <span className="nav-count">{count}</span>}
    </NavLink>
  );
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { count: savedCount } = useWishlist();
  const { items: compareItems } = useCompare();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);   // mobile nav
  const [userOpen, setUserOpen] = useState(false);   // account dropdown
  const userRef = useRef(null);

  // Close menus when the route changes or on outside click
  useEffect(() => { setMenuOpen(false); setUserOpen(false); }, [pathname]);
  useEffect(() => {
    if (!userOpen) return;
    const close = (e) => { if (!userRef.current?.contains(e.target)) setUserOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [userOpen]);

  const initial = user?.email?.[0]?.toUpperCase() ?? '?';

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
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">L</span>
          <span>Lap<span className="brand-x">X</span></span>
        </Link>

        {/* The landing page has its own large search bar */}
        {pathname === '/' ? <div className="navbar-spacer" /> : <SearchBar />}

        <button
          className="nav-toggle" aria-label="Menu" aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>

        <nav className={`nav-links${menuOpen ? ' open' : ''}`}>
          <NavItem to="/laptops" icon="grid">Browse</NavItem>
          <NavItem to="/compare" icon="compare" count={compareItems.length}>Compare</NavItem>
          {isAuthenticated && <NavItem to="/wishlist" icon="heart" count={savedCount}>Wishlist</NavItem>}

          <span className="nav-divider" />

          {isAuthenticated ? (
            <div className="user-menu" ref={userRef}>
              <button className="avatar-btn" onClick={() => setUserOpen((o) => !o)} aria-expanded={userOpen}>
                <span className="avatar">{initial}</span>
                <Icon name="chevron" size={14} />
              </button>
              {userOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-head">
                    <span className="muted small">Signed in as</span>
                    <strong className="truncate">{user.email}</strong>
                  </div>
                  <Link to="/wishlist" className="dropdown-item"><Icon name="heart" size={16} /> Wishlist</Link>
                  <Link to="/history" className="dropdown-item"><Icon name="history" size={16} /> Search history</Link>
                  <Link to="/tools" className="dropdown-item"><Icon name="tools" size={16} /> Tools</Link>
                  <div className="dropdown-sep" />
                  <button className="dropdown-item danger" onClick={() => { logout(); navigate('/'); }}>
                    <Icon name="logout" size={16} /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="button ghost small-btn">Log in</Link>
              <Link to="/register" className="button small-btn">Sign up</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
