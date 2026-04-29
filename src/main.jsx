import React from 'react';
import ReactDOM from 'react-dom/client';
import './tokens.css';
import './index.css';
import App from './App';

// Provide a mock for window.claude.complete so the agent chat
// degrades gracefully when no real AI backend is wired up.
// Replace this with a real API call to your backend.
if (typeof window.claude === 'undefined') {
  window.claude = {
    complete: async (prompt) => {
      await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
      const replies = [
        'Acknowledged. Continuing the current flow as planned.',
        'Understood. I\'m navigating to the next waypoint now.',
        'Confirmed. Battery at 74%, signal strong. Proceeding.',
        'Copy that. I\'ll re-route if there are obstacles ahead.',
        'On it. ETA to the next stop is approximately 3 minutes.',
      ];
      return replies[Math.floor(Math.random() * replies.length)];
    },
  };
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
