/**
 * Hook for managing navigation
 */
import { useEffect, useState, useCallback } from 'react';
import { SECTION_PATH_MAP, PATH_SECTION_MAP, ROUTES } from '../constants/routes.js';
import { scrollToSection, scrollToTop } from '../utils/scroll.js';
import { pushHistory } from '../utils/history.js';

export const useNavigation = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Handle popstate (browser back/forward)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Scroll to section based on current path
  useEffect(() => {
    const sectionId = PATH_SECTION_MAP[currentPath];
    if (sectionId) {
      scrollToSection(sectionId, false);
    }
  }, [currentPath]);

  const handleSectionNav = useCallback((event, sectionId) => {
    event.preventDefault();
    const nextPath = SECTION_PATH_MAP[sectionId] || ROUTES.HOME;
    pushHistory(nextPath);
    setCurrentPath(nextPath);
    scrollToSection(sectionId, true);
  }, []);

  const handleCareerNav = useCallback((event) => {
    event.preventDefault();
    pushHistory(ROUTES.CAREER);
    setCurrentPath(ROUTES.CAREER);
    scrollToTop(false);
  }, []);

  const handleBackToHome = useCallback(() => {
    pushHistory(ROUTES.HOME);
    setCurrentPath(ROUTES.HOME);
    scrollToTop(true);
  }, []);

  return {
    currentPath,
    handleSectionNav,
    handleCareerNav,
    handleBackToHome,
    setCurrentPath,
  };
};
