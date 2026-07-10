/**
 * Validation utility functions
 */

export const isDemoFormValid = (formData) => {
  return (
    formData.name?.trim() &&
    formData.email?.trim() &&
    formData.phone?.trim() &&
    formData.purpose?.trim()
  );
};

export const isEmailValid = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isPhoneValid = (phone) => {
  const phoneRegex = /^[0-9\-\+\s()]+$/;
  return phoneRegex.test(phone) && phone.trim().length >= 10;
};
