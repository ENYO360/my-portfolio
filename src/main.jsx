import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './firebase.js';
import './index.css';
import App from './App.jsx';

// Apply dark class on load
document.documentElement.classList.add('dark');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
