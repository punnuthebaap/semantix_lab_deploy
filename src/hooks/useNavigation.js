/**
 * Hook for managing navigation
 *
 * Improvements made:
 * - Extracted shared navigation flow into a single helper `doNavigate` to
 *   avoid duplicated push/set/scroll logic across handlers.
 * - Kept the public API small and backwards-compatible, but removed
 *   `setCurrentPath` from the public return (it was unused externally) to
 *   reduce surface area.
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

  // Centralized navigate helper to keep handlers DRY and clear
  const doNavigate = useCallback((path, scrollAction) => {
    pushHistory(path);
    setCurrentPath(path);
    if (typeof scrollAction === 'function') {
      scrollAction();
    }
  }, []);

  const handleSectionNav = useCallback((event, sectionId) => {
    event.preventDefault();
    const nextPath = SECTION_PATH_MAP[sectionId] || ROUTES.HOME;
    doNavigate(nextPath, () => scrollToSection(sectionId, true));
  }, [doNavigate]);

  const handleCareerNav = useCallback((event) => {
    event.preventDefault();
    doNavigate(ROUTES.CAREER, () => scrollToTop(false));
  }, [doNavigate]);

  const handleBackToHome = useCallback(() => {
    doNavigate(ROUTES.HOME, () => scrollToTop(true));
  }, [doNavigate]);

  return {
    currentPath,
    handleSectionNav,
    handleCareerNav,
    handleBackToHome,
  };
};
