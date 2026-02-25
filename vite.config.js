// vite.config.js - Configuration file for Vite
// This tells Vite how to build and serve your React app

// Import the defineConfig helper from Vite
import { defineConfig } from 'vite';

// Import the React plugin for Vite
// This plugin helps Vite understand and process React code (.jsx files)
import react from '@vitejs/plugin-react';

// Export the configuration
// defineConfig provides autocomplete and type checking for the config
export default defineConfig({
  // Plugins are tools that add extra functionality to Vite
  // The React plugin enables Fast Refresh (instant updates when you save)
  plugins: [react()],
  
  // Server configuration
  server: {
    // Port number - your app will run on http://localhost:5173
    port: 5173,
    
    // Automatically open the browser when you start the dev server
    open: true
  }
});
