// MainContent.jsx - This component shows the main content area with songs/albums
// This is where all the music cards are displayed

import React from 'react';
import './MainContent.css';

// This is our MainContent component
function MainContent() {
  
  // This is an array of song objects - each object represents one song
  // In a real Spotify app, this data would come from a database or API
  // For now, we're using placeholder images from the web
  const songs = [
    {
      // Each song has an id (a unique number)
      id: 1,
      // The song title
      title: "Blinding Lights",
      // The artist name
      artist: "The Weeknd",
      // A URL to an album cover image from the internet
      image: "https://i.scdn.co/image/ab67616d0000b273c5716278979a6ba85b52c115"
    },
    {
      id: 2,
      title: "Shape of You",
      artist: "Ed Sheeran",
      image: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96"
    },
    {
      id: 3,
      title: "Levitating",
      artist: "Dua Lipa",
      image: "https://i.scdn.co/image/ab67616d0000b273c644cf8da5f97f5b03bdad87"
    },
    {
      id: 4,
      title: "Watermelon Sugar",
      artist: "Harry Styles",
      image: "https://i.scdn.co/image/ab67616d0000b273e672d5ce86c9c8f1beed3aae"
    },
    {
      id: 5,
      title: "Bad Guy",
      artist: "Billie Eilish",
      image: "https://i.scdn.co/image/ab67616d0000b2738a3f0a3ca7929dea23cd274d"
    },
    {
      id: 6,
      title: "Circles",
      artist: "Post Malone",
      image: "https://i.scdn.co/image/ab67616d0000b2739478c87599550dd73bfa7e02"
    },
    {
      id: 7,
      title: "Don't Start Now",
      artist: "Dua Lipa",
      image: "https://i.scdn.co/image/ab67616d0000b273c644cf8da5f97f5b03bdad87"
    },
    {
      id: 8,
      title: "Peaches",
      artist: "Justin Bieber",
      image: "https://i.scdn.co/image/ab67616d0000b2738796fc3f9b1413e40bf0068b"
    }
  ];

  return (
    // Main container for the content area
    <div className="main-content">
      
      {/* Header section with greeting */}
      <div className="content-header">
        <h2>Good Evening</h2>
      </div>

      {/* Section title */}
      <div className="section-title">
        <h3>Popular Songs</h3>
      </div>

      {/* Container that holds all the song cards in a grid */}
      <div className="songs-grid">
        
        {/* 
          The .map() function loops through each song in our songs array
          For each song, it creates a song card
          Think of it like: "For each song in my list, create a card"
        */}
        {songs.map((song) => (
          
          // This is one song card
          // The "key" prop helps React keep track of each card (it needs to be unique)
          <div key={song.id} className="song-card">
            
            {/* Container for the album cover image */}
            <div className="song-image">
              {/* The actual image - "src" tells it which image to show */}
              {/* "alt" is descriptive text for accessibility */}
              <img src={song.image} alt={song.title} />
              
              {/* Play button that appears when you hover over the image */}
              <div className="play-button">
                {/* Triangle emoji as a play icon */}
                ▶️
              </div>
            </div>

            {/* Song information section */}
            <div className="song-info">
              {/* Song title */}
              <h4>{song.title}</h4>
              {/* Artist name */}
              <p>{song.artist}</p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

// Export so App.jsx can use it
export default MainContent;
