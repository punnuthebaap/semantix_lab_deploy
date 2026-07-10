import './App.css';
import { useAuth, useNavigation, useDemoModal } from './hooks/index.js';
import { Home, Login, Career } from './pages/index.js';
import { ROUTES } from './constants/routes.js';

function App() {
  const { isLoggedIn, handleLoginSuccess, handleLogout } = useAuth();
  const { currentPath, handleSectionNav, handleCareerNav, handleBackToHome } = useNavigation();
  const {
    isDemoModalOpen,
    demoRequestType,
    isSubmitAttempted,
    demoForm,
    isFormValid,
    handleOpenDemoModal,
    handleCloseDemoModal,
    handleDemoInputChange,
    handleDemoSubmit,
  } = useDemoModal((path) => {
    // This callback is optional - for path updates if needed
  });

  if (!isLoggedIn) {
    return <Login onLogin={handleLoginSuccess} />;
  }

  if (currentPath === ROUTES.CAREER) {
    return <Career onBackToHome={handleBackToHome} />;
  }

  return (
    <Home
      onSectionNav={handleSectionNav}
      onCareerNav={handleCareerNav}
      onOpenDemoModal={handleOpenDemoModal}
      onLogout={handleLogout}
      isDemoModalOpen={isDemoModalOpen}
      demoRequestType={demoRequestType}
      demoForm={demoForm}
      isSubmitAttempted={isSubmitAttempted}
      isFormValid={isFormValid}
      handleCloseDemoModal={handleCloseDemoModal}
      handleDemoInputChange={handleDemoInputChange}
      handleDemoSubmit={handleDemoSubmit}
    />
  );
}

export default App;
