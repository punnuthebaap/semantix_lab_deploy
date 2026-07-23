import {
  DEMO_MODAL_TITLES,
  DEMO_MODAL_SUBTITLE,
  COUNTRY_OPTIONS,
} from '../../constants/demo.js';
import { isNameValid, isEmailValid, isPhoneValid, isMessageValid, VALIDATION_MESSAGES } from '../../utils/validation.js';

function FieldError({ show, message }) {
  if (!show) return null;
  return <p className="field-error">{message}</p>;
}

export function DemoModal({
  isOpen,
  requestType,
  demoForm,
  isSubmitAttempted,
  isSubmitting,
  submitError,
  onClose,
  onInputChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  const invalidClass = (isValid) => (isSubmitAttempted && !isValid ? 'invalid' : '');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="demo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-demo-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          x
        </button>

        <h3 id="book-demo-title">
          {DEMO_MODAL_TITLES[requestType]}
        </h3>
        <p className="demo-modal-subtitle">{DEMO_MODAL_SUBTITLE}</p>

        <form className="demo-form" onSubmit={onSubmit} noValidate>
          <label htmlFor="demo-name">Full Name</label>
          <input
            id="demo-name"
            name="name"
            type="text"
            value={demoForm.name}
            onChange={onInputChange}
            placeholder="Enter your full name"
            className={invalidClass(isNameValid(demoForm.name))}
            required
          />
          <FieldError show={isSubmitAttempted && !isNameValid(demoForm.name)} message={VALIDATION_MESSAGES.name} />

          <label htmlFor="demo-company">Company Name</label>
          <input
            id="demo-company"
            name="company"
            type="text"
            value={demoForm.company}
            onChange={onInputChange}
            placeholder="Enter your company name"
            className={invalidClass(isNameValid(demoForm.company))}
            required
          />
          <FieldError show={isSubmitAttempted && !isNameValid(demoForm.company)} message={VALIDATION_MESSAGES.company} />

          <label htmlFor="demo-email">Email Address</label>
          <input
            id="demo-email"
            name="email"
            type="email"
            value={demoForm.email}
            onChange={onInputChange}
            placeholder="Enter your email address"
            className={invalidClass(isEmailValid(demoForm.email))}
            required
          />
          <FieldError show={isSubmitAttempted && !isEmailValid(demoForm.email)} message={VALIDATION_MESSAGES.email} />

          <label htmlFor="demo-phone">Phone Number</label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            value={demoForm.phone}
            onChange={onInputChange}
            placeholder="Enter your phone number"
            className={invalidClass(isPhoneValid(demoForm.phone))}
            required
          />
          <FieldError show={isSubmitAttempted && !isPhoneValid(demoForm.phone)} message={VALIDATION_MESSAGES.phone} />

          <label htmlFor="demo-country">Country</label>
          <select
            id="demo-country"
            name="country"
            value={demoForm.country}
            onChange={onInputChange}
            className={invalidClass(Boolean(demoForm.country?.trim()))}
            required
          >
            <option value="">Select your country</option>
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          <FieldError show={isSubmitAttempted && !demoForm.country?.trim()} message={VALIDATION_MESSAGES.country} />

          <label htmlFor="demo-industry">Industry</label>
          <textarea
            id="demo-industry"
            name="industry"
            value={demoForm.industry}
            onChange={onInputChange}
            placeholder="Enter your industry"
            className={invalidClass(Boolean(demoForm.industry?.trim()))}
            required
          />
          <FieldError show={isSubmitAttempted && !demoForm.industry?.trim()} message={VALIDATION_MESSAGES.industry} />

          <label htmlFor="demo-service">Service Interested In</label>
          <textarea
            id="demo-service"
            name="service"
            value={demoForm.service}
            onChange={onInputChange}
            placeholder="Enter the service you are interested in"
            className={invalidClass(Boolean(demoForm.service?.trim()))}
            required
          />
          <FieldError show={isSubmitAttempted && !demoForm.service?.trim()} message={VALIDATION_MESSAGES.service} />

          <label htmlFor="demo-message">Message</label>
          <textarea
            id="demo-message"
            name="message"
            rows="3"
            value={demoForm.message}
            onChange={onInputChange}
            placeholder="Tell us about your requirement (at least 10 characters)"
            className={invalidClass(isMessageValid(demoForm.message))}
            required
          />
          <FieldError show={isSubmitAttempted && !isMessageValid(demoForm.message)} message={VALIDATION_MESSAGES.message} />

          {submitError && (
            <p className="form-error">{submitError}</p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}
