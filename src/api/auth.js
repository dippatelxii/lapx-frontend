// All calls to the backend login API live here.
const API_URL = 'http://localhost:8080/api/auth';

async function post(path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}

export async function register(fullName, email, password) {
  return post('/register', { fullName, email, password });
}

export async function login(email, password) {
  const data = await post('/login', { email, password });
  localStorage.setItem('lapxUser', JSON.stringify(data));
  return data;
}

export function logout() {
  localStorage.removeItem('lapxUser');
}

export function getCurrentUser() {
  const raw = localStorage.getItem('lapxUser');
  return raw ? JSON.parse(raw) : null;
}
