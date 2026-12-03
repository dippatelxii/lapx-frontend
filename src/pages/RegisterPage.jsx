import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import ErrorMessage from '../components/common/ErrorMessage';
import { isValidEmail, isValidPassword } from '../utils/validators';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) return setError(new Error('Enter a valid email address'));
    if (!isValidPassword(password)) {
      return setError(new Error('Password must be at least 8 characters and contain a letter and a digit'));
    }
    try {
      await register(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err);
    }
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <h2>Create account</h2>
      <ErrorMessage error={error} />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Register</button>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
