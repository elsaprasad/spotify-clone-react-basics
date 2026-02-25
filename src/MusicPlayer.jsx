// MusicPlayer.jsx - This component creates the music player bar at the bottom
// It shows the currently playing song and controls

import React from 'react';
import './MusicPlayer.css';

// This is our MusicPlayer component
function MusicPlayer() {
  return (
    // Main container for the music player
    <div className="music-player">
      
      {/* LEFT SECTION - Currently playing song info */}
      <div className="player-left">
        
        {/* Small album cover for the current song */}
        <div className="current-song-image">
          <img 
            src="https://i.scdn.co/image/ab67616d0000b273c5716278979a6ba85b52c115" 
            alt="Current Song" 
          />
        </div>

        {/* Song and artist information */}
        <div className="current-song-info">
          <h4>Blinding Lights</h4>
          <p>The Weeknd</p>
        </div>

        {/* Heart icon to like the song */}
        <div className="like-button">
          🤍
        </div>

      </div>

      {/* CENTER SECTION - Playback controls */}
      <div className="player-center">
        
        {/* Control buttons row */}
        <div className="player-controls">
          
          {/* Shuffle button */}
          <button className="control-button">🔀</button>
          
          {/* Previous song button */}
          <button className="control-button">⏮️</button>
          
          {/* Play/Pause button (larger and more prominent) */}
          <button className="control-button play-button">▶️</button>
          
          {/* Next song button */}
          <button className="control-button">⏭️</button>
          
          {/* Repeat button */}
          <button className="control-button">🔁</button>
          
        </div>

        {/* Progress bar section */}
        <div className="progress-bar-container">
          
          {/* Current time of the song */}
          <span className="time">2:30</span>
          
          {/* The progress bar itself */}
          <div className="progress-bar">
            {/* The filled portion showing how much has played */}
            {/* The width of 45% means the song is 45% complete */}
            <div className="progress-bar-fill" style={{ width: '45%' }}></div>
          </div>
          
          {/* Total duration of the song */}
          <span className="time">3:45</span>
          
        </div>

      </div>

      {/* RIGHT SECTION - Volume and other controls */}
      <div className="player-right">
        
        {/* Queue button */}
        <button className="control-button">📋</button>
        
        {/* Volume icon */}
        <span className="volume-icon">🔊</span>
        
        {/* Volume slider */}
        <div className="volume-bar">
          {/* The filled portion shows the current volume level */}
          <div className="volume-bar-fill" style={{ width: '70%' }}></div>
        </div>

      </div>

    </div>
  );
}

// Export so App.jsx can use it
export default MusicPlayer;
