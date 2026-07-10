import "./App.css";
import { useAuth, useNavigation } from "./hooks/index.js";
import { Home, Login, Career } from "./pages/index.js";
import { ROUTES } from "./constants/routes.js";

function App() {
  const { isLoggedIn, handleLoginSuccess, handleLogout } = useAuth();
  const { currentPath, handleSectionNav, handleCareerNav, handleBackToHome } =
    useNavigation();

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
      onLogout={handleLogout}
    />
  );
}

export default App;
