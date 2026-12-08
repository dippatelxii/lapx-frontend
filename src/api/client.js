import axios from 'axios';
import { getToken, clearToken } from '../utils/storage';

export const LOGOUT_EVENT = 'lapx:logout';

const client = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL ?? ''}/api`,
});

// Attach JWT to every request
client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Expired/invalid token -> drop it and tell AuthContext, so the UI shows the user as logged out.
// Not for /auth/* calls: there a 401 just means "wrong email or password".
client.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuthCall = err.config?.url?.startsWith('/auth/');
    if (err.response?.status === 401 && getToken() && !isAuthCall) {
      clearToken();
      window.dispatchEvent(new Event(LOGOUT_EVENT));
    }
    return Promise.reject(err);
  },
);

export default client;
