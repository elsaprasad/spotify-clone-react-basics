// main.jsx - This is the entry point of our React application (Vite version)
// This file connects our React app to the actual HTML page

// Import React library
import React from 'react';

// Import ReactDOM - this is what actually puts React components onto the web page
import ReactDOM from 'react-dom/client';

// Import our main App component
import App from './App.jsx';

// 
// This is where we tell React to render our app
//

// Step 1: Find the HTML element with id="root" in our index.html file
// This is where our entire React app will be placed
// Step 2: Create a React "root" and render our App in one step
// <React.StrictMode> is a tool that helps catch potential problems in our app
// It's like a safety net during development
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// That's it! Our entire Spotify clone is now being displayed in the browser.
// The flow is: main.jsx → App.jsx → Sidebar.jsx, MainContent.jsx, MusicPlayer.jsx
