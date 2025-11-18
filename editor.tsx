import React from 'react';
import { createRoot } from 'react-dom/client';
import { StandaloneEditor } from './StandaloneEditor';
import { Database } from './services/Database';

// Initialize Backend
Database.init();

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (id) {
    root.render(<StandaloneEditor projectId={id} />);
  } else {
    root.render(
      <div className="flex items-center justify-center h-screen text-red-500 font-mono">
        Error: No Project ID specified in URL.
      </div>
    );
  }
}