import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create a client
const queryClient = new QueryClient();

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import { AdminLayout } from './components/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import UsersPage from './pages/admin/UsersPage';

// Pages
import LandingPage from './pages/LandingPage';
import StoriesPage from './pages/StoriesPage';
import FlightsPage from './pages/FlightsPage';
import AdminFlightsPage from './pages/admin/FlightsPage';
import AdminHotelsPage from './pages/admin/HotelsPage';
import HotelsPage from './pages/HotelsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import VerificationPage from './pages/VerificationPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';
import DestinationsPage from './pages/DestinationsPage';
import StoryDetailPage from './pages/StoryDetailPage';
import FlightBookingPage from './pages/FlightBookingPage';
import FlightDetailsPage from './pages/FlightDetailsPage';
import type { Page } from './types';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

// Protected route component with role-based access
const ProtectedRoute = ({ 
  children, 
  requireAdmin = false 
}: { 
  children: JSX.Element, 
  requireAdmin?: boolean
}) => {
  const location = useLocation();
  const { user } = useAuth();

  if (!user) {
    // Redirect to login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if admin access is required and user is not admin
  if (requireAdmin && (!user || user.role !== 1)) {
    // Redirect to home page if not admin
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppContent: React.FC = () => {
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;
  
  const location = useLocation();
  const navigate = useNavigate();

  // Update document title based on current route
  useEffect(() => {
    const path = location.pathname.substring(1) || 'home';
    document.title = `AtlasXplore - ${path.charAt(0).toUpperCase() + path.slice(1)}`;
  }, [location]);

  const handleLogin = (userData: any) => {
    // Redirect to admin dashboard for admin users (role === 1)
    if (userData.role === 1) {
      navigate('/admin', { replace: true });
      return;
    }

    // For non-admin users, redirect to the requested page or profile
    const from = (location.state as any)?.from?.pathname;
    navigate(from || '/profile', { replace: true });
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      navigate('/');
    }
  };

  // Navigation functions
  const handleNavigateToSignup = () => {
    navigate('/signup');
  };

  const handleNavigateToForgotPassword = () => {
    navigate('/forgot-password');
  };

  const handleNavigateToLogin = () => {
    navigate('/login');
  };

  // Check if current route is an admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Only show header if not on admin route */}
      {!isAdminRoute && <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />}
      <main className="flex-grow">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/stories/:id" element={<StoryDetailPage />} />
          <Route path="/book-flight" element={
            <ProtectedRoute>
              <FlightBookingPage />
            </ProtectedRoute>
          } />
          <Route path="/flights" element={<FlightsPage />} />
          <Route path="/flight/:id" element={<FlightDetailsPage />} />
          <Route path="/hotels" element={<HotelsPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          
          {/* Auth routes - only accessible when NOT logged in */}
          <Route 
            path="/login" 
            element={
              isLoggedIn ? (
                <Navigate to="/profile" replace />
              ) : (
                <LoginPage 
                  onLoginSuccess={handleLogin}
                  onNavigateToSignup={handleNavigateToSignup}
                  onNavigateToForgotPassword={handleNavigateToForgotPassword}
                />
              )
            } 
          />
          
          <Route 
            path="/signup" 
            element={
              isLoggedIn ? (
                <Navigate to="/profile" replace />
              ) : (
                <SignupPage onNavigateToLogin={handleNavigateToLogin} />
              )
            } 
          />

          <Route 
            path="/verify-email" 
            element={<VerificationPage />}
          />
          
          <Route 
            path="/forgot-password" 
            element={
              isLoggedIn ? (
                <Navigate to="/profile" replace />
              ) : (
                <ForgotPasswordPage onNavigateToLogin={handleNavigateToLogin} />
              )
            } 
          />
          
          {/* Protected routes - only accessible when logged in */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <AdminLayout />
              </ProtectedRoute>
            } 
          >
            <Route index element={<DashboardPage />} />
            <Route path="flights" element={<AdminFlightsPage />} />
            <Route path="hotels" element={<AdminHotelsPage />} />
            <Route path="users" element={<UsersPage />} />
          </Route>
          
          {/* 404 - Not Found */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {/* Only show footer if not on admin route */}
      {!isAdminRoute && <Footer />}
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

// Main App component with Router
const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Router>
    </QueryClientProvider>
  );
};

export default App;