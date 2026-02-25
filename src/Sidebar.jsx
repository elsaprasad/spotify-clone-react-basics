// Sidebar.jsx - This component creates the left navigation panel
// It shows the logo, menu options, and playlists

import React from 'react';
import './Sidebar.css';

// This is our Sidebar component - it's a function that returns the sidebar HTML
function Sidebar() {
  return (
    // Main container for the sidebar
    <div className="sidebar">
      
      {/* Logo section at the top */}
      <div className="sidebar-logo">
        {/* Using an emoji as our logo - you could replace this with an actual Spotify logo image */}
        <h1>🎵 Spotify Clone</h1>
      </div>

      {/* Navigation menu section */}
      <div className="sidebar-menu">
        
        {/* Home menu item */}
        <div className="menu-item">
          {/* The icon (emoji) for home */}
          <span className="menu-icon">🏠</span>
          {/* The text label */}
          <span>Home</span>
        </div>

        {/* Search menu item */}
        <div className="menu-item">
          <span className="menu-icon">🔍</span>
          <span>Search</span>
        </div>

        {/* Your Library menu item */}
        <div className="menu-item">
          <span className="menu-icon">📚</span>
          <span>Your Library</span>
        </div>

      </div>

      {/* Section for playlists */}
      <div className="sidebar-playlists">
        
        {/* Create Playlist button */}
        <div className="menu-item">
          <span className="menu-icon">➕</span>
          <span>Create Playlist</span>
        </div>

        {/* Liked Songs button */}
        <div className="menu-item">
          <span className="menu-icon">💜</span>
          <span>Liked Songs</span>
        </div>

        {/* Divider line to separate sections */}
        <div className="sidebar-divider"></div>

        {/* List of example playlists - in a real app, these would be dynamic */}
        <div className="playlist-item">Chill Vibes</div>
        <div className="playlist-item">Workout Mix</div>
        <div className="playlist-item">Road Trip</div>
        <div className="playlist-item">Focus Music</div>
        <div className="playlist-item">Party Hits</div>
        
      </div>

    </div>
  );
}

// Export the component so App.jsx can use it
export default Sidebar;
