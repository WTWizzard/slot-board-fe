import './lib/embed';

// If in development mode, we might want to auto-init with a test slug
if (import.meta.env.DEV) {
  // Wait for DOM
  window.addEventListener('DOMContentLoaded', () => {
    // Check if not already initialized
    if (!document.getElementById('slotboard-root')) {
      (window as any).SlotBoard.init({
        businessSlug: 'annas-nails', // Default dev slug
        elementId: 'root'
      });
    }
  });
}
