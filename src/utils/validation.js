/**
 * Validation utility functions
 */

export const isNameValid = (name) => {
  return typeof name === 'string' && name.trim().length >= 2;
};

export const isEmailValid = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return typeof email === 'string' && emailRegex.test(email.trim());
};

export const isPhoneValid = (phone) => {
  const phoneRegex = /^[0-9\-\+\s()]+$/;
  const digitCount = (phone || '').replace(/\D/g, '').length;
  return typeof phone === 'string' && phoneRegex.test(phone.trim()) && digitCount >= 10;
};

export const isMessageValid = (message, minLength = 10) => {
  return typeof message === 'string' && message.trim().length >= minLength;
};

/**
 * Runs an ordered list of { value, test, message } checks and returns the
 * first failing message, or '' if every check passes.
 */
export const getFirstValidationError = (checks) => {
  for (const check of checks) {
    if (!check.test(check.value)) {
      return check.message;
    }
  }
  return '';
};

export const VALIDATION_MESSAGES = {
  name: 'Please enter your full name (at least 2 characters).',
  company: 'Please enter your company name.',
  email: 'Please enter a valid email address.',
  phone: 'Please enter a valid phone number (at least 10 digits).',
  country: 'Please select your country.',
  industry: 'Please enter your industry.',
  service: 'Please enter the service you are interested in.',
  message: 'Please enter a message of at least 10 characters.',
  role: 'Please enter the role you are applying for.',
  resume: 'Please upload your resume/CV.',
};

export const isDemoFormValid = (formData) => {
  return (
    isNameValid(formData.name) &&
    isNameValid(formData.company) &&
    isEmailValid(formData.email) &&
    isPhoneValid(formData.phone) &&
    Boolean(formData.country?.trim()) &&
    Boolean(formData.industry?.trim()) &&
    Boolean(formData.service?.trim()) &&
    isMessageValid(formData.message)
  );
};

export const getDemoFormError = (formData) => getFirstValidationError([
  { value: formData.name, test: isNameValid, message: 'Please enter your full name (at least 2 characters).' },
  { value: formData.company, test: isNameValid, message: 'Please enter your company name.' },
  { value: formData.email, test: isEmailValid, message: 'Please enter a valid email address.' },
  { value: formData.phone, test: isPhoneValid, message: 'Please enter a valid phone number (at least 10 digits).' },
  { value: formData.country, test: (v) => Boolean(v?.trim()), message: 'Please select your country.' },
  { value: formData.industry, test: (v) => Boolean(v?.trim()), message: 'Please enter your industry.' },
  { value: formData.service, test: (v) => Boolean(v?.trim()), message: 'Please enter the service you are interested in.' },
  { value: formData.message, test: (v) => isMessageValid(v), message: 'Please enter a message of at least 10 characters.' },
]);

export const isContactFormValid = (formData) => {
  return (
    isNameValid(formData.name) &&
    isEmailValid(formData.email) &&
    isPhoneValid(formData.phone) &&
    isMessageValid(formData.message)
  );
};

export const getContactFormError = (formData) => getFirstValidationError([
  { value: formData.name, test: isNameValid, message: 'Please enter your full name (at least 2 characters).' },
  { value: formData.email, test: isEmailValid, message: 'Please enter a valid email address.' },
  { value: formData.phone, test: isPhoneValid, message: 'Please enter a valid phone number (at least 10 digits).' },
  { value: formData.message, test: (v) => isMessageValid(v), message: 'Please enter a message of at least 10 characters.' },
]);

export const isCareerFormValid = (formData, resumeFile) => {
  return (
    isNameValid(formData.fullName) &&
    isEmailValid(formData.email) &&
    isPhoneValid(formData.phone) &&
    isNameValid(formData.role) &&
    Boolean(resumeFile)
  );
};

export const getCareerFormError = (formData, resumeFile) => getFirstValidationError([
  { value: formData.fullName, test: isNameValid, message: 'Please enter your full name (at least 2 characters).' },
  { value: formData.email, test: isEmailValid, message: 'Please enter a valid email address.' },
  { value: formData.phone, test: isPhoneValid, message: 'Please enter a valid phone number (at least 10 digits).' },
  { value: formData.role, test: isNameValid, message: 'Please enter the role you are applying for.' },
  { value: resumeFile, test: (v) => Boolean(v), message: 'Please upload your resume/CV.' },
]);
