/**
 * Hook for managing demo modal state and logic
 */
import { useState, useCallback } from 'react';
import { DEMO_REQUEST_TYPES, DEMO_INITIAL_FORM_STATE, DEMO_SUCCESS_MESSAGES } from '../constants/demo.js';
import { ROUTES } from '../constants/routes.js';
import { isDemoFormValid, getDemoFormError } from '../utils/validation.js';
import { pushHistory } from '../utils/history.js';

export const useDemoModal = (onPathChange) => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoRequestType, setDemoRequestType] = useState(DEMO_REQUEST_TYPES.BOOK_DEMO);
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [demoForm, setDemoForm] = useState(DEMO_INITIAL_FORM_STATE);

  const isFormValid = isDemoFormValid(demoForm);
  const validationError = getDemoFormError(demoForm);

  const handleOpenDemoModal = useCallback((event, requestType = DEMO_REQUEST_TYPES.BOOK_DEMO) => {
    event.preventDefault();
    const nextPath = requestType === DEMO_REQUEST_TYPES.TALK_TEAM ? ROUTES.CONTACT : ROUTES.BOOK_DEMO;
    pushHistory(nextPath);
    if (onPathChange) {
      onPathChange(nextPath);
    }
    setDemoRequestType(requestType);
    setIsDemoModalOpen(true);
  }, [onPathChange]);

  const handleCloseDemoModal = useCallback(() => {
    setIsDemoModalOpen(false);
    setIsSubmitAttempted(false);
    setSubmitError('');
  }, []);

  const handleDemoInputChange = useCallback((event) => {
    const { name, value } = event.target;
    setDemoForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleDemoSubmit = useCallback(async (event) => {
    event.preventDefault();
    setIsSubmitAttempted(true);

    if (!isFormValid) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...demoForm, requestType: demoRequestType }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || 'Something went wrong. Please try again.');
      }

      const successMessage = DEMO_SUCCESS_MESSAGES[demoRequestType];
      window.alert(successMessage);

      setDemoForm(DEMO_INITIAL_FORM_STATE);
      setIsSubmitAttempted(false);
      setIsDemoModalOpen(false);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [isFormValid, demoRequestType, demoForm]);

  return {
    isDemoModalOpen,
    demoRequestType,
    isSubmitAttempted,
    isSubmitting,
    submitError,
    demoForm,
    isFormValid,
    validationError,
    handleOpenDemoModal,
    handleCloseDemoModal,
    handleDemoInputChange,
    handleDemoSubmit,
  };
};
