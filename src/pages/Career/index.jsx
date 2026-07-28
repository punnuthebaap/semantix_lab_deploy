import { useRef, useState } from 'react';
import { BRAND_NAME } from '../../constants/navigation.js';
import semantix_logo from '../../assets/semantix_logo.png';
import {
  isNameValid,
  isEmailValid,
  isPhoneValid,
  isCareerFormValid,
  VALIDATION_MESSAGES,
} from '../../utils/validation.js';
import { useToast } from '../../context/ToastContext.jsx';
import { api, getApiErrorMessage } from '../../utils/apiClient.js';

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_RESUME_TYPES = ['.pdf', '.doc', '.docx'];

function FieldError({ show, message }) {
  if (!show) return null;
  return <p className="field-error">{message}</p>;
}

export function Career({ onBackToHome }) {
  const toast = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    message: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState('');
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const resumeInputRef = useRef(null);

  const isFormValid = isCareerFormValid(formData, resumeFile) && !resumeError;
  const invalidClass = (isValid) => (isSubmitAttempted && !isValid ? 'invalid' : '');

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0] || null;

    if (file) {
      const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (!ALLOWED_RESUME_TYPES.includes(extension)) {
        setResumeError('Please upload a PDF, DOC, or DOCX file.');
        setResumeFile(null);
        event.target.value = '';
        return;
      }
      if (file.size > MAX_RESUME_SIZE_BYTES) {
        setResumeError('Resume file must be under 5MB.');
        setResumeFile(null);
        event.target.value = '';
        return;
      }
    }

    setResumeError('');
    setResumeFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitAttempted(true);

    if (!isFormValid) {
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('name', formData.fullName);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('experience', formData.role);
      payload.append('skills', formData.message.trim() || 'Not specified');
      if (resumeFile) {
        payload.append('resume', resumeFile);
      }

      await api.post('/career', payload);

      toast.success('Application submitted successfully. We will contact you soon.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        role: '',
        message: '',
      });
      setResumeFile(null);
      if (resumeInputRef.current) {
        resumeInputRef.current.value = '';
      }
      setIsSubmitAttempted(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="career-page">
      <header className="career-header">
        <div className="container career-header-inner">
          <a
            href="/"
            className="brand brand-link"
            onClick={(event) => {
              event.preventDefault();
              onBackToHome();
            }}
            aria-label="Go to homepage"
          >
            <div className="brand-icon navbar-brand-icon">
              <img
                src={semantix_logo}
                alt={`${BRAND_NAME} logo`}
                className="navbar-brand-image"
              />
            </div>
          </a>

          <button
            type="button"
            className="btn btn-dark"
            onClick={onBackToHome}
          >
            Back to Main Page
          </button>
        </div>
      </header>

      <main className="career-main">
        <div className="container career-shell">
          <section className="career-intro">
            <p className="section-label">Career Page</p>
            <h1>Join Semantix Labs</h1>
            <p>
              Upload your latest resume or CV and tell us the role you are interested in.
              Our hiring team will review your profile.
            </p>
          </section>

          <section className="career-card">
            <form className="career-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="career-full-name">Full Name</label>
              <input
                id="career-full-name"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleInputChange}
                className={invalidClass(isNameValid(formData.fullName))}
                required
              />
              <FieldError show={isSubmitAttempted && !isNameValid(formData.fullName)} message={VALIDATION_MESSAGES.name} />

              <label htmlFor="career-email">Email</label>
              <input
                id="career-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={invalidClass(isEmailValid(formData.email))}
                required
              />
              <FieldError show={isSubmitAttempted && !isEmailValid(formData.email)} message={VALIDATION_MESSAGES.email} />

              <label htmlFor="career-phone">Phone Number</label>
              <input
                id="career-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className={invalidClass(isPhoneValid(formData.phone))}
                required
              />
              <FieldError show={isSubmitAttempted && !isPhoneValid(formData.phone)} message={VALIDATION_MESSAGES.phone} />

              <label htmlFor="career-role">Role Applying For</label>
              <input
                id="career-role"
                name="role"
                type="text"
                value={formData.role}
                onChange={handleInputChange}
                className={invalidClass(isNameValid(formData.role))}
                required
              />
              <FieldError show={isSubmitAttempted && !isNameValid(formData.role)} message={VALIDATION_MESSAGES.role} />

              <label htmlFor="career-message">Short Message (Optional)</label>
              <textarea
                id="career-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
              />

              <label htmlFor="career-resume">Upload Resume / CV (PDF, DOC, or DOCX, max 5MB)</label>
              <input
                id="career-resume"
                name="resume"
                type="file"
                ref={resumeInputRef}
                accept=".pdf,.doc,.docx"
                onChange={handleResumeChange}
                className={invalidClass(Boolean(resumeFile))}
                required
              />
              {resumeError && <p className="field-error">{resumeError}</p>}
              <FieldError show={isSubmitAttempted && !resumeFile && !resumeError} message={VALIDATION_MESSAGES.resume} />

              {resumeFile && (
                <p className="file-name">Selected file: {resumeFile.name}</p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
