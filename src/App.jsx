// App.jsx - This is the main component that holds our entire Spotify clone
// Think of this as the "container" that holds all other pieces together

// This line imports React - it's like bringing in a toolbox that lets us build interactive websites
import React from 'react';

// We're importing our custom components (the building blocks we'll create separately)
// In Vite, we need to include the .jsx extension
import Sidebar from './Sidebar.jsx';
import MainContent from './MainContent.jsx';
import MusicPlayer from './MusicPlayer.jsx';

// We're importing the CSS file that makes everything look pretty
import './App.css';

// This is our main App component - it's a JavaScript function that returns HTML-like code (called JSX)
function App() {
  // The "return" statement tells React what to display on the screen
  return (
    // This div is like a big container box that holds everything
    // "className" is how we apply CSS styles to elements (in regular HTML it's just "class")
    <div className="app">
      
      {/* This is the left sidebar with playlists and navigation */}
      {/* The curly braces {} let us use JavaScript inside JSX */}
      <Sidebar />
      
      {/* This is the main content area where songs/albums are displayed */}
      <MainContent />
      
      {/* This is the bottom music player bar */}
      <MusicPlayer />
      
    </div>
  );
}

// This line "exports" our App component so other files can use it
// Think of it as making this component available to the rest of our application
export default App;
