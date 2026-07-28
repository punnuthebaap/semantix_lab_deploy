import { useCallback, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { DataTable } from '../../components/Admin/DataTable.jsx';
import { api, getApiErrorMessage } from '../../utils/apiClient.js';
import { useToast } from '../../context/ToastContext.jsx';
import { BRAND_NAME } from '../../constants/navigation.js';
import semantix_logo from '../../assets/semantix_logo.png';

function BrandLogoLink() {
  return (
    <a href="/" className="brand brand-link" aria-label="Go to homepage">
      <div className="brand-icon navbar-brand-icon">
        <img
          src={semantix_logo}
          alt={`${BRAND_NAME} logo`}
          className="navbar-brand-image"
        />
      </div>
    </a>
  );
}

const TABS = [
  {
    id: 'demo',
    label: 'Demo Requests',
    endpoint: '/admin/demo-requests',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'company', label: 'Company' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'country', label: 'Country' },
      { key: 'requestType', label: 'Type' },
      { key: 'message', label: 'Message' },
      { key: 'createdAt', label: 'Submitted' },
    ],
  },
  {
    id: 'contact',
    label: 'Contact Requests',
    endpoint: '/admin/contact-requests',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'message', label: 'Message' },
      { key: 'createdAt', label: 'Submitted' },
    ],
  },
  {
    id: 'career',
    label: 'Career Applications',
    endpoint: '/admin/career-applications',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'experience', label: 'Role / Experience' },
      { key: 'skills', label: 'Skills' },
      { key: 'resumeUrl', label: 'Resume' },
      { key: 'createdAt', label: 'Submitted' },
    ],
  },
];

const INITIAL_AUTH_FORM = { username: '', password: '', confirmPassword: '' };

export function Admin() {
  const toast = useToast();
  const [token, setToken] = useState(() => localStorage.getItem('adminToken') || '');
  const [authForm, setAuthForm] = useState(INITIAL_AUTH_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  const { data: existsData, isLoading: isCheckingSetup } = useQuery({
    queryKey: ['admin-exists'],
    queryFn: async () => {
      const response = await api.get('/admin/exists');
      return response.data.data;
    },
    enabled: !token,
  });

  const isSetupMode = existsData?.exists === false;

  const handleLogout = useCallback(() => {
    localStorage.removeItem('adminToken');
    setToken('');
  }, []);

  const handleAuthChange = (event) => {
    const { name, value } = event.target;
    setAuthForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();

    if (isSetupMode) {
      if (authForm.username.trim().length < 3) {
        toast.error('Username must be at least 3 characters.');
        return;
      }
      if (authForm.password.length < 6) {
        toast.error('Password must be at least 6 characters.');
        return;
      }
      if (authForm.password !== authForm.confirmPassword) {
        toast.error('Passwords do not match.');
        return;
      }
    } else if (!authForm.username.trim() || !authForm.password.trim()) {
      toast.error('Please enter both username and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = isSetupMode ? '/admin/register' : '/admin/login';
      const response = await api.post(endpoint, {
        username: authForm.username,
        password: authForm.password,
      });
      const { token: newToken } = response.data.data;
      localStorage.setItem('adminToken', newToken);
      setToken(newToken);
      toast.success(isSetupMode ? 'Admin account created.' : 'Welcome back, admin.');
    } catch (error) {
      toast.error(getApiErrorMessage(error, isSetupMode ? 'Could not create admin account.' : 'Invalid username or password.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="login-page">
        <div className="login-bg-shape one" />
        <div className="login-bg-shape two" />
        <div className="login-card">
          <BrandLogoLink />
          <div className="login-brand">
            <span>{isSetupMode ? 'Admin Setup' : 'Admin Login'}</span>
          </div>
          <h1>Semantix Labs Admin</h1>
          <p>
            {isCheckingSetup
              ? 'Checking admin account status...'
              : isSetupMode
                ? 'No admin account exists yet. Create the first one to continue.'
                : 'Sign in to view submissions across the site.'}
          </p>

          <form className="login-form" onSubmit={handleAuthSubmit}>
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              name="username"
              type="text"
              value={authForm.username}
              onChange={handleAuthChange}
              placeholder="Choose a username"
              autoFocus
              disabled={isCheckingSetup}
            />

            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              value={authForm.password}
              onChange={handleAuthChange}
              placeholder={isSetupMode ? 'At least 6 characters' : 'Enter password'}
              disabled={isCheckingSetup}
            />

            {isSetupMode && (
              <>
                <label htmlFor="admin-confirm-password">Confirm Password</label>
                <input
                  id="admin-confirm-password"
                  name="confirmPassword"
                  type="password"
                  value={authForm.confirmPassword}
                  onChange={handleAuthChange}
                  placeholder="Re-enter password"
                  disabled={isCheckingSetup}
                />
              </>
            )}

            <button type="submit" className="btn btn-primary login-btn" disabled={isSubmitting || isCheckingSetup}>
              {isSubmitting
                ? (isSetupMode ? 'Creating account...' : 'Signing in...')
                : (isSetupMode ? 'Create Admin Account' : 'Sign In')}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const activeTabConfig = TABS.find((tab) => tab.id === activeTab) || TABS[0];

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <div className="admin-header-brand">
            <BrandLogoLink />
            <span className="admin-header-title">Semantix Labs Admin</span>
          </div>
          <button type="button" className="btn btn-dark" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="admin-main">
        <div className="container">
          <div className="admin-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`admin-tab${tab.id === activeTab ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <DataTable
            key={activeTabConfig.id}
            endpoint={activeTabConfig.endpoint}
            columns={activeTabConfig.columns}
            token={token}
            onUnauthorized={handleLogout}
          />
        </div>
      </main>
    </div>
  );
}
