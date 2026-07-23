/**
 * Route constants for the application
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  CAREER: '/career',
  ABOUT_US: '/about-us',
  FOUNDER_VISION: '/founder-vision',
  SERVICE_AND_SOLUTIONS: '/service-and-solutions',
  CASE_STUDIES: '/case-studies',
  CAPABILITIES: '/capabilities',
  OUR_LEADERSHIP: '/our-leadership',
  CAREERS: '/careers',
  CONTACTS_US: '/contacts-us',
  BOOK_DEMO: '/book-demo',
  CONTACT: '/contact',
  ADMIN: '/admin',
};

export const SECTION_PATH_MAP = {
  home: ROUTES.HOME,
  'about-us': ROUTES.ABOUT_US,
  'founder-vision': ROUTES.FOUNDER_VISION,
  'service-and-solutions': ROUTES.SERVICE_AND_SOLUTIONS,
  'case-studies': ROUTES.CASE_STUDIES,
  capabilities: ROUTES.CAPABILITIES,
  'our-leadership': ROUTES.OUR_LEADERSHIP,
  careers: ROUTES.CAREERS,
  'contacts-us': ROUTES.CONTACTS_US,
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
