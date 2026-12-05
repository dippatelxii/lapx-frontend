import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../api/auth.js';

export default function Home() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="home">
      <header>
        <span className="brand">LapX</span>
        <button onClick={handleLogout}>Log out</button>
      </header>
      <main>
        <h2>Welcome, {user?.fullName}!</h2>
        <p>You are logged in as {user?.email}.</p>
      </main>
    </div>
  );
}
