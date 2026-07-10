/**
 * Demo modal constants and messages
 */
export const DEMO_REQUEST_TYPES = {
  BOOK_DEMO: 'book-demo',
  TALK_TEAM: 'talk-team',
};

export const DEMO_MODAL_TITLES = {
  [DEMO_REQUEST_TYPES.BOOK_DEMO]: 'Book Demo',
  [DEMO_REQUEST_TYPES.TALK_TEAM]: 'Talk to Our Team',
};

export const DEMO_MODAL_SUBTITLE = 'Please fill in your details to continue.';

export const DEMO_FORM_FIELDS = {
  NAME: 'name',
  EMAIL: 'email',
  PHONE: 'phone',
  PURPOSE: 'purpose',
};

export const DEMO_SUCCESS_MESSAGES = {
  [DEMO_REQUEST_TYPES.BOOK_DEMO]: 'Book Demo request submitted successfully.',
  [DEMO_REQUEST_TYPES.TALK_TEAM]: 'Talk to Our Team request submitted successfully.',
};

export const DEMO_FORM_ERRORS = {
  REQUIRED_FIELDS: 'Please fill all fields before submitting.',
};

export const DEMO_INITIAL_FORM_STATE = {
  name: '',
  email: '',
  phone: '',
  purpose: '',
};
