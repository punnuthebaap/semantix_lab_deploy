import { DEMO_MODAL_TITLES, DEMO_MODAL_SUBTITLE, DEMO_FORM_ERRORS } from '../../constants/demo.js';

export function DemoModal({
  isOpen,
  requestType,
  demoForm,
  isSubmitAttempted,
  isFormValid,
  onClose,
  onInputChange,
  onSubmit,
}) {
  if (!isOpen) return null;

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

        <form className="demo-form" onSubmit={onSubmit}>
          <label htmlFor="demo-name">Name</label>
          <input
            id="demo-name"
            name="name"
            type="text"
            value={demoForm.name}
            onChange={onInputChange}
            required
          />

          <label htmlFor="demo-email">Email</label>
          <input
            id="demo-email"
            name="email"
            type="email"
            value={demoForm.email}
            onChange={onInputChange}
            required
          />

          <label htmlFor="demo-phone">Phone Number</label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            value={demoForm.phone}
            onChange={onInputChange}
            required
          />

          <label htmlFor="demo-purpose">Purpose</label>
          <textarea
            id="demo-purpose"
            name="purpose"
            rows="3"
            value={demoForm.purpose}
            onChange={onInputChange}
            required
          />

          {isSubmitAttempted && !isFormValid && (
            <p className="form-error">
              {DEMO_FORM_ERRORS.REQUIRED_FIELDS}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isFormValid}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
