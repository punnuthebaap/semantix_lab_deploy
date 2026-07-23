import { useState } from 'react';
import {
  isNameValid,
  isEmailValid,
  isPhoneValid,
  isMessageValid,
  isContactFormValid,
  VALIDATION_MESSAGES,
} from '../../utils/validation.js';

function FieldError({ show, message }) {
  if (!show) return null;
  return <p className="field-error">{message}</p>;
}

const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const CONTACT_DETAILS = [
  { icon: 'mail', label: 'Email', value: 'info@semantixaiservices.com' },
  { icon: 'mail', label: 'Sales', value: 'sales@semantixaiservices.com' },
  { icon: 'mail', label: 'Support', value: 'contact@semantixaiservices.com' },
  { icon: 'phone', label: 'Phone', value: '+91-8709521707' },
  { icon: 'pin', label: 'H.O.', value: '58, Old A. G. Colony, Kadru, Ranchi, Jharkhand - 834002' },
  { icon: 'pin', label: 'R.O.', value: '8th Floor, Rashmi Complex, Near P&T Colony, Kidwaipuri, Patna, Bihar - 800001' },
  { icon: 'clock', label: 'Office Hours', value: 'Monday - Friday, 9:00 AM - 6:00 PM (IST)' },
];

function DetailIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    );
  }
  if (type === 'pin') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }
  if (type === 'clock') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v16H4z" opacity="0" />
      <path d="M22 6l-10 7L2 6" />
      <path d="M2 6h20v12H2z" />
    </svg>
  );
}

export function ContactsUsSection() {
  const [form, setForm] = useState(INITIAL_FORM_STATE);
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFormValid = isContactFormValid(form);
  const invalidClass = (isValid) => (isSubmitAttempted && !isValid ? 'invalid' : '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitAttempted(true);

    if (!isFormValid) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || 'Something went wrong. Please try again.');
      }

      setForm(INITIAL_FORM_STATE);
      setIsSubmitAttempted(false);
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section" id="contacts-us">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Get In Touch</p>
          <h2>Contact Us</h2>
          <p className="section-text">Let&apos;s Build the Future Together</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <div className="contact-visual-panel">
              <svg viewBox="0 0 200 140" className="contact-visual-svg">
                <defs>
                  <linearGradient id="contactGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0F4CFF" />
                    <stop offset="100%" stopColor="#00C2FF" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="200" height="140" rx="20" fill="url(#contactGrad)" />
                <circle cx="168" cy="24" r="26" fill="rgba(255,255,255,0.12)" />
                <circle cx="20" cy="120" r="34" fill="rgba(255,255,255,0.08)" />
                <rect x="46" y="42" width="108" height="56" rx="10" fill="rgba(255,255,255,0.95)" />
                <path d="M50 48l54 34 54-34" fill="none" stroke="#0F4CFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h4>Contact Information</h4>
            <ul className="contact-details">
              {CONTACT_DETAILS.map((detail) => (
                <li key={detail.label}>
                  <span className={`contact-detail-icon icon-${detail.icon}`}>
                    <DetailIcon type={detail.icon} />
                  </span>
                  <span>
                    <strong>{detail.label}:</strong> {detail.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-form-card">
            <h4>Send Us a Message</h4>
            <p className="contact-form-subtitle">We usually respond within one business day.</p>

            {isSubmitted ? (
              <p className="form-success">
                Thanks for reaching out! Our team will get back to you shortly.
              </p>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={invalidClass(isNameValid(form.name))}
                  required
                />
                <FieldError show={isSubmitAttempted && !isNameValid(form.name)} message={VALIDATION_MESSAGES.name} />

                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={invalidClass(isEmailValid(form.email))}
                  required
                />
                <FieldError show={isSubmitAttempted && !isEmailValid(form.email)} message={VALIDATION_MESSAGES.email} />

                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={invalidClass(isPhoneValid(form.phone))}
                  required
                />
                <FieldError show={isSubmitAttempted && !isPhoneValid(form.phone)} message={VALIDATION_MESSAGES.phone} />

                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help (at least 10 characters)"
                  className={invalidClass(isMessageValid(form.message))}
                  required
                />
                <FieldError show={isSubmitAttempted && !isMessageValid(form.message)} message={VALIDATION_MESSAGES.message} />

                {submitError && <p className="form-error">{submitError}</p>}

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
