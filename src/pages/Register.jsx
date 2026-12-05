import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/auth.js';

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!fullName || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await register(fullName, email, password);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1 className="brand">LapX</h1>
        <h2>Create account</h2>
        {error && <p className="error">{error}</p>}

        <label htmlFor="fullName">Full name</label>
        <input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} autoComplete="email"
          onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" />

        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" type="password" value={confirm} autoComplete="new-password"
          onChange={(e) => setConfirm(e.target.value)} />

        <button type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>

        <p className="switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </div>
  );
}
