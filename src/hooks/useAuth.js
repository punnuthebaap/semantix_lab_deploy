/**
 * Hook for managing authentication state
 */
import { useState, useCallback } from 'react';

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  return {
    isLoggedIn,
    handleLoginSuccess,
    handleLogout,
    setIsLoggedIn,
  };
};
