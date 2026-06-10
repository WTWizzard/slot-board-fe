import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../App';
import '../index.css';
import '../locales/i18n';

interface InitOptions {
  businessSlug: string;
  elementId?: string;
  theme?: {
    primaryColor?: string;
  };
}

export const SlotBoard = {
  init: (options: InitOptions) => {
    const elementId = options.elementId || 'slotboard-widget';
    let container = document.getElementById(elementId);

    if (!container) {
      // If target element doesn't exist, append to body
      container = document.createElement('div');
      container.id = elementId;
      document.body.appendChild(container);
    }

    const root = ReactDOM.createRoot(container);
    root.render(
      <React.StrictMode>
        <App 
          businessSlug={options.businessSlug} 
          theme={options.theme} 
        />
      </React.StrictMode>
    );
  }
};

// Expose to window
if (typeof window !== 'undefined') {
  (window as any).SlotBoard = SlotBoard;
}
