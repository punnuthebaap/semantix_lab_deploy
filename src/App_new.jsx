import './App.css';
import { useNavigation, useDemoModal } from './hooks/index.js';
import { Home, Career, Admin } from './pages/index.js';
import { ROUTES } from './constants/routes.js';

function App() {
  // Login is temporarily bypassed so the app lands directly on the new home flow.
  const handleLogout = () => {};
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

  if (currentPath === ROUTES.ADMIN) {
    return <Admin />;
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
