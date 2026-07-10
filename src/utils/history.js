/**
 * History utility functions for client-side routing
 */

export const pushHistory = (path, state = {}) => {
  if (window.location.pathname !== path) {
    window.history.pushState(state, '', path);
  }
};

export const getCurrentPath = () => {
  return window.location.pathname;
};
