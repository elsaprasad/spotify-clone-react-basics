// index.js - This is the entry point of our React application
// This file connects our React app to the actual HTML page

// Import React library
import React from 'react';

// Import ReactDOM - this is what actually puts React components onto the web page
import ReactDOM from 'react-dom/client';

// Import our main App component
import App from './App';

// 
// This is where we tell React to render our app
//

// Step 1: Find the HTML element with id="root" in our index.html file
// This is where our entire React app will be placed
const rootElement = document.getElementById('root');

// Step 2: Create a React "root" - think of this as the anchor point for our app
const root = ReactDOM.createRoot(rootElement);

// Step 3: Render (display) our App component inside the root element
// <React.StrictMode> is a tool that helps catch potential problems in our app
// It's like a safety net during development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// That's it! Our entire Spotify clone is now being displayed in the browser.
// The flow is: index.js → App.jsx → Sidebar.jsx, MainContent.jsx, MusicPlayer.jsx
