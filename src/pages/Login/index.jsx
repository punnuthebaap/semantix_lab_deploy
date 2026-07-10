import { useState } from 'react';
import { BRAND_NAME } from '../../constants/navigation.js';

export function Login({ onLogin }) {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter email and password.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await onLogin({
        email: form.email,
        password: form.password,
      });
    } catch (loginError) {
      setError(loginError.message || 'Unable to login. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = (event) => {
    event.preventDefault();
    window.alert('Forgot Password flow will be connected soon.');
  };

  const handleGoogleSignIn = () => {
    window.alert('Google Sign In will be connected soon.');
  };

  return (
    <div className="login-page">
      <div className="login-bg-shape one"></div>
      <div className="login-bg-shape two"></div>

      <div className="login-card">
        <div className="login-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 48 48" width="28" height="28">
              <circle cx="24" cy="24" r="18" fill="#2563EB" />
              <path d="M16 24L24 14L32 24L24 34Z" fill="#10B981" />
            </svg>
          </div>
          <span>{BRAND_NAME}</span>
        </div>

        <h1>Welcome Back</h1>
        <p>Please login first to enter the website.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleInputChange}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleInputChange}
            required
          />

          <div className="login-form-tools">
            <a href="/" onClick={handleForgotPassword} className="login-link">
              Forgot Password?
            </a>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button
            type="submit"
            className="btn btn-primary login-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="login-divider">or</div>

          <button
            type="button"
            className="btn btn-outline login-btn"
            onClick={handleGoogleSignIn}
          >
            Sign In with Google
          </button>
        </form>
      </div>
    </div>
  );
}
