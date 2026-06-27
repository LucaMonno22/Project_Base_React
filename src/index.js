import React from 'react';
// IMPORTANTE: Assicurati di importare 'client'
import ReactDOM from 'react-dom/client'; 
import App from './App';

// Questa è la nuova sintassi corretta per React 18+
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);