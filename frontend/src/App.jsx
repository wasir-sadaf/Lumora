import { Navigate, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomeAppPage from './pages/HomeAppPage';
import DonatePage from './pages/DonatePage';
import ReceivePage from './pages/ReceivePage';
import VolunteerPage from './pages/VolunteerPage';
import ImpactPage from './pages/ImpactPage';
import ProfilePage from './pages/ProfilePage';

const AppLayout = () => {
  const { user } = useAuth();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const toggleSidebar = () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      setIsMobileSidebarOpen((prev) => !prev);
      return;
    }

    setIsSidebarCollapsed((prev) => !prev);
  };

  const closeMobile = () => setIsMobileSidebarOpen(false);

  return (
    <div className={`app-shell ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${isMobileSidebarOpen ? 'sidebar-mobile-open' : ''}`}>
      <Sidebar isCollapsed={isSidebarCollapsed} onCloseMobile={closeMobile} />
      <div className="main-area">
        <TopNav onMenuToggle={toggleSidebar} />
        <main className="content-panel" onClick={closeMobile}>
          <Routes>
            <Route path="home" element={<HomeAppPage />} />
            <Route path="donate" element={<DonatePage />} />
            <Route path="receive" element={<ReceivePage />} />
            <Route path="volunteer" element={<VolunteerPage />} />
            <Route path="impact" element={<ImpactPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="faq" element={<FAQPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/app/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<Navigate to="/app/about" replace />} />
      <Route path="/faq" element={<Navigate to="/app/faq" replace />} />
      <Route path="/contact" element={<Navigate to="/app/contact" replace />} />
      <Route path="/login" element={user ? <Navigate to="/app/home" replace /> : <LoginPage />} />
      <Route path="/signup" element={user ? <Navigate to="/app/home" replace /> : <SignupPage />} />
      <Route path="/app/*" element={<AppLayout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
