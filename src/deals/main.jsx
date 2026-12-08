// Standalone page for the deals and exact-search features: http://localhost:5173/deals.html
// Uses the app's global styles but none of its routes, so no existing file needs to change.
import React from 'react';
import ReactDOM from 'react-dom/client';
import DealsApp from './DealsApp';
import '../styles/global.css';
import './deals.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DealsApp />
  </React.StrictMode>,
);
