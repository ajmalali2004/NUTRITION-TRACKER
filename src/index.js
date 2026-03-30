/**
 * INDEX.JS
 * 
 * This is the entry point of the React application
 * This file:
 * 1. Imports React and ReactDOM
 * 2. Imports the main App component
 * 3. Renders the App into the root HTML element
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Find the root div in index.html and render the app there
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
