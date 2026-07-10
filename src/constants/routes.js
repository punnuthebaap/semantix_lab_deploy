/**
 * Route constants for the application
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  CAREER: '/career',
  CAPABILITIES: '/capabilities',
  INSIGHTS: '/insights',
  CASE_STUDIES: '/case-studies',
  BOOK_DEMO: '/book-demo',
  CONTACT: '/contact',
};

export const SECTION_PATH_MAP = {
  home: ROUTES.HOME,
  capabilities: ROUTES.CAPABILITIES,
  insights: ROUTES.INSIGHTS,
  'case-studies': ROUTES.CASE_STUDIES,
  'book-demo': ROUTES.BOOK_DEMO,
  contact: ROUTES.CONTACT,
};

// Reverse mapping for efficient lookups
export const PATH_SECTION_MAP = Object.entries(SECTION_PATH_MAP).reduce(
  (acc, [sectionId, path]) => {
    acc[path] = sectionId;
    return acc;
  },
  {}
);
