import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import StoriesPage from './pages/StoriesPage';
import FlightsPage from './pages/FlightsPage';
import HotelsPage from './pages/HotelsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';
import type { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = (page: Page) => {
    // Prevent accessing profile page if not logged in
    if (page === 'profile' && !isLoggedIn) {
      setCurrentPage('login');
      return;
    }
    setCurrentPage(page);
  };
  
  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate('profile');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('home');
  };

  const isAuthPage = ['login', 'signup', 'forgotPassword'].includes(currentPage);

  if (currentPage === 'profile') {
    if (!isLoggedIn) {
      navigate('login');
      return null;
    }
    // The ProfilePage has its own layout
    return <ProfilePage />;
  }

  if (isAuthPage) {
    // If user is already logged in, redirect from auth pages to home
    if (isLoggedIn) {
      navigate('home');
      return null;
    }
    switch (currentPage) {
      case 'login':
        return <LoginPage 
          onLoginSuccess={handleLogin}
          onNavigateToSignup={() => navigate('signup')} 
          onNavigateToForgotPassword={() => navigate('forgotPassword')} 
        />;
      case 'signup':
        return <SignupPage 
          onNavigateToLogin={() => navigate('login')} 
        />;
      case 'forgotPassword':
        return <ForgotPasswordPage 
          onNavigateToLogin={() => navigate('login')} 
        />;
      default:
        // Fallback to home page if state is invalid
        navigate('home');
        return null;
    }
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header onNavigate={navigate} isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <main>
        {currentPage === 'home' && <LandingPage />}
        {currentPage === 'stories' && <StoriesPage />}
        {currentPage === 'flights' && <FlightsPage />}
        {currentPage === 'hotels' && <HotelsPage />}
      </main>
      <Footer />
    </div>
  );
};

export default App;