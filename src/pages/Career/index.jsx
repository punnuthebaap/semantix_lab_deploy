import { useState } from 'react';
import { BRAND_NAME } from '../../constants/navigation.js';

export function Career({ onBackToHome }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    message: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);

  const isFormValid =
    formData.fullName.trim() &&
    formData.email.trim() &&
    formData.phone.trim() &&
    formData.role.trim() &&
    resumeFile;

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0] || null;
    setResumeFile(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitAttempted(true);

    if (!isFormValid) {
      return;
    }

    window.alert('Application submitted successfully. We will contact you soon.');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      role: '',
      message: '',
    });
    setResumeFile(null);
    setIsSubmitAttempted(false);
  };

  return (
    <div className="career-page">
      <header className="career-header">
        <div className="container career-header-inner">
          <div className="brand">
            <div className="brand-icon">
              <svg viewBox="0 0 48 48" width="28" height="28">
                <circle cx="24" cy="24" r="18" fill="#2563EB" />
                <path d="M16 24L24 14L32 24L24 34Z" fill="#10B981" />
              </svg>
            </div>
            <span>{BRAND_NAME}</span>
          </div>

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
            <form className="career-form" onSubmit={handleSubmit}>
              <label htmlFor="career-full-name">Full Name</label>
              <input
                id="career-full-name"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="career-email">Email</label>
              <input
                id="career-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="career-phone">Phone Number</label>
              <input
                id="career-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="career-role">Role Applying For</label>
              <input
                id="career-role"
                name="role"
                type="text"
                value={formData.role}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="career-message">Short Message (Optional)</label>
              <textarea
                id="career-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
              />

              <label htmlFor="career-resume">Upload Resume / CV</label>
              <input
                id="career-resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeChange}
                required
              />

              {resumeFile && (
                <p className="file-name">Selected file: {resumeFile.name}</p>
              )}

              {isSubmitAttempted && !isFormValid && (
                <p className="form-error">
                  Please complete all required fields and upload your resume/CV.
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={!isFormValid}
              >
                Submit Application
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
